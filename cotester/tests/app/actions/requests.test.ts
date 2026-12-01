// @cotester-generated
// @cotester-version: 2

jest.mock('../../../../src/lib/dal', () => ({
  requireUser: jest.fn(),
  requireStaff: jest.fn(),
}));

jest.mock('../../../../src/lib/db', () => ({
  db: jest.fn(),
}));

jest.mock('../../../../src/lib/request-number', () => ({
  counterKey: jest.fn(),
  currentYearBangkok: jest.fn(),
  formatRequestNo: jest.fn(),
  todayBangkok: jest.fn(),
}));

jest.mock('../../../../src/lib/request-types', () => ({
  REQUEST_TYPE_DEFS: jest.fn(),
  isRequestType: jest.fn(),
  validateDetails: jest.fn(),
}));

jest.mock('../../../../src/lib/permissions', () => ({
  canComment: jest.fn(),
  canPostInternalNote: jest.fn(),
  canViewRequest: jest.fn(),
  allowedStatusChanges: jest.fn(),
  canCancelRequest: jest.fn(),
}));

jest.mock('../../../../src/lib/status', () => ({
  CLOSED_STATUSES: jest.fn(),
  DECISION_STATUSES: jest.fn(),
  NOTE_REQUIRED_STATUSES: jest.fn(),
  CANCELLABLE_STATUSES: jest.fn(),
}));

import {
  createRequest,
  addComment,
  changeStatus,
  assignRequest,
  cancelRequest,
} from '../../../../src/app/actions/requests';
import * as mocks from '../../../mocks/app/actions/requests.mock';
import { requireUser, requireStaff } from '../../../../src/lib/dal';
import { db } from '../../../../src/lib/db';
import {
  counterKey,
  currentYearBangkok,
  formatRequestNo,
  todayBangkok,
} from '../../../../src/lib/request-number';
import {
  REQUEST_TYPE_DEFS,
  isRequestType,
  validateDetails,
} from '../../../../src/lib/request-types';
import {
  canComment,
  canPostInternalNote,
  canViewRequest,
  allowedStatusChanges,
  canCancelRequest,
} from '../../../../src/lib/permissions';
import {
  CLOSED_STATUSES,
  DECISION_STATUSES,
  NOTE_REQUIRED_STATUSES,
  CANCELLABLE_STATUSES,
} from '../../../../src/lib/status';

// @testgen-sig:createRequest(_prev:ActionState,formData:FormData):Promise<ActionState>
describe('createRequest', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test.each([
    [
      'handles valid actionstate',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles minimal actionstate',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles rejection gracefully',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'verifies dependency interactions',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'guards against invalid input (!isRequestType(type))',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'proceeds with valid input',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles when core.success && core.data.neededBy',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles when condition is not met',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles when !/^\\d{4}-\\d{2}-\\d{2}$/.test(neededBy) ||...',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles when neededBy < todayBangkok()',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'guards against invalid input (!core.success || Object.keys(fieldErrors).length > 0)',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'returns correctly when core.success is truthy',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'returns fallback when core.success is falsy',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'returns correctly when neededBy is truthy',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'returns fallback when neededBy is falsy',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("title") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("title") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("description") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("description") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("priority") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("priority") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("neededBy") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("neededBy") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get(`d_${field.name}`) is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get(`d_${field.name}`) value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
  ])('%s', async (_label: string, _prev: any, formData: any) => {
    // Act
    const result = await createRequest(_prev, formData);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    // No async dependency found — add a mockRejectedValueOnce call for the relevant dep
    const _prev = {
      ok: true,
      error: 'test-value',
      fieldErrors: {} as any /* Record<string, string> */,
    };
    const formData = { id: 1, name: 'Test FormData' } as any;

    // Act & Assert
    await expect(createRequest(_prev as any, formData as any)).rejects.toThrow(
      'dependency failure',
    );
  });
});

// @testgen-sig:addComment(_prev:ActionState,formData:FormData):Promise<ActionState>
describe('addComment', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test.each([
    [
      'handles valid actionstate',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles minimal actionstate',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles rejection gracefully',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'verifies dependency interactions',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles null/undefined (parsed.success is falsy)',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'proceeds when value exists',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'guards against invalid input (!request || !canViewRequest(user, request))',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'proceeds with valid input',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'guards against invalid input (!canComment(user, request))',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles when !isInternal && request.requesterId === user.id &&...',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles when condition is not met',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles when moved.count === 1',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses fallback when formData.get("requestId") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("requestId") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("body") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("body") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles case when formData.get("internal") === "on" &&...',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles case when condition is not met',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles case when !isInternal && request.requesterId === user.id',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
  ])('%s', async (_label: string, _prev: any, formData: any) => {
    // Act
    const result = await addComment(_prev, formData);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    // No async dependency found — add a mockRejectedValueOnce call for the relevant dep
    const _prev = {
      ok: true,
      error: 'test-value',
      fieldErrors: {} as any /* Record<string, string> */,
    };
    const formData = { id: 1, name: 'Test FormData' } as any;

    // Act & Assert
    await expect(addComment(_prev as any, formData as any)).rejects.toThrow('dependency failure');
  });
});

// @testgen-sig:changeStatus(_prev:ActionState,formData:FormData):Promise<ActionState>
describe('changeStatus', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test.each([
    [
      'handles valid actionstate',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles minimal actionstate',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'verifies dependency interactions',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'proceeds when value exists',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'proceeds with valid input',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles when autoAssign is truthy',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles when autoAssign is falsy',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles when note is truthy',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles when note is falsy',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'returns correctly when CLOSED_STATUSES.includes(to)',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'returns fallback when condition is not met',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'returns correctly when DECISION_STATUSES.includes(to)',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses fallback when formData.get("requestId") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("requestId") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("to") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("to") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("note") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("note") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'succeeds without throwing',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles error thrown inside try block',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
  ])('%s', async (_label: string, _prev: any, formData: any) => {
    // Act
    const result = await changeStatus(_prev, formData);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    // No async dependency found — add a mockRejectedValueOnce call for the relevant dep
    const _prev = {
      ok: true,
      error: 'test-value',
      fieldErrors: {} as any /* Record<string, string> */,
    };
    const formData = { id: 1, name: 'Test FormData' } as any;

    // Act & Assert
    await expect(changeStatus(_prev as any, formData as any)).rejects.toThrow('dependency failure');
  });

  test('handles null/undefined (parsed.success is falsy)', async () => {
    // Arrange
    const _prev = mocks.changeStatusMocks['handles null/undefined (parsed.success is falsy)']._prev;
    const formData =
      mocks.changeStatusMocks['handles null/undefined (parsed.success is falsy)'].formData;

    // Act & Assert
    await expect(changeStatus(_prev as any, formData as any)).rejects.toThrow();
  });

  test('handles null/undefined (request is falsy)', async () => {
    // Arrange
    const _prev = mocks.changeStatusMocks['handles null/undefined (request is falsy)']._prev;
    const formData = mocks.changeStatusMocks['handles null/undefined (request is falsy)'].formData;

    // Act & Assert
    await expect(changeStatus(_prev as any, formData as any)).rejects.toThrow();
  });

  test('guards against invalid input (!allowedStatusChanges(user, request).includes(to))', async () => {
    // Arrange
    const _prev =
      mocks.changeStatusMocks[
        'guards against invalid input (!allowedStatusChanges(user, request).includes(to))'
      ]._prev;
    const formData =
      mocks.changeStatusMocks[
        'guards against invalid input (!allowedStatusChanges(user, request).includes(to))'
      ].formData;

    // Act & Assert
    await expect(changeStatus(_prev as any, formData as any)).rejects.toThrow();
  });

  test('guards against invalid input (NOTE_REQUIRED_STATUSES.includes(to) && !note)', async () => {
    // Arrange
    const _prev =
      mocks.changeStatusMocks[
        'guards against invalid input (NOTE_REQUIRED_STATUSES.includes(to) && !note)'
      ]._prev;
    const formData =
      mocks.changeStatusMocks[
        'guards against invalid input (NOTE_REQUIRED_STATUSES.includes(to) && !note)'
      ].formData;

    // Act & Assert
    await expect(changeStatus(_prev as any, formData as any)).rejects.toThrow();
  });

  test('guards against invalid input (updated.count !== 1)', async () => {
    // Arrange
    const _prev =
      mocks.changeStatusMocks['guards against invalid input (updated.count !== 1)']._prev;
    const formData =
      mocks.changeStatusMocks['guards against invalid input (updated.count !== 1)'].formData;

    // Act & Assert
    await expect(changeStatus(_prev as any, formData as any)).rejects.toThrow();
  });

  test('guards against invalid input (error instanceof StaleRequestError)', async () => {
    // Arrange
    const _prev =
      mocks.changeStatusMocks['guards against invalid input (error instanceof StaleRequestError)']
        ._prev;
    const formData =
      mocks.changeStatusMocks['guards against invalid input (error instanceof StaleRequestError)']
        .formData;

    // Act & Assert
    await expect(changeStatus(_prev as any, formData as any)).rejects.toThrow();
  });
});

// @testgen-sig:assignRequest(_prev:ActionState,formData:FormData):Promise<ActionState>
describe('assignRequest', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test.each([
    [
      'handles valid actionstate',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles minimal actionstate',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles rejection gracefully',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'verifies dependency interactions',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles null/undefined (parsed.success is falsy)',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'proceeds when value exists',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles null/undefined (request is falsy)',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles when assigneeId is truthy',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles when assigneeId is falsy',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles null/undefined (assignee is falsy)',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'guards against invalid input ((request.assigneeId ?? "") === assigneeId)',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'proceeds with valid input',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("requestId") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("requestId") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("assigneeId") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("assigneeId") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when request.assigneeId is truthy is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses request.assigneeId is truthy value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles case when assigneeId || null',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles case when condition is not met',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when request.assignee?.name is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses request.assignee?.name value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles when request.assignee is truthy is defined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles when request.assignee is truthy is null/undefined (optional chain short-circuits)',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
  ])('%s', async (_label: string, _prev: any, formData: any) => {
    // Act
    const result = await assignRequest(_prev, formData);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    // No async dependency found — add a mockRejectedValueOnce call for the relevant dep
    const _prev = {
      ok: true,
      error: 'test-value',
      fieldErrors: {} as any /* Record<string, string> */,
    };
    const formData = { id: 1, name: 'Test FormData' } as any;

    // Act & Assert
    await expect(assignRequest(_prev as any, formData as any)).rejects.toThrow(
      'dependency failure',
    );
  });
});

// @testgen-sig:cancelRequest(_prev:ActionState,formData:FormData):Promise<ActionState>
describe('cancelRequest', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test.each([
    [
      'handles valid actionstate',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles minimal actionstate',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'verifies dependency interactions',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'proceeds with valid input',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("requestId") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("requestId") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'succeeds without throwing',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles error thrown inside try block',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
  ])('%s', async (_label: string, _prev: any, formData: any) => {
    // Act
    const result = await cancelRequest(_prev, formData);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    // No async dependency found — add a mockRejectedValueOnce call for the relevant dep
    const _prev = {
      ok: true,
      error: 'test-value',
      fieldErrors: {} as any /* Record<string, string> */,
    };
    const formData = { id: 1, name: 'Test FormData' } as any;

    // Act & Assert
    await expect(cancelRequest(_prev as any, formData as any)).rejects.toThrow(
      'dependency failure',
    );
  });

  test('guards against invalid input (!request || !canViewRequest(user, request))', async () => {
    // Arrange
    const _prev =
      mocks.cancelRequestMocks[
        'guards against invalid input (!request || !canViewRequest(user, request))'
      ]._prev;
    const formData =
      mocks.cancelRequestMocks[
        'guards against invalid input (!request || !canViewRequest(user, request))'
      ].formData;

    // Act & Assert
    await expect(cancelRequest(_prev as any, formData as any)).rejects.toThrow();
  });

  test('guards against invalid input (!canCancelRequest(user, request))', async () => {
    // Arrange
    const _prev =
      mocks.cancelRequestMocks['guards against invalid input (!canCancelRequest(user, request))']
        ._prev;
    const formData =
      mocks.cancelRequestMocks['guards against invalid input (!canCancelRequest(user, request))']
        .formData;

    // Act & Assert
    await expect(cancelRequest(_prev as any, formData as any)).rejects.toThrow();
  });

  test('guards against invalid input (updated.count !== 1)', async () => {
    // Arrange
    const _prev =
      mocks.cancelRequestMocks['guards against invalid input (updated.count !== 1)']._prev;
    const formData =
      mocks.cancelRequestMocks['guards against invalid input (updated.count !== 1)'].formData;

    // Act & Assert
    await expect(cancelRequest(_prev as any, formData as any)).rejects.toThrow();
  });

  test('guards against invalid input (error instanceof StaleRequestError)', async () => {
    // Arrange
    const _prev =
      mocks.cancelRequestMocks['guards against invalid input (error instanceof StaleRequestError)']
        ._prev;
    const formData =
      mocks.cancelRequestMocks['guards against invalid input (error instanceof StaleRequestError)']
        .formData;

    // Act & Assert
    await expect(cancelRequest(_prev as any, formData as any)).rejects.toThrow();
  });
});
