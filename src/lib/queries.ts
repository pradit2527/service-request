// Read queries. Every function takes the viewer and applies visibility rules itself,
// so a page cannot accidentally show another employee's requests or internal notes.

import "server-only";
import type { Prisma } from "@prisma/client";
import { db } from "./db";
import { approvalWait, approverWaitingSince } from "./approval-aging";
import { dailyCounts, type DayCount } from "./insights";
import { isKbCategory } from "./kb";
import type { Role } from "./labels";
import { paginate } from "./pagination";
import { MAX_PEOPLE_RESULTS, peopleWhere } from "./people-search";
import { canEditKb, canManageSystem, canViewRequest, isStaff, type Viewer } from "./permissions";
import { OPEN_STATUSES, breachedWhere } from "./request-where";
import type { RequestType } from "./request-types";
import { evaluateSla, startOfMonthBangkok, tally, type PassRate, type SlaSubject } from "./sla";
import { getSlaCalendar } from "./sla-calendar";
import { REQUEST_STATUSES, type RequestStatus } from "./status";

export const PAGE_SIZE = 14;

/** What a request row carries about the service type it was filed under (never the icon bytes). */
export const serviceTypeBadgeSelect = { id: true, key: true, name: true, iconType: true, color: true, updatedAt: true } satisfies Prisma.ServiceTypeSelect;

const rowSelect = {
  id: true,
  requestNo: true,
  title: true,
  type: true,
  status: true,
  priority: true,
  neededBy: true,
  createdAt: true,
  updatedAt: true,
  requestedForName: true,
  slaTier: true,
  firstResponseAt: true,
  responseDueAt: true,
  fulfillmentDueAt: true,
  closedAt: true,
  slaPausedAt: true,
  deletedAt: true,
  requester: { select: { name: true } },
  assignee: { select: { name: true } },
  serviceType: { select: serviceTypeBadgeSelect },
} satisfies Prisma.ServiceRequestSelect;

export type RequestRow = Prisma.ServiceRequestGetPayload<{ select: typeof rowSelect }>;

export type ListFilters = {
  q?: string;
  status?: RequestStatus | "OPEN" | "WAITING";
  type?: RequestType;
  scope?: "assigned" | "unassigned";
  sla?: "breached";
  page?: number;
  /** System management: every request (not only the viewer's own), if the viewer may manage the system. */
  console?: boolean;
  /** With `console`: also show deleted requests ("include") or only those ("only"). Ignored otherwise. */
  deleted?: "include" | "only";
};

export async function listRequests(viewer: Viewer, filters: ListFilters) {
  const staff = isStaff(viewer);
  const manage = filters.console === true && canManageSystem(viewer);
  const and: Prisma.ServiceRequestWhereInput[] = [];

  // Deleted requests are hidden from everybody except in system management.
  if (manage && filters.deleted === "only") and.push({ deletedAt: { not: null } });
  else if (!(manage && filters.deleted === "include")) and.push({ deletedAt: null });

  if (!staff && !manage) and.push({ OR: [{ requesterId: viewer.id }, { approverId: viewer.id }] });
  else if (staff && filters.scope === "assigned") and.push({ assigneeId: viewer.id });
  else if (staff && filters.scope === "unassigned") and.push({ assigneeId: null });

  if (staff && filters.sla === "breached") and.push(breachedWhere(new Date()));

  if (filters.status === "OPEN") and.push({ status: { in: OPEN_STATUSES } });
  else if (filters.status === "WAITING") and.push({ status: { in: ["NEED_INFO", "ON_HOLD"] } });
  else if (filters.status) and.push({ status: filters.status });

  if (filters.type) and.push({ type: filters.type });

  const q = filters.q?.trim();
  if (q) {
    const contains = { contains: q, mode: "insensitive" as const };
    and.push({
      OR: [
        { requestNo: contains },
        { title: contains },
        ...(staff || manage ? [{ requester: { name: contains } }, { requester: { email: contains } }] : []),
      ],
    });
  }

  const where: Prisma.ServiceRequestWhereInput = { AND: and };
  const total = await db.serviceRequest.count({ where });
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, filters.page ?? 1), pageCount);

  const items = await db.serviceRequest.findMany({
    where,
    select: rowSelect,
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });

  return { items, total, page, pageCount };
}

export async function getRequestDetail(viewer: Viewer, id: string) {
  const staff = isStaff(viewer);
  const request = await db.serviceRequest.findUnique({
    where: { id },
    include: {
      requester: { select: { id: true, name: true, email: true, department: true, phone: true } },
      assignee: { select: { id: true, name: true } },
      approver: { select: { id: true, name: true, department: true } },
      serviceType: { select: { ...serviceTypeBadgeSelect, fields: true, slaTier: true } },
      decidedBy: { select: { name: true } },
      deletedBy: { select: { name: true } },
      comments: {
        where: staff ? {} : { isInternal: false },
        orderBy: { createdAt: "asc" },
        include: { author: { select: { id: true, name: true, role: true } } },
      },
      events: {
        orderBy: { createdAt: "asc" },
        include: { actor: { select: { name: true } } },
      },
    },
  });
  if (!request || !canViewRequest(viewer, request)) return null;
  // A deleted request can still be opened from system management, to restore it.
  if (request.deletedAt && !canManageSystem(viewer)) return null;
  return request;
}

export type RequestDetail = NonNullable<Awaited<ReturnType<typeof getRequestDetail>>>;

/** Who a request can be assigned to: the IT team, which includes the department heads whatever their role. */
export function listAssignableStaff() {
  return db.user.findMany({
    where: { isActive: true, OR: [{ role: { in: ["IT_STAFF", "ADMIN"] } }, { canAssignRequests: true }] },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
}

/** Managers a requester can pick as approver (never themselves). */
export function listApprovers(excludeUserId: string) {
  return db.user.findMany({
    where: { isActive: true, role: "MANAGER", id: { not: excludeUserId } },
    select: { id: true, name: true, department: true },
    orderBy: { name: "asc" },
  });
}

/** The people who may mark a request as completed, for telling the IT team who to ask. */
export function listRequestClosers() {
  return db.user.findMany({
    where: { isActive: true, canCloseRequests: true },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
}

/** The department heads (who assign work), for telling the IT team who they are waiting for. */
export function listRequestAssigners() {
  return db.user.findMany({
    where: { isActive: true, canAssignRequests: true },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
}

/** People for the "actual user" field: name and department only, nothing else about them leaves the server. */
export function searchPeople(terms: string[], searcherId: string) {
  return db.user.findMany({
    where: peopleWhere(terms, searcherId),
    select: { id: true, name: true, department: true },
    orderBy: { name: "asc" },
    take: MAX_PEOPLE_RESULTS,
  });
}

const approvalSelect = {
  ...rowSelect,
  approverId: true,
  infoRequestedAt: true,
  infoAnsweredAt: true,
  approver: { select: { name: true } },
} satisfies Prisma.ServiceRequestSelect;

export type ApprovalRow = Prisma.ServiceRequestGetPayload<{ select: typeof approvalSelect }>;

/**
 * What waits for this manager's approval: the requests that name them, and those of any manager they are standing in
 * for right now. Never their own requests: nobody approves what they filed themselves.
 */
function waitingForApproval(viewer: Pick<Viewer, "id" | "actingFor">): Prisma.ServiceRequestWhereInput {
  return {
    approverId: { in: [viewer.id, ...(viewer.actingFor ?? [])] },
    requesterId: { not: viewer.id },
    status: "PENDING_APPROVAL",
    deletedAt: null,
  };
}

/** The oldest first, so the ones that have waited longest are at the top. */
export function listPendingApprovals(viewer: Pick<Viewer, "id" | "actingFor">): Promise<ApprovalRow[]> {
  return db.serviceRequest.findMany({ where: { ...waitingForApproval(viewer), deletedAt: null }, select: approvalSelect, orderBy: { createdAt: "asc" } });
}

export function countPendingApprovals(viewer: Pick<Viewer, "id" | "actingFor">) {
  return db.serviceRequest.count({ where: { ...waitingForApproval(viewer), deletedAt: null } });
}

/**
 * Requests that have been waiting on their approver for five working days or more, for system management. A request
 * waiting on the requester (the approver asked for more information) is not counted: that wait is not the approver's.
 */
export async function listOverdueApprovals(now: Date = new Date()) {
  const cal = getSlaCalendar();
  const pending = await db.serviceRequest.findMany({
    where: { status: "PENDING_APPROVAL", deletedAt: null, approverId: { not: null } },
    select: {
      id: true,
      requestNo: true,
      title: true,
      createdAt: true,
      infoRequestedAt: true,
      infoAnsweredAt: true,
      approver: { select: { id: true, name: true, isActive: true } },
    },
    orderBy: { createdAt: "asc" },
    take: 500,
  });
  const overdue = [];
  for (const request of pending) {
    const since = approverWaitingSince(request);
    if (!since || !request.approver) continue;
    const wait = approvalWait(since, now, cal);
    if (wait.level === "overdue") overdue.push({ ...request, approver: request.approver, wait });
  }
  return overdue;
}

/** Stand-in periods that are running or still to come, in which this manager is the one away or the one standing in. */
export function listDelegations(managerId: string, now: Date = new Date()) {
  return db.approvalDelegation.findMany({
    where: { OR: [{ managerId }, { delegateId: managerId }], revokedAt: null, endsAt: { gt: now } },
    select: {
      id: true,
      managerId: true,
      delegateId: true,
      startsAt: true,
      endsAt: true,
      manager: { select: { name: true } },
      delegate: { select: { name: true } },
    },
    orderBy: { startsAt: "asc" },
  });
}

/** For the new-request form: which of these managers have a stand-in right now, and until when. */
export function activeStandIns(managerIds: string[], now: Date = new Date()) {
  if (managerIds.length === 0) return Promise.resolve([]);
  return db.approvalDelegation.findMany({
    where: { managerId: { in: managerIds }, revokedAt: null, startsAt: { lte: now }, endsAt: { gt: now }, delegate: { isActive: true } },
    select: { managerId: true, endsAt: true, delegate: { select: { name: true } } },
  });
}

export async function getEmployeeDashboard(viewer: Viewer) {
  const mine: Prisma.ServiceRequestWhereInput = { requesterId: viewer.id, deletedAt: null };
  const [grouped, recent] = await Promise.all([
    db.serviceRequest.groupBy({ by: ["status"], where: mine, _count: { _all: true } }),
    db.serviceRequest.findMany({ where: mine, select: rowSelect, orderBy: { createdAt: "desc" }, take: 6 }),
  ]);
  return { counts: toStatusCounts(grouped), recent };
}

// Requests assigned to an IT person that are theirs to do (not waiting for a manager, not closed). A request that
// was assigned but not started yet ("waiting for IT") counts: being assigned is how the person learns it is theirs.
const MY_TASK_STATUSES: RequestStatus[] = ["SUBMITTED", "IN_REVIEW", "NEED_INFO", "ON_HOLD", "APPROVED", "IN_PROGRESS"];

/** The open requests assigned to this IT person, most recently touched first. */
export function listMyTasks(userId: string) {
  return db.serviceRequest.findMany({
    where: { assigneeId: userId, status: { in: MY_TASK_STATUSES }, deletedAt: null },
    select: rowSelect,
    orderBy: { updatedAt: "desc" },
    take: 200,
  });
}

export function countMyTasks(userId: string) {
  return db.serviceRequest.count({ where: { assigneeId: userId, status: { in: MY_TASK_STATUSES }, deletedAt: null } });
}

export async function getStaffDashboard() {
  const [grouped, unassigned] = await Promise.all([
    db.serviceRequest.groupBy({ by: ["status"], where: { deletedAt: null }, _count: { _all: true } }),
    db.serviceRequest.count({ where: { assigneeId: null, status: { in: ["SUBMITTED", "IN_REVIEW"] }, deletedAt: null } }),
  ]);
  return { counts: toStatusCounts(grouped), unassigned };
}

/**
 * How many requests sit in each status, for the workflow page. It counts the same requests the request list shows
 * this viewer (IT staff: all of them; anyone else: the ones they filed or were asked to approve), so each number
 * matches the list it links to.
 */
export async function getWorkflowCounts(viewer: Viewer) {
  const where: Prisma.ServiceRequestWhereInput = isStaff(viewer)
    ? { deletedAt: null }
    : { deletedAt: null, OR: [{ requesterId: viewer.id }, { approverId: viewer.id }] };
  const grouped = await db.serviceRequest.groupBy({ by: ["status"], where, _count: { _all: true } });
  return toStatusCounts(grouped);
}

/** How many days of requests filed per day the home page charts (twice the period it compares). */
export const INSIGHT_DAYS = 28;

// Open requests that are in the IT team's hands (a request waiting for its manager is not).
const WORKLOAD_STATUSES = OPEN_STATUSES.filter((status) => status !== "PENDING_APPROVAL");

export type StaffInsights = {
  /** Requests filed per day, oldest first (INSIGHT_DAYS days, ending today). */
  daily: DayCount[];
  /** This month's requests by type, the most common first. */
  byType: { type: RequestType; count: number }[];
  /** Open requests by assignee, the busiest first; name is null for the ones nobody has taken. */
  workload: { name: string | null; count: number }[];
};

/** The figures behind the charts on the IT team's home page. Deleted requests are never counted. */
export async function getStaffInsights(now: Date = new Date()): Promise<StaffInsights> {
  const cal = getSlaCalendar();
  const monthStart = startOfMonthBangkok(now, cal);
  const windowStart = new Date(`${dailyCounts([], now, INSIGHT_DAYS)[0].date}T00:00:00+07:00`);

  const [recent, types, assigned] = await Promise.all([
    db.serviceRequest.findMany({ where: { createdAt: { gte: windowStart }, deletedAt: null }, select: { createdAt: true, status: true }, take: 20_000 }),
    db.serviceRequest.groupBy({ by: ["type"], where: { createdAt: { gte: monthStart }, deletedAt: null }, _count: { _all: true } }),
    db.serviceRequest.groupBy({ by: ["assigneeId"], where: { status: { in: WORKLOAD_STATUSES }, deletedAt: null }, _count: { _all: true } }),
  ]);

  const staff = await db.user.findMany({
    where: { id: { in: assigned.flatMap((row) => (row.assigneeId ? [row.assigneeId] : [])) } },
    select: { id: true, name: true },
  });
  const nameOf = new Map(staff.map((person) => [person.id, person.name]));

  return {
    daily: dailyCounts(
      recent.map((row) => ({ createdAt: row.createdAt, closed: !OPEN_STATUSES.includes(row.status) })),
      now,
      INSIGHT_DAYS,
    ),
    byType: types.map((row) => ({ type: row.type, count: row._count._all })).sort((a, b) => b.count - a.count),
    workload: assigned
      .map((row) => ({ name: row.assigneeId ? (nameOf.get(row.assigneeId) ?? null) : null, count: row._count._all }))
      .sort((a, b) => b.count - a.count),
  };
}

function toStatusCounts(grouped: { status: RequestStatus; _count: { _all: number } }[]) {
  const counts = Object.fromEntries(REQUEST_STATUSES.map((s) => [s, 0])) as Record<RequestStatus, number>;
  for (const row of grouped) counts[row.status] = row._count._all;
  return counts;
}

// ---------------------------------------------------------------------------------------------
// SLA
// ---------------------------------------------------------------------------------------------

const slaSelect = {
  slaTier: true,
  status: true,
  createdAt: true,
  firstResponseAt: true,
  responseDueAt: true,
  fulfillmentDueAt: true,
  closedAt: true,
  slaPausedAt: true,
} satisfies Prisma.ServiceRequestSelect;

export type SlaOverview = {
  breachedOpen: number;
  atRisk: number;
  paused: number;
  monthRequests: number;
  response: PassRate;
  fulfillment: PassRate;
};

/** Open-request SLA health plus this month's pass rates (requests created this month). */
export async function getSlaOverview(now: Date = new Date()): Promise<SlaOverview> {
  const cal = getSlaCalendar();
  const monthStart = startOfMonthBangkok(now, cal);

  const [open, month] = await Promise.all([
    db.serviceRequest.findMany({ where: { status: { in: OPEN_STATUSES }, deletedAt: null }, select: slaSelect }),
    db.serviceRequest.findMany({ where: { createdAt: { gte: monthStart }, deletedAt: null }, select: slaSelect }),
  ]);

  let breachedOpen = 0;
  let atRisk = 0;
  let paused = 0;
  for (const request of open) {
    const { response, fulfillment } = evaluateSla(request as SlaSubject, now, cal);
    const clocks = [response, fulfillment];
    if (clocks.some((c) => c.state === "breached")) breachedOpen++;
    else if (clocks.some((c) => c.state === "paused")) paused++;
    else if (clocks.some((c) => c.state === "running" && (c.percentUsed ?? 0) >= 0.8)) atRisk++;
  }

  const evaluated = month.map((request) => evaluateSla(request as SlaSubject, now, cal));
  return {
    breachedOpen,
    atRisk,
    paused,
    monthRequests: month.length,
    response: tally(evaluated.map((e) => e.response.state)),
    fulfillment: tally(evaluated.map((e) => e.fulfillment.state)),
  };
}

// ---------------------------------------------------------------------------------------------
// Knowledge base
// ---------------------------------------------------------------------------------------------

const articleSelect = {
  id: true,
  title: true,
  category: true,
  summary: true,
  isPublished: true,
  updatedAt: true,
} satisfies Prisma.KbArticleSelect;

export type ArticleRow = Prisma.KbArticleGetPayload<{ select: typeof articleSelect }>;

export async function searchArticles(viewer: Viewer, params: { q?: string; category?: string }): Promise<ArticleRow[]> {
  const and: Prisma.KbArticleWhereInput[] = [];
  if (!canEditKb(viewer)) and.push({ isPublished: true });
  if (params.category && isKbCategory(params.category)) and.push({ category: params.category });

  // Every word must appear somewhere in the title, summary or body.
  const words = (params.q ?? "").trim().split(/\s+/).filter(Boolean).slice(0, 6);
  for (const word of words) {
    const contains = { contains: word, mode: "insensitive" as const };
    and.push({ OR: [{ title: contains }, { summary: contains }, { body: contains }] });
  }

  return db.kbArticle.findMany({ where: { AND: and }, select: articleSelect, orderBy: { updatedAt: "desc" }, take: 40 });
}

export async function getArticle(viewer: Viewer, id: string) {
  const article = await db.kbArticle.findUnique({
    where: { id },
    include: { author: { select: { name: true } } },
  });
  if (!article || (!article.isPublished && !canEditKb(viewer))) return null;
  return article;
}

// ---------------------------------------------------------------------------------------------
// System management
// ---------------------------------------------------------------------------------------------

export type UserListFilters = { q?: string; role?: Role; status?: "active" | "inactive"; page?: number };

export async function listUsersForAdmin(filters: UserListFilters) {
  const where: Prisma.UserWhereInput = {};
  const q = filters.q?.trim();
  if (q) {
    const contains = { contains: q, mode: "insensitive" as const };
    where.OR = [{ name: contains }, { email: contains }];
  }
  if (filters.role) where.role = filters.role;
  if (filters.status) where.isActive = filters.status === "active";

  const total = await db.user.count({ where });
  const { page, pageCount, skip } = paginate(total, filters.page ?? 1, PAGE_SIZE);
  const items = await db.user.findMany({
    where,
    select: { id: true, name: true, email: true, department: true, role: true, isActive: true, canCloseRequests: true, canAssignRequests: true, lastLoginAt: true, mustChangePassword: true, tempPasswordExpiresAt: true },
    orderBy: [{ role: "desc" }, { name: "asc" }],
    skip,
    take: PAGE_SIZE,
  });
  return { items, total, page, pageCount };
}

/** Every article, published or not, for system management. */
export async function listArticlesForAdmin(filters: { q?: string; page?: number }) {
  const where: Prisma.KbArticleWhereInput = {};
  const q = filters.q?.trim();
  if (q) {
    const contains = { contains: q, mode: "insensitive" as const };
    where.OR = [{ title: contains }, { summary: contains }];
  }

  const total = await db.kbArticle.count({ where });
  const { page, pageCount, skip } = paginate(total, filters.page ?? 1, PAGE_SIZE);
  const items = await db.kbArticle.findMany({ where, select: articleSelect, orderBy: { updatedAt: "desc" }, skip, take: PAGE_SIZE });
  return { items, total, page, pageCount };
}

/** The change log of users and knowledge base articles, newest first. */
export async function listAuditLogs(requestedPage: number) {
  const total = await db.auditLog.count();
  const { page, pageCount, skip } = paginate(total, requestedPage, PAGE_SIZE);
  const rows = await db.auditLog.findMany({
    select: { id: true, action: true, entity: true, summary: true, createdAt: true, actor: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
    skip,
    take: PAGE_SIZE,
  });
  return { items: rows, total, page, pageCount };
}

// ---------------------------------------------------------------------------------------------
// Service types added by administrators
// ---------------------------------------------------------------------------------------------

/** The service types people can file a request under right now, for the catalogue. */
/**
 * Which kinds of request a person filed most recently, newest first and each kind once: the "file again" row of
 * the catalog. A kind is a built-in type, or a service type an administrator added (by its key).
 */
export async function listRecentRequestKinds(userId: string, limit = 6): Promise<{ type: RequestType; serviceKey: string | null }[]> {
  const rows = await db.serviceRequest.findMany({
    where: { requesterId: userId, deletedAt: null },
    orderBy: { createdAt: "desc" },
    take: 60,
    select: { type: true, serviceType: { select: { key: true, isActive: true } } },
  });
  const seen = new Set<string>();
  const kinds: { type: RequestType; serviceKey: string | null }[] = [];
  for (const row of rows) {
    if (row.serviceType && !row.serviceType.isActive) continue;
    const serviceKey = row.serviceType?.key ?? null;
    const id = `${row.type}:${serviceKey ?? ""}`;
    if (seen.has(id)) continue;
    seen.add(id);
    kinds.push({ type: row.type as RequestType, serviceKey });
    if (kinds.length >= limit) break;
  }
  return kinds;
}

export function listActiveServiceTypes() {
  return db.serviceType.findMany({
    where: { isActive: true },
    select: { ...serviceTypeBadgeSelect, categoryKey: true, description: true, slaTier: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
}

/** One active service type by its key in the URL, with its fields, for the new-request form. */
export function getActiveServiceType(key: string) {
  return db.serviceType.findFirst({
    where: { key, isActive: true },
    select: { ...serviceTypeBadgeSelect, categoryKey: true, description: true, slaTier: true, fields: true },
  });
}

/** Every service type, hidden ones included, with how many requests use each, for system management. */
export function listServiceTypesForAdmin() {
  return db.serviceType.findMany({
    select: {
      ...serviceTypeBadgeSelect,
      categoryKey: true,
      description: true,
      slaTier: true,
      fields: true,
      isActive: true,
      sortOrder: true,
      createdAt: true,
      createdBy: { select: { name: true } },
      _count: { select: { requests: true } },
    },
    orderBy: [{ categoryKey: "asc" }, { sortOrder: "asc" }, { createdAt: "asc" }],
  });
}
