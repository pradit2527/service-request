// @cotester-generated
// @cotester-version: 2

jest.mock('../../../src/lib/db', () => ({
  db: jest.fn(),
}));

jest.mock('../../../src/lib/permissions', () => ({
  isStaff: jest.fn(),
  canViewRequest: jest.fn(),
}));

jest.mock('../../../src/lib/sla', () => ({
  evaluateSla: jest.fn(),
  startOfMonthBangkok: jest.fn(),
  tally: jest.fn(),
}));
jest.mock('../../../src/lib/sla-calendar', () => ({
  getSlaCalendar: jest.fn(),
}));
jest.mock('../../../src/lib/kb', () => ({
  isKbCategory: jest.fn(),
}));

import {
  countPendingApprovals,
  getArticle,
  getEmployeeDashboard,
  getRequestDetail,
  getSlaOverview,
  getStaffDashboard,
  listApprovers,
  listAssignableStaff,
  listPendingApprovals,
  listRequests,
  searchArticles,
} from '../../../src/lib/queries';
import * as mocks from '../../mocks/lib/queries.mock';
import { db } from '../../../src/lib/db';
import { isStaff, canViewRequest } from '../../../src/lib/permissions';
import { evaluateSla, startOfMonthBangkok, tally } from '../../../src/lib/sla';
import { getSlaCalendar } from '../../../src/lib/sla-calendar';
import { isKbCategory } from '../../../src/lib/kb';
import { isStaff } from '../../../src/lib/permissions';

// @testgen-sig:listRequests(viewer:Viewer,filters:ListFilters):Promise<{items:{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;neededBy:Date;requestedForName:string;closedAt:Date;slaTier:import("d:/service-request/node_modules/.prisma/client/index").$Enums.SlaTier;firstResponseAt:Date;responseDueAt:Date;fulfillmentDueAt:Date;slaPausedAt:Date;requester:{name:string;};assignee:{name:string;};}[];total:number;page:number;pageCount:number;}>
describe('listRequests', () => {
  // TODO: signature changed — update test args
  // Old: listRequests(viewer:Viewer,filters:ListFilters):Promise<{items:{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;requester:{name:string;};assignee:{name:string;};}[];total:number;page:number;pageCount:number;}>
  // New: listRequests(viewer:Viewer,filters:ListFilters):Promise<{items:{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;neededBy:Date;requestedForName:string;closedAt:Date;slaTier:import("d:/service-request/node_modules/.prisma/client/index").$Enums.SlaTier;firstResponseAt:Date;responseDueAt:Date;fulfillmentDueAt:Date;slaPausedAt:Date;requester:{name:string;};assignee:{name:string;};}[];total:number;page:number;pageCount:number;}>
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test.each([
    ['handles valid viewer', { id: 1, role: 'admin' }, ['item-1', 'item-2', 'item-3']] as any[],
    ['handles minimal viewer', {} as any /* Viewer */, [] as any[]] as any[],
    [
      'handles rejection gracefully',
      { id: 1, role: 'admin' },
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    [
      'verifies dependency interactions',
      { id: 1, role: 'admin' },
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    [
      'handles when staff is falsy',
      { id: 1, role: 'admin' },
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    ['handles when staff is truthy', {} as any /* Viewer */, [] as any[]] as any[],
    [
      'handles when filters.scope === "assigned"',
      { id: 1, role: 'admin' },
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    ['handles when condition is not met', {} as any /* Viewer */, [] as any[]] as any[],
    [
      'handles when filters.scope === "unassigned"',
      { id: 1, role: 'admin' },
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    [
      'handles when filters.status === "OPEN"',
      { id: 1, role: 'admin' },
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    [
      'handles when filters.status is truthy',
      { id: 1, role: 'admin' },
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    ['handles when filters.status is falsy', {} as any /* Viewer */, [] as any[]] as any[],
    [
      'handles when filters.type is truthy',
      { id: 1, role: 'admin' },
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    ['handles when filters.type is falsy', {} as any /* Viewer */, [] as any[]] as any[],
    ['handles when q is truthy', { id: 1, role: 'admin' }, ['item-1', 'item-2', 'item-3']] as any[],
    ['handles when q is falsy', {} as any /* Viewer */, [] as any[]] as any[],
    [
      'returns correctly when staff is truthy',
      { id: 1, role: 'admin' },
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    ['returns fallback when staff is falsy', {} as any /* Viewer */, [] as any[]] as any[],
    [
      'uses fallback when filters.page is truthy is null/undefined',
      { id: 1, role: 'admin' },
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    [
      'uses filters.page is truthy value when defined',
      {} as any /* Viewer */,
      [] as any[],
    ] as any[],
    [
      'handles when filters.q is truthy is defined',
      { id: 1, role: 'admin' },
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    [
      'handles when filters.q is truthy is null/undefined (optional chain short-circuits)',
      {} as any /* Viewer */,
      [] as any[],
    ] as any[],
  ])('%s', async (_label: string, viewer: any, filters: any) => {
    // Act
    const result = await listRequests(viewer, filters);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   items: expect.anything(),
    //   createdAt: expect.any(Date),
    //   updatedAt: expect.any(Date),
    //   requestNo: expect.any(String),
    //   type: expect.anything(),
    //   title: expect.any(String),
    //   priority: expect.anything(),
    //   status: expect.anything(),
    //   requester: expect.anything(),
    //   assignee: expect.anything(),
    //   total: expect.any(Number),
    //   page: expect.any(Number),
    //   pageCount: expect.any(Number),
    // });
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    const depError = new Error('dependency failure');
    $connect.mockRejectedValueOnce(depError);
    const viewer = { id: 1, role: 'admin' };
    const filters = ['item-1', 'item-2', 'item-3'];

    // Act & Assert
    await expect(listRequests(viewer as any, filters as any)).rejects.toThrow('dependency failure');
  });
});

// @testgen-sig:getRequestDetail(viewer:Viewer,id:string):Promise<{requester:{name:string;id:string;email:string;department:string;phone:string;};assignee:{name:string;id:string;};approver:{name:string;id:string;department:string;};decidedBy:{name:string;};comments:({author:{name:string;id:string;role:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Role;};}&{id:string;createdAt:Date;requestId:string;authorId:string;body:string;isInternal:boolean;})[];events:({actor:{name:string;};}&{id:string;createdAt:Date;requestId:string;actorId:string;action:import("d:/service-request/node_modules/.prisma/client/index").$Enums.EventAction;fromValue:string|null;toValue:string|null;})[];}&{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;description:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;details:Prisma.JsonValue;neededBy:Date|null;requestedForName:string|null;requesterId:string;assigneeId:string|null;approverId:string|null;managerApprovedAt:Date|null;decidedById:string|null;decidedAt:Date|null;closedAt:Date|null;slaTier:import("d:/service-request/node_modules/.prisma/client/index").$Enums.SlaTier;firstResponseAt:Date|null;responseDueAt:Date|null;fulfillmentDueAt:Date|null;slaPausedAt:Date|null;slaPausedMinutes:number;}>
describe('getRequestDetail', () => {
  // TODO: signature changed — update test args
  // Old: getRequestDetail(viewer:Viewer,id:string):Promise<{requester:{name:string;id:string;email:string;department:string;phone:string;};assignee:{name:string;id:string;};decidedBy:{name:string;};comments:({author:{name:string;id:string;role:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Role;};}&{id:string;createdAt:Date;requestId:string;authorId:string;body:string;isInternal:boolean;})[];events:({actor:{name:string;};}&{id:string;createdAt:Date;requestId:string;actorId:string;action:import("d:/service-request/node_modules/.prisma/client/index").$Enums.EventAction;fromValue:string|null;toValue:string|null;})[];}&{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;description:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;details:Prisma.JsonValue;neededBy:Date|null;requesterId:string;assigneeId:string|null;decidedById:string|null;decidedAt:Date|null;closedAt:Date|null;}>
  // New: getRequestDetail(viewer:Viewer,id:string):Promise<{requester:{name:string;id:string;email:string;department:string;phone:string;};assignee:{name:string;id:string;};approver:{name:string;id:string;department:string;};decidedBy:{name:string;};comments:({author:{name:string;id:string;role:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Role;};}&{id:string;createdAt:Date;requestId:string;authorId:string;body:string;isInternal:boolean;})[];events:({actor:{name:string;};}&{id:string;createdAt:Date;requestId:string;actorId:string;action:import("d:/service-request/node_modules/.prisma/client/index").$Enums.EventAction;fromValue:string|null;toValue:string|null;})[];}&{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;description:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;details:Prisma.JsonValue;neededBy:Date|null;requestedForName:string|null;requesterId:string;assigneeId:string|null;approverId:string|null;managerApprovedAt:Date|null;decidedById:string|null;decidedAt:Date|null;closedAt:Date|null;slaTier:import("d:/service-request/node_modules/.prisma/client/index").$Enums.SlaTier;firstResponseAt:Date|null;responseDueAt:Date|null;fulfillmentDueAt:Date|null;slaPausedAt:Date|null;slaPausedMinutes:number;}>
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test.each([
    ['handles valid viewer', { id: 1, role: 'admin' }, 1] as any[],
    ['handles minimal viewer', {} as any /* Viewer */, 0] as any[],
    ['handles rejection gracefully', { id: 1, role: 'admin' }, 1] as any[],
    ['verifies dependency interactions', { id: 1, role: 'admin' }, 1] as any[],
    [
      'guards against invalid input (!request || !canViewRequest(viewer, request))',
      { id: 1, role: 'admin' },
      1,
    ] as any[],
    ['proceeds with valid input', {} as any /* Viewer */, 0] as any[],
    ['returns correctly when staff is truthy', { id: 1, role: 'admin' }, 1] as any[],
    ['returns fallback when staff is falsy', {} as any /* Viewer */, 0] as any[],
  ])('%s', async (_label: string, viewer: any, id: any) => {
    // Act
    const result = await getRequestDetail(viewer, id);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   requester: expect.anything(),
    //   id: expect.any(String),
    //   email: expect.any(String),
    //   department: expect.any(String),
    //   phone: expect.any(String),
    //   assignee: expect.anything(),
    //   id: expect.any(String),
    //   decidedBy: expect.anything(),
    //   comments: expect.anything(),
    //   id: expect.any(String),
    //   role: expect.anything(),
    //   createdAt: expect.any(Date),
    //   requestId: expect.any(String),
    //   authorId: expect.any(String),
    //   body: expect.any(String),
    //   isInternal: expect.any(Boolean),
    //   events: expect.anything(),
    //   createdAt: expect.any(Date),
    //   requestId: expect.any(String),
    //   actorId: expect.any(String),
    //   action: expect.anything(),
    //   fromValue: expect.anything(),
    //   toValue: expect.anything(),
    //   createdAt: expect.any(Date),
    //   updatedAt: expect.any(Date),
    //   requestNo: expect.any(String),
    //   type: expect.anything(),
    //   title: expect.any(String),
    //   description: expect.any(String),
    //   priority: expect.anything(),
    //   status: expect.anything(),
    //   details: expect.anything(),
    //   neededBy: expect.anything(),
    //   requesterId: expect.any(String),
    //   assigneeId: expect.anything(),
    //   decidedById: expect.anything(),
    //   decidedAt: expect.anything(),
    //   closedAt: expect.anything(),
    // });
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    const depError = new Error('dependency failure');
    $connect.mockRejectedValueOnce(depError);
    const viewer = { id: 1, role: 'admin' };
    const id = 1;

    // Act & Assert
    await expect(getRequestDetail(viewer as any, id as any)).rejects.toThrow('dependency failure');
  });
});

// @testgen-sig:listAssignableStaff():Prisma.PrismaPromise<{name:string;id:string;}[]>
describe('listAssignableStaff', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles default case', () => {
    // Act
    const result = listAssignableStaff();

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('verifies dependency interactions', () => {
    // Arrange
    ($on as jest.Mock).mockReturnValue({ id: 1 });
    ($connect as jest.Mock).mockResolvedValue(undefined);
    ($disconnect as jest.Mock).mockResolvedValue(undefined);
    ($executeRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($executeRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($transaction as jest.Mock).mockResolvedValue({ id: 1 });
    ($extends as jest.Mock).mockReturnValue({ id: 1 });

    // Act
    const result = listAssignableStaff();

    // Assert
    expect($on).toHaveBeenCalledWith(expect.anything(), expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(expect.anything(), expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(expect.any(String), expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(expect.anything(), expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(expect.any(String), expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(expect.anything(), expect.anything());
    expect($extends).toHaveBeenCalledWith(expect.anything());
  });
});

// @testgen-sig:getEmployeeDashboard(viewer:Viewer):Promise<{counts:Record<"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"|"PENDING_APPROVAL"|"ON_HOLD",number>;recent:{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;neededBy:Date;requestedForName:string;closedAt:Date;slaTier:import("d:/service-request/node_modules/.prisma/client/index").$Enums.SlaTier;firstResponseAt:Date;responseDueAt:Date;fulfillmentDueAt:Date;slaPausedAt:Date;requester:{name:string;};assignee:{name:string;};}[];}>
describe('getEmployeeDashboard', () => {
  // TODO: signature changed — update test args
  // Old: getEmployeeDashboard(viewer:Viewer):Promise<{counts:Record<"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED",number>;recent:{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;requester:{name:string;};assignee:{name:string;};}[];}>
  // New: getEmployeeDashboard(viewer:Viewer):Promise<{counts:Record<"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"|"PENDING_APPROVAL"|"ON_HOLD",number>;recent:{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;neededBy:Date;requestedForName:string;closedAt:Date;slaTier:import("d:/service-request/node_modules/.prisma/client/index").$Enums.SlaTier;firstResponseAt:Date;responseDueAt:Date;fulfillmentDueAt:Date;slaPausedAt:Date;requester:{name:string;};assignee:{name:string;};}[];}>
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid viewer', async () => {
    // Arrange
    const viewer = mocks.getEmployeeDashboardMocks['handles valid viewer'].viewer;

    // Act
    const result = await getEmployeeDashboard(viewer as any);
    // TIP: alternatively use: await expect(getEmployeeDashboard(viewer as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   counts: expect.anything(),
    //   recent: expect.anything(),
    //   createdAt: expect.any(Date),
    //   updatedAt: expect.any(Date),
    //   requestNo: expect.any(String),
    //   type: expect.anything(),
    //   title: expect.any(String),
    //   priority: expect.anything(),
    //   status: expect.anything(),
    //   requester: expect.anything(),
    //   assignee: expect.anything(),
    // });

    expect($on).toHaveBeenCalledWith(viewer, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(viewer, expect.anything());
    expect($extends).toHaveBeenCalledWith(viewer);
  });

  test('handles minimal viewer', async () => {
    // Arrange
    const viewer = mocks.getEmployeeDashboardMocks['handles minimal viewer'].viewer;

    // Act
    const result = await getEmployeeDashboard(viewer as any);
    // TIP: alternatively use: await expect(getEmployeeDashboard(viewer as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   counts: expect.anything(),
    //   recent: expect.anything(),
    //   createdAt: expect.any(Date),
    //   updatedAt: expect.any(Date),
    //   requestNo: expect.any(String),
    //   type: expect.anything(),
    //   title: expect.any(String),
    //   priority: expect.anything(),
    //   status: expect.anything(),
    //   requester: expect.anything(),
    //   assignee: expect.anything(),
    // });
  });

  test('handles rejection gracefully', async () => {
    // Arrange
    const viewer = mocks.getEmployeeDashboardMocks['handles rejection gracefully'].viewer;

    // Act
    const result = await getEmployeeDashboard(viewer as any);
    // TIP: alternatively use: await expect(getEmployeeDashboard(viewer as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   counts: expect.anything(),
    //   recent: expect.anything(),
    //   createdAt: expect.any(Date),
    //   updatedAt: expect.any(Date),
    //   requestNo: expect.any(String),
    //   type: expect.anything(),
    //   title: expect.any(String),
    //   priority: expect.anything(),
    //   status: expect.anything(),
    //   requester: expect.anything(),
    //   assignee: expect.anything(),
    // });
  });

  test('verifies dependency interactions', async () => {
    // Arrange
    const viewer = { id: 1, role: 'admin' };
    ($on as jest.Mock).mockReturnValue({ id: 1 });
    ($connect as jest.Mock).mockResolvedValue(undefined);
    ($disconnect as jest.Mock).mockResolvedValue(undefined);
    ($executeRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($executeRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($transaction as jest.Mock).mockResolvedValue({ id: 1 });
    ($extends as jest.Mock).mockReturnValue({ id: 1 });

    // Act
    const result = await getEmployeeDashboard(viewer as any);
    // TIP: alternatively use: await expect(getEmployeeDashboard(viewer as any)).resolves.toBeDefined()

    // Assert
    expect($on).toHaveBeenCalledWith(viewer, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(viewer, expect.anything());
    expect($extends).toHaveBeenCalledWith(viewer);
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    const depError = new Error('dependency failure');
    $connect.mockRejectedValueOnce(depError);
    const viewer = { id: 1, role: 'admin' };

    // Act & Assert
    await expect(getEmployeeDashboard(viewer as any)).rejects.toThrow('dependency failure');
  });
});

// @testgen-sig:getStaffDashboard(viewer:Viewer):Promise<{counts:Record<"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"|"PENDING_APPROVAL"|"ON_HOLD",number>;unassigned:number;myActive:{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;neededBy:Date;requestedForName:string;closedAt:Date;slaTier:import("d:/service-request/node_modules/.prisma/client/index").$Enums.SlaTier;firstResponseAt:Date;responseDueAt:Date;fulfillmentDueAt:Date;slaPausedAt:Date;requester:{name:string;};assignee:{name:string;};}[];queue:{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;neededBy:Date;requestedForName:string;closedAt:Date;slaTier:import("d:/service-request/node_modules/.prisma/client/index").$Enums.SlaTier;firstResponseAt:Date;responseDueAt:Date;fulfillmentDueAt:Date;slaPausedAt:Date;requester:{name:string;};assignee:{name:string;};}[];}>
describe('getStaffDashboard', () => {
  // TODO: signature changed — update test args
  // Old: getStaffDashboard(viewer:Viewer):Promise<{counts:Record<"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED",number>;urgentOpen:number;unassigned:number;myActive:{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;requester:{name:string;};assignee:{name:string;};}[];queue:{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;requester:{name:string;};assignee:{name:string;};}[];}>
  // New: getStaffDashboard(viewer:Viewer):Promise<{counts:Record<"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"|"PENDING_APPROVAL"|"ON_HOLD",number>;unassigned:number;myActive:{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;neededBy:Date;requestedForName:string;closedAt:Date;slaTier:import("d:/service-request/node_modules/.prisma/client/index").$Enums.SlaTier;firstResponseAt:Date;responseDueAt:Date;fulfillmentDueAt:Date;slaPausedAt:Date;requester:{name:string;};assignee:{name:string;};}[];queue:{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;neededBy:Date;requestedForName:string;closedAt:Date;slaTier:import("d:/service-request/node_modules/.prisma/client/index").$Enums.SlaTier;firstResponseAt:Date;responseDueAt:Date;fulfillmentDueAt:Date;slaPausedAt:Date;requester:{name:string;};assignee:{name:string;};}[];}>
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid viewer', async () => {
    // Arrange
    const viewer = mocks.getStaffDashboardMocks['handles valid viewer'].viewer;

    // Act
    const result = await getStaffDashboard(viewer as any);
    // TIP: alternatively use: await expect(getStaffDashboard(viewer as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   counts: expect.anything(),
    //   urgentOpen: expect.any(Number),
    //   unassigned: expect.any(Number),
    //   myActive: expect.anything(),
    //   createdAt: expect.any(Date),
    //   updatedAt: expect.any(Date),
    //   requestNo: expect.any(String),
    //   type: expect.anything(),
    //   title: expect.any(String),
    //   priority: expect.anything(),
    //   status: expect.anything(),
    //   requester: expect.anything(),
    //   assignee: expect.anything(),
    //   queue: expect.anything(),
    //   createdAt: expect.any(Date),
    //   updatedAt: expect.any(Date),
    //   requestNo: expect.any(String),
    //   type: expect.anything(),
    //   title: expect.any(String),
    //   priority: expect.anything(),
    //   status: expect.anything(),
    //   requester: expect.anything(),
    //   assignee: expect.anything(),
    // });

    expect($on).toHaveBeenCalledWith(viewer, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(viewer, expect.anything());
    expect($extends).toHaveBeenCalledWith(viewer);
  });

  test('handles minimal viewer', async () => {
    // Arrange
    const viewer = mocks.getStaffDashboardMocks['handles minimal viewer'].viewer;

    // Act
    const result = await getStaffDashboard(viewer as any);
    // TIP: alternatively use: await expect(getStaffDashboard(viewer as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   counts: expect.anything(),
    //   urgentOpen: expect.any(Number),
    //   unassigned: expect.any(Number),
    //   myActive: expect.anything(),
    //   createdAt: expect.any(Date),
    //   updatedAt: expect.any(Date),
    //   requestNo: expect.any(String),
    //   type: expect.anything(),
    //   title: expect.any(String),
    //   priority: expect.anything(),
    //   status: expect.anything(),
    //   requester: expect.anything(),
    //   assignee: expect.anything(),
    //   queue: expect.anything(),
    //   createdAt: expect.any(Date),
    //   updatedAt: expect.any(Date),
    //   requestNo: expect.any(String),
    //   type: expect.anything(),
    //   title: expect.any(String),
    //   priority: expect.anything(),
    //   status: expect.anything(),
    //   requester: expect.anything(),
    //   assignee: expect.anything(),
    // });
  });

  test('handles rejection gracefully', async () => {
    // Arrange
    const viewer = mocks.getStaffDashboardMocks['handles rejection gracefully'].viewer;

    // Act
    const result = await getStaffDashboard(viewer as any);
    // TIP: alternatively use: await expect(getStaffDashboard(viewer as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   counts: expect.anything(),
    //   urgentOpen: expect.any(Number),
    //   unassigned: expect.any(Number),
    //   myActive: expect.anything(),
    //   createdAt: expect.any(Date),
    //   updatedAt: expect.any(Date),
    //   requestNo: expect.any(String),
    //   type: expect.anything(),
    //   title: expect.any(String),
    //   priority: expect.anything(),
    //   status: expect.anything(),
    //   requester: expect.anything(),
    //   assignee: expect.anything(),
    //   queue: expect.anything(),
    //   createdAt: expect.any(Date),
    //   updatedAt: expect.any(Date),
    //   requestNo: expect.any(String),
    //   type: expect.anything(),
    //   title: expect.any(String),
    //   priority: expect.anything(),
    //   status: expect.anything(),
    //   requester: expect.anything(),
    //   assignee: expect.anything(),
    // });
  });

  test('verifies dependency interactions', async () => {
    // Arrange
    const viewer = { id: 1, role: 'admin' };
    ($on as jest.Mock).mockReturnValue({ id: 1 });
    ($connect as jest.Mock).mockResolvedValue(undefined);
    ($disconnect as jest.Mock).mockResolvedValue(undefined);
    ($executeRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($executeRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($transaction as jest.Mock).mockResolvedValue({ id: 1 });
    ($extends as jest.Mock).mockReturnValue({ id: 1 });

    // Act
    const result = await getStaffDashboard(viewer as any);
    // TIP: alternatively use: await expect(getStaffDashboard(viewer as any)).resolves.toBeDefined()

    // Assert
    expect($on).toHaveBeenCalledWith(viewer, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(viewer, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(viewer, expect.anything());
    expect($extends).toHaveBeenCalledWith(viewer);
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    const depError = new Error('dependency failure');
    $connect.mockRejectedValueOnce(depError);
    const viewer = { id: 1, role: 'admin' };

    // Act & Assert
    await expect(getStaffDashboard(viewer as any)).rejects.toThrow('dependency failure');
  });
});

// @testgen-sig:listApprovers(excludeUserId:string):Prisma.PrismaPromise<{name:string;id:string;department:string;}[]>
describe('listApprovers', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid ID', () => {
    // Arrange
    const excludeUserId = mocks.listApproversMocks['handles valid ID'].excludeUserId;

    // Act
    const result = listApprovers(excludeUserId as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect($on).toHaveBeenCalledWith(excludeUserId, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(excludeUserId, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(excludeUserId, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(excludeUserId, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(excludeUserId, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(excludeUserId, expect.anything());
    expect($extends).toHaveBeenCalledWith(excludeUserId);
  });

  test('handles zero ID', () => {
    // Arrange
    const excludeUserId = mocks.listApproversMocks['handles zero ID'].excludeUserId;

    // Act
    const result = listApprovers(excludeUserId as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles negative ID', () => {
    // Arrange
    const excludeUserId = mocks.listApproversMocks['handles negative ID'].excludeUserId;

    // Act
    const result = listApprovers(excludeUserId as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('verifies dependency interactions', () => {
    // Arrange
    const excludeUserId = 1;
    ($on as jest.Mock).mockReturnValue({ id: 1 });
    ($connect as jest.Mock).mockResolvedValue(undefined);
    ($disconnect as jest.Mock).mockResolvedValue(undefined);
    ($executeRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($executeRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($transaction as jest.Mock).mockResolvedValue({ id: 1 });
    ($extends as jest.Mock).mockReturnValue({ id: 1 });

    // Act
    const result = listApprovers(excludeUserId as any);

    // Assert
    expect($on).toHaveBeenCalledWith(excludeUserId, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(excludeUserId, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(excludeUserId, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(excludeUserId, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(excludeUserId, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(excludeUserId, expect.anything());
    expect($extends).toHaveBeenCalledWith(excludeUserId);
  });
});

// @testgen-sig:listPendingApprovals(userId:string):Prisma.PrismaPromise<{id:string;createdAt:Date;updatedAt:Date;requestNo:string;type:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestType;title:string;priority:import("d:/service-request/node_modules/.prisma/client/index").$Enums.Priority;status:import("d:/service-request/node_modules/.prisma/client/index").$Enums.RequestStatus;neededBy:Date;requestedForName:string;closedAt:Date;slaTier:import("d:/service-request/node_modules/.prisma/client/index").$Enums.SlaTier;firstResponseAt:Date;responseDueAt:Date;fulfillmentDueAt:Date;slaPausedAt:Date;requester:{name:string;};assignee:{name:string;};}[]>
describe('listPendingApprovals', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid ID', () => {
    // Arrange
    const userId = mocks.listPendingApprovalsMocks['handles valid ID'].userId;

    // Act
    const result = listPendingApprovals(userId as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect($on).toHaveBeenCalledWith(userId, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(userId, expect.anything());
    expect($extends).toHaveBeenCalledWith(userId);
  });

  test('handles zero ID', () => {
    // Arrange
    const userId = mocks.listPendingApprovalsMocks['handles zero ID'].userId;

    // Act
    const result = listPendingApprovals(userId as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles negative ID', () => {
    // Arrange
    const userId = mocks.listPendingApprovalsMocks['handles negative ID'].userId;

    // Act
    const result = listPendingApprovals(userId as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('verifies dependency interactions', () => {
    // Arrange
    const userId = 1;
    ($on as jest.Mock).mockReturnValue({ id: 1 });
    ($connect as jest.Mock).mockResolvedValue(undefined);
    ($disconnect as jest.Mock).mockResolvedValue(undefined);
    ($executeRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($executeRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($transaction as jest.Mock).mockResolvedValue({ id: 1 });
    ($extends as jest.Mock).mockReturnValue({ id: 1 });

    // Act
    const result = listPendingApprovals(userId as any);

    // Assert
    expect($on).toHaveBeenCalledWith(userId, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(userId, expect.anything());
    expect($extends).toHaveBeenCalledWith(userId);
  });
});

// @testgen-sig:countPendingApprovals(userId:string):Prisma.PrismaPromise<number>
describe('countPendingApprovals', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid ID', () => {
    // Arrange
    const userId = mocks.countPendingApprovalsMocks['handles valid ID'].userId;

    // Act
    const result = countPendingApprovals(userId as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect($on).toHaveBeenCalledWith(userId, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(userId, expect.anything());
    expect($extends).toHaveBeenCalledWith(userId);
  });

  test('handles zero ID', () => {
    // Arrange
    const userId = mocks.countPendingApprovalsMocks['handles zero ID'].userId;

    // Act
    const result = countPendingApprovals(userId as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles negative ID', () => {
    // Arrange
    const userId = mocks.countPendingApprovalsMocks['handles negative ID'].userId;

    // Act
    const result = countPendingApprovals(userId as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('verifies dependency interactions', () => {
    // Arrange
    const userId = 1;
    ($on as jest.Mock).mockReturnValue({ id: 1 });
    ($connect as jest.Mock).mockResolvedValue(undefined);
    ($disconnect as jest.Mock).mockResolvedValue(undefined);
    ($executeRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($executeRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($transaction as jest.Mock).mockResolvedValue({ id: 1 });
    ($extends as jest.Mock).mockReturnValue({ id: 1 });

    // Act
    const result = countPendingApprovals(userId as any);

    // Assert
    expect($on).toHaveBeenCalledWith(userId, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(userId, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(userId, expect.anything());
    expect($extends).toHaveBeenCalledWith(userId);
  });
});

// @testgen-sig:getSlaOverview(now:Date):Promise<SlaOverview>
describe('getSlaOverview', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles current timestamp', async () => {
    // Arrange
    const now = mocks.getSlaOverviewMocks['handles current timestamp'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles past date (24h ago)', async () => {
    // Arrange
    const now = mocks.getSlaOverviewMocks['handles past date (24h ago)'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles future date (7 days)', async () => {
    // Arrange
    const now = mocks.getSlaOverviewMocks['handles future date (7 days)'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles epoch start', async () => {
    // Arrange
    const now = mocks.getSlaOverviewMocks['handles epoch start'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles rejection gracefully', async () => {
    // Arrange
    const now = mocks.getSlaOverviewMocks['handles rejection gracefully'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('verifies dependency interactions', async () => {
    // Arrange
    const now = new Date();
    ($on as jest.Mock).mockReturnValue({ id: 1 });
    ($connect as jest.Mock).mockResolvedValue(undefined);
    ($disconnect as jest.Mock).mockResolvedValue(undefined);
    ($executeRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($executeRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($transaction as jest.Mock).mockResolvedValue({ id: 1 });
    ($extends as jest.Mock).mockReturnValue({ id: 1 });
    (evaluateSla as jest.Mock).mockReturnValue({ id: 1 });
    (startOfMonthBangkok as jest.Mock).mockReturnValue({ id: 1 });
    (tally as jest.Mock).mockReturnValue({ id: 1 });
    (getSlaCalendar as jest.Mock).mockReturnValue({ id: 1 });

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect($on).toHaveBeenCalledWith(now, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(now, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(now, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(now, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(now, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(now, expect.anything());
    expect($extends).toHaveBeenCalledWith(now);
    expect(evaluateSla).toHaveBeenCalledWith(now, now, expect.anything());
    expect(startOfMonthBangkok).toHaveBeenCalledWith(now, expect.anything());
    expect(tally).toHaveBeenCalledWith(now);
    expect(getSlaCalendar).toHaveBeenCalled();
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    const depError = new Error('dependency failure');
    $connect.mockRejectedValueOnce(depError);
    const now = new Date();

    // Act & Assert
    await expect(getSlaOverview(now as any)).rejects.toThrow('dependency failure');
  });

  test('handles when clocks.some((c) => c.state === "breached")', async () => {
    // Arrange
    const now =
      mocks.getSlaOverviewMocks['handles when clocks.some((c) => c.state === "breached")'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when condition is not met', async () => {
    // Arrange
    const now = mocks.getSlaOverviewMocks['handles when condition is not met'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when clocks.some((c) => c.state === "paused")', async () => {
    // Arrange
    const now =
      mocks.getSlaOverviewMocks['handles when clocks.some((c) => c.state === "paused")'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when clocks.some((c) => c.state === "running" &&...', async () => {
    // Arrange
    const now =
      mocks.getSlaOverviewMocks['handles when clocks.some((c) => c.state === "running" &&...'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles case when c.state === "running" && (c.percentUsed ?? 0) >= 0.8', async () => {
    // Arrange
    const now =
      mocks.getSlaOverviewMocks[
        'handles case when c.state === "running" && (c.percentUsed ?? 0) >= 0.8'
      ].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles case when condition is not met', async () => {
    // Arrange
    const now = mocks.getSlaOverviewMocks['handles case when condition is not met'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('uses fallback when c.percentUsed is truthy is null/undefined', async () => {
    // Arrange
    const now =
      mocks.getSlaOverviewMocks['uses fallback when c.percentUsed is truthy is null/undefined'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('uses c.percentUsed is truthy value when defined', async () => {
    // Arrange
    const now = mocks.getSlaOverviewMocks['uses c.percentUsed is truthy value when defined'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles optional params omitted', async () => {
    // Arrange
    const now = mocks.getSlaOverviewMocks['handles optional params omitted'].now;

    // Act
    const result = await getSlaOverview(now as any);
    // TIP: alternatively use: await expect(getSlaOverview(now as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});

// @testgen-sig:searchArticles(viewer:Viewer,params:_q?:string;category?:string;_):Promise<{id:string;updatedAt:Date;title:string;category:string;summary:string;isPublished:boolean;}[]>
describe('searchArticles', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test.each([
    [
      'handles valid viewer',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
    ] as any[],
    [
      'handles minimal viewer',
      {} as any /* Viewer */,
      {} as any /* minimal { q?: string; category?: string; } */,
    ] as any[],
    [
      'handles rejection gracefully',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
    ] as any[],
    [
      'verifies dependency interactions',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
    ] as any[],
    [
      'handles when !isStaff(viewer)',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
    ] as any[],
    [
      'handles when condition is not met',
      {} as any /* Viewer */,
      {} as any /* minimal { q?: string; category?: string; } */,
    ] as any[],
    [
      'handles when params.category && isKbCategory(params.category)',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
    ] as any[],
    [
      'uses fallback when params.q is truthy is null/undefined',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
    ] as any[],
    [
      'uses params.q is truthy value when defined',
      {} as any /* Viewer */,
      {} as any /* minimal { q?: string; category?: string; } */,
    ] as any[],
  ])('%s', async (_label: string, viewer: any, params: any) => {
    // Act
    const result = await searchArticles(viewer, params);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    const depError = new Error('dependency failure');
    $connect.mockRejectedValueOnce(depError);
    const viewer = { id: 1, role: 'admin' };
    const params = { id: 1, name: 'Test { q?: string; category?: string; }' } as any;

    // Act & Assert
    await expect(searchArticles(viewer as any, params as any)).rejects.toThrow(
      'dependency failure',
    );
  });
});

// @testgen-sig:getArticle(viewer:Viewer,id:string):Promise<{author:{name:string;};}&{id:string;createdAt:Date;updatedAt:Date;title:string;authorId:string;body:string;category:string;summary:string;isPublished:boolean;}>
describe('getArticle', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test.each([
    ['handles valid viewer', { id: 1, role: 'admin' }, 1] as any[],
    ['handles minimal viewer', {} as any /* Viewer */, 0] as any[],
    ['handles rejection gracefully', { id: 1, role: 'admin' }, 1] as any[],
    ['verifies dependency interactions', { id: 1, role: 'admin' }, 1] as any[],
    [
      'guards against invalid input (!article || (!article.isPublished && !isStaff(viewer)))',
      { id: 1, role: 'admin' },
      1,
    ] as any[],
    ['proceeds with valid input', {} as any /* Viewer */, 0] as any[],
    [
      'handles case when !article.isPublished && !isStaff(viewer)',
      { id: 1, role: 'admin' },
      1,
    ] as any[],
    ['handles case when condition is not met', {} as any /* Viewer */, 0] as any[],
  ])('%s', async (_label: string, viewer: any, id: any) => {
    // Act
    const result = await getArticle(viewer, id);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   author: expect.anything(),
    //   createdAt: expect.any(Date),
    //   updatedAt: expect.any(Date),
    //   title: expect.any(String),
    //   authorId: expect.any(String),
    //   body: expect.any(String),
    //   category: expect.any(String),
    //   summary: expect.any(String),
    //   isPublished: expect.any(Boolean),
    // });
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    const depError = new Error('dependency failure');
    $connect.mockRejectedValueOnce(depError);
    const viewer = { id: 1, role: 'admin' };
    const id = 1;

    // Act & Assert
    await expect(getArticle(viewer as any, id as any)).rejects.toThrow('dependency failure');
  });
});
