// Role-based access rules. Pure module: no database or framework access, so it is unit-testable.
// Every server action / page must call these; hiding buttons in the UI is not a security control.

import type { Role } from "./labels";
import {
  CANCELLABLE_STATUSES,
  DECISION_STATUSES,
  isClosed,
  staffNextStatuses,
  type RequestStatus,
} from "./status";

/**
 * `actingFor` lists the managers who are away and have named this person to approve in their place right now
 * (see delegation-rules.ts). It is loaded with the user on every request, so a stand-in ends the moment the period does.
 * `canClose` says this person may mark a request as completed (see canCloseRequests).
 * `canAssign` says this person is a department head: they hand requests to the IT team and can take one themselves
 * (see canAssignRequests and isStaff).
 */
export type Viewer = { id: string; role: Role; actingFor?: readonly string[]; canClose?: boolean; canAssign?: boolean };
export type RequestRef = { requesterId: string; status: RequestStatus; approverId?: string | null; assigneeId?: string | null };

/**
 * The IT team: IT staff, administrators, and the department heads (people given the right to assign work, whatever
 * their role). A department head hands requests to the team and can take one themselves, so everything the IT team
 * can see and do on a request is open to them too.
 */
export function isStaff(viewer: Viewer): boolean {
  return viewer.role === "IT_STAFF" || viewer.role === "ADMIN" || viewer.canAssign === true;
}

export function isAdmin(viewer: Viewer): boolean {
  return viewer.role === "ADMIN";
}

/** Managers are the only people who can approve requests; IT staff and admins cannot. */
export function isManager(viewer: Viewer): boolean {
  return viewer.role === "MANAGER";
}

/** The manager the requester picked to approve this request, or the person standing in for them while they are away. */
export function isApproverOf(viewer: Viewer, request: Pick<RequestRef, "approverId">): boolean {
  if (!request.approverId) return false;
  return request.approverId === viewer.id || (viewer.actingFor?.includes(request.approverId) ?? false);
}

/** True when the viewer is looking at this request as the stand-in, not as the approver the requester picked. */
export function isStandingIn(viewer: Viewer, request: Pick<RequestRef, "approverId">): boolean {
  return !!request.approverId && request.approverId !== viewer.id && isApproverOf(viewer, request);
}

/** System management (users, requests, knowledge base) is open to administrators and managers. */
export function canManageSystem(viewer: Viewer): boolean {
  return viewer.role === "ADMIN" || viewer.role === "MANAGER";
}

export function canViewRequest(viewer: Viewer, request: Pick<RequestRef, "requesterId" | "approverId">): boolean {
  return isStaff(viewer) || canManageSystem(viewer) || request.requesterId === viewer.id || isApproverOf(viewer, request);
}

export function canCancelRequest(viewer: Viewer, request: RequestRef): boolean {
  return request.requesterId === viewer.id && CANCELLABLE_STATUSES.includes(request.status);
}

/**
 * What the message box on a request page should show: the form ("open"), a note that the request is
 * finished ("closed", only for someone who took part in it), or nothing ("not-participant").
 */
export type CommentAvailability = "open" | "closed" | "not-participant";

export function commentAvailability(viewer: Viewer, request: RequestRef): CommentAvailability {
  if (isStaff(viewer)) return "open";
  // Opening a request from system management does not make a manager a participant in it.
  const involved = request.requesterId === viewer.id || isApproverOf(viewer, request);
  if (!involved) return "not-participant";
  return isClosed(request.status) ? "closed" : "open";
}

export function canComment(viewer: Viewer, request: RequestRef): boolean {
  return commentAvailability(viewer, request) === "open";
}

export function canPostInternalNote(viewer: Viewer): boolean {
  return isStaff(viewer);
}

/**
 * Only a user whose role is MANAGER, and who the requester chose for this request (or who stands in for that manager
 * while they are away), can approve or reject it, never their own request. The role is read on every request, so
 * changing someone's role also takes effect on requests that are already waiting for them.
 */
export function canDecideAsManager(viewer: Viewer, request: RequestRef): boolean {
  return (
    isManager(viewer) &&
    isApproverOf(viewer, request) &&
    request.status === "PENDING_APPROVAL" &&
    request.requesterId !== viewer.id
  );
}

export type UserTarget = { id: string; role: Role; isActive: boolean };
/** The new role and active flag for a user (profile-only edits pass the current ones), or a deletion. */
export type UserEdit = { role: Role; isActive: boolean } | { delete: true };
export type ModifyUserResult =
  | { ok: true }
  | { ok: false; reason: "not-allowed" | "admin-protected" | "admin-grant" | "self" };

/**
 * Whether `actor` may apply `edit` to the `target` user. Managers cannot touch administrator accounts or
 * make anyone an administrator, and nobody can change their own role or status or delete themselves, so
 * the last administrator can never be removed.
 */
export function canModifyUser(actor: Viewer, target: UserTarget, edit: UserEdit): ModifyUserResult {
  if (!canManageSystem(actor)) return { ok: false, reason: "not-allowed" };
  if (!isAdmin(actor)) {
    if (target.role === "ADMIN") return { ok: false, reason: "admin-protected" };
    if ("role" in edit && edit.role === "ADMIN") return { ok: false, reason: "admin-grant" };
  }
  if (actor.id === target.id) {
    const changesSelf = "delete" in edit || edit.role !== target.role || edit.isActive !== target.isActive;
    if (changesSelf) return { ok: false, reason: "self" };
  }
  return { ok: true };
}

/**
 * Setting another person's temporary password: administrators only (a manager who could would be able to take over
 * an administrator's account), and never one's own, which is changed on the profile page.
 */
export function canSetPassword(actor: Viewer, target: { id: string; role: Role }): boolean {
  return isAdmin(actor) && actor.id !== target.id;
}

export function canCreateUser(actor: Viewer, role: Role): boolean {
  return canManageSystem(actor) && (role !== "ADMIN" || isAdmin(actor));
}

/** IT staff write knowledge base articles; managers and administrators can too, from system management. */
export function canEditKb(viewer: Viewer): boolean {
  return isStaff(viewer) || canManageSystem(viewer);
}

export function canDeleteKb(viewer: Viewer): boolean {
  return canManageSystem(viewer);
}

export function canEditRequest(viewer: Viewer, request: { deletedAt: Date | null }): boolean {
  return canManageSystem(viewer) && request.deletedAt === null;
}

/**
 * Closing a request (marking it completed) is given to named people in system management, not to a role: an IT staff
 * member or an administrator without it can do the work but not close it, and a manager with it can close.
 */
export function canCloseRequests(viewer: Viewer): boolean {
  return viewer.canClose === true;
}

/** True when the request is at a point where it could be completed, whoever is looking at it. */
export function isReadyToClose(status: RequestStatus): boolean {
  return staffNextStatuses(status).includes("COMPLETED");
}

/**
 * A department head: the right to hand a request to someone of the IT team, or to take it themselves. It is given to
 * named people in system management, not to a role, so one person can be an approver and a department head at once.
 * The rest of the IT team does not pick its own work.
 */
export function canAssignRequests(viewer: Viewer): boolean {
  return viewer.canAssign === true;
}

/**
 * Whether this member of the IT team may work on the request (start it, ask for information, put it on hold, reject
 * it): the person it was assigned to, or a department head, who could assign it to themselves anyway.
 */
export function canWorkOnRequest(viewer: Viewer, request: Pick<RequestRef, "assigneeId">): boolean {
  if (!isStaff(viewer)) return false;
  return canAssignRequests(viewer) || (!!request.assigneeId && request.assigneeId === viewer.id);
}

/** True when a member of the IT team is kept from working on a request only because it was not assigned to them. */
export function isWaitingForAssignment(viewer: Viewer, request: Pick<RequestRef, "assigneeId" | "status">): boolean {
  return isStaff(viewer) && !canWorkOnRequest(viewer, request) && staffNextStatuses(request.status).some((to) => to !== "COMPLETED");
}

/**
 * Statuses this viewer may move the request to.
 * Separation of duties: IT staff cannot approve or reject their own request (admins can).
 * The IT team works only on what was assigned to them (canWorkOnRequest). Completing is only for the people who may
 * close requests, whoever the request was assigned to; someone who may close but may not work on the request gets
 * that one move and nothing else.
 */
export function allowedStatusChanges(viewer: Viewer, request: RequestRef): RequestStatus[] {
  const mayClose = canCloseRequests(viewer);
  const next = staffNextStatuses(request.status).filter((to) => to !== "COMPLETED" || mayClose);
  if (!canWorkOnRequest(viewer, request)) return next.filter((to) => to === "COMPLETED");
  const own = request.requesterId === viewer.id && !isAdmin(viewer);
  return next.filter((to) => !(own && DECISION_STATUSES.includes(to)));
}
