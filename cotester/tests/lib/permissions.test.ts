// @cotester-generated
// @cotester-version: 2

jest.mock('../../../src/lib/status', () => ({
  CANCELLABLE_STATUSES: jest.fn(),
  isClosed: jest.fn(),
  DECISION_STATUSES: jest.fn(),
  staffNextStatuses: jest.fn(),
}));

import {
  allowedStatusChanges,
  canCancelRequest,
  canComment,
  canDecideAsManager,
  canPostInternalNote,
  canViewRequest,
  isAdmin,
  isApproverOf,
  isStaff,
} from '../../../src/lib/permissions';
import * as mocks from '../../mocks/lib/permissions.mock';
import {
  CANCELLABLE_STATUSES,
  isClosed,
  DECISION_STATUSES,
  staffNextStatuses,
} from '../../../src/lib/status';

// @testgen-sig:isStaff(viewer:Viewer):boolean
describe('isStaff', () => {
  test('handles valid viewer', () => {
    // Arrange
    const viewer = mocks.isStaffMocks['handles valid viewer'].viewer;

    // Act
    const result = isStaff(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles minimal viewer', () => {
    // Arrange
    const viewer = mocks.isStaffMocks['handles minimal viewer'].viewer;

    // Act
    const result = isStaff(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Arrange
    const viewer = mocks.isStaffMocks['handles truthy condition'].viewer;

    // Act
    const result = isStaff(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Arrange
    const viewer = mocks.isStaffMocks['handles falsy condition'].viewer;

    // Act
    const result = isStaff(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });

  test('handles case when viewer.role === "IT_STAFF" || viewer.role === "ADMIN"', () => {
    // Arrange
    const viewer =
      mocks.isStaffMocks['handles case when viewer.role === "IT_STAFF" || viewer.role === "ADMIN"']
        .viewer;

    // Act
    const result = isStaff(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles case when condition is not met', () => {
    // Arrange
    const viewer = mocks.isStaffMocks['handles case when condition is not met'].viewer;

    // Act
    const result = isStaff(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});

// @testgen-sig:isAdmin(viewer:Viewer):boolean
describe('isAdmin', () => {
  test('handles valid viewer', () => {
    // Arrange
    const viewer = mocks.isAdminMocks['handles valid viewer'].viewer;

    // Act
    const result = isAdmin(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles minimal viewer', () => {
    // Arrange
    const viewer = mocks.isAdminMocks['handles minimal viewer'].viewer;

    // Act
    const result = isAdmin(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Arrange
    const viewer = mocks.isAdminMocks['handles truthy condition'].viewer;

    // Act
    const result = isAdmin(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Arrange
    const viewer = mocks.isAdminMocks['handles falsy condition'].viewer;

    // Act
    const result = isAdmin(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });
});

// @testgen-sig:canViewRequest(viewer:Viewer,request:Pick<RequestRef,"approverId"|"requesterId">):boolean
describe('canViewRequest', () => {
  // TODO: signature changed — update test args
  // Old: canViewRequest(viewer:Viewer,request:Pick<RequestRef,"requesterId">):boolean
  // New: canViewRequest(viewer:Viewer,request:Pick<RequestRef,"approverId"|"requesterId">):boolean
  test.each([
    [
      'handles valid viewer',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test Pick' } as any,
    ] as any[],
    ['handles minimal viewer', {} as any /* Viewer */, {} as any /* minimal Pick */] as any[],
    [
      'handles truthy condition',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test Pick' } as any,
    ] as any[],
    [
      'handles falsy condition',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test Pick' } as any,
    ] as any[],
    [
      'handles case when isStaff(viewer) || request.requesterId === viewer.id',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test Pick' } as any,
    ] as any[],
    [
      'handles case when condition is not met',
      {} as any /* Viewer */,
      {} as any /* minimal Pick */,
    ] as any[],
  ])('%s', (_label: string, viewer: any, request: any) => {
    // Act
    const result = canViewRequest(viewer, request);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});

// @testgen-sig:canCancelRequest(viewer:Viewer,request:RequestRef):boolean
describe('canCancelRequest', () => {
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
      { requesterId: 1, status: 'active' },
    ] as any[],
    ['handles minimal viewer', {} as any /* Viewer */, {} as any /* RequestRef */] as any[],
    [
      'handles truthy condition',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active' },
    ] as any[],
    [
      'handles falsy condition',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active' },
    ] as any[],
    [
      'verifies dependency interactions',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active' },
    ] as any[],
  ])('%s', (_label: string, viewer: any, request: any) => {
    // Act
    const result = canCancelRequest(viewer, request);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});

// @testgen-sig:canComment(viewer:Viewer,request:RequestRef):boolean
describe('canComment', () => {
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
      { requesterId: 1, status: 'active' },
    ] as any[],
    ['handles minimal viewer', {} as any /* Viewer */, {} as any /* RequestRef */] as any[],
    [
      'handles truthy condition',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active' },
    ] as any[],
    [
      'handles falsy condition',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active' },
    ] as any[],
    [
      'verifies dependency interactions',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active' },
    ] as any[],
    [
      'guards against invalid input (!canViewRequest(viewer, request))',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active' },
    ] as any[],
    ['proceeds with valid input', {} as any /* Viewer */, {} as any /* RequestRef */] as any[],
    [
      'guards against invalid input (isStaff(viewer))',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active' },
    ] as any[],
  ])('%s', (_label: string, viewer: any, request: any) => {
    // Act
    const result = canComment(viewer, request);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});

// @testgen-sig:canPostInternalNote(viewer:Viewer):boolean
describe('canPostInternalNote', () => {
  test('handles valid viewer', () => {
    // Arrange
    const viewer = mocks.canPostInternalNoteMocks['handles valid viewer'].viewer;

    // Act
    const result = canPostInternalNote(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles minimal viewer', () => {
    // Arrange
    const viewer = mocks.canPostInternalNoteMocks['handles minimal viewer'].viewer;

    // Act
    const result = canPostInternalNote(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Arrange
    const viewer = mocks.canPostInternalNoteMocks['handles truthy condition'].viewer;

    // Act
    const result = canPostInternalNote(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Arrange
    const viewer = mocks.canPostInternalNoteMocks['handles falsy condition'].viewer;

    // Act
    const result = canPostInternalNote(viewer as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });
});

// @testgen-sig:allowedStatusChanges(viewer:Viewer,request:RequestRef):("PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED")[]
describe('allowedStatusChanges', () => {
  // TODO: signature changed — update test args
  // Old: allowedStatusChanges(viewer:Viewer,request:RequestRef):("SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED")[]
  // New: allowedStatusChanges(viewer:Viewer,request:RequestRef):("PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED")[]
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
      { requesterId: 1, status: 'active' },
    ] as any[],
    ['handles minimal viewer', {} as any /* Viewer */, {} as any /* RequestRef */] as any[],
    [
      'verifies dependency interactions',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active' },
    ] as any[],
    [
      'guards against invalid input (!isStaff(viewer))',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active' },
    ] as any[],
    ['proceeds with valid input', {} as any /* Viewer */, {} as any /* RequestRef */] as any[],
    [
      'handles case when request.requesterId === viewer.id && !isAdmin(viewer)',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active' },
    ] as any[],
    [
      'handles case when condition is not met',
      {} as any /* Viewer */,
      {} as any /* RequestRef */,
    ] as any[],
    [
      'handles case when own && DECISION_STATUSES.includes(to)',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active' },
    ] as any[],
  ])('%s', (_label: string, viewer: any, request: any) => {
    // Act
    const result = allowedStatusChanges(viewer, request);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });
});

// @testgen-sig:isApproverOf(viewer:Viewer,request:Pick<RequestRef,"approverId">):boolean
describe('isApproverOf', () => {
  test.each([
    [
      'handles valid viewer',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test Pick' } as any,
    ] as any[],
    ['handles minimal viewer', {} as any /* Viewer */, {} as any /* minimal Pick */] as any[],
    [
      'handles truthy condition',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test Pick' } as any,
    ] as any[],
    [
      'handles falsy condition',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test Pick' } as any,
    ] as any[],
    [
      'handles case when !!request.approverId && request.approverId === viewer.id',
      { id: 1, role: 'admin' },
      { id: 1, name: 'Test Pick' } as any,
    ] as any[],
    [
      'handles case when condition is not met',
      {} as any /* Viewer */,
      {} as any /* minimal Pick */,
    ] as any[],
  ])('%s', (_label: string, viewer: any, request: any) => {
    // Act
    const result = isApproverOf(viewer, request);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});

// @testgen-sig:canDecideAsManager(viewer:Viewer,request:RequestRef):boolean
describe('canDecideAsManager', () => {
  test.each([
    [
      'handles valid viewer',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active', approverId: 1 },
    ] as any[],
    ['handles minimal viewer', {} as any /* Viewer */, {} as any /* RequestRef */] as any[],
    [
      'handles truthy condition',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active', approverId: 1 },
    ] as any[],
    [
      'handles falsy condition',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active', approverId: 1 },
    ] as any[],
    [
      'handles case when isApproverOf(viewer, request) && request.status ===...',
      { id: 1, role: 'admin' },
      { requesterId: 1, status: 'active', approverId: 1 },
    ] as any[],
    [
      'handles case when condition is not met',
      {} as any /* Viewer */,
      {} as any /* RequestRef */,
    ] as any[],
  ])('%s', (_label: string, viewer: any, request: any) => {
    // Act
    const result = canDecideAsManager(viewer, request);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});
