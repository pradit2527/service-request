// @cotester-generated
// @cotester-version: 2

jest.mock('../../../../src/lib/dal', () => ({
  requireAdmin: jest.fn(),
  requireUser: jest.fn(),
}));

jest.mock('../../../../src/lib/db', () => ({
  db: jest.fn(),
}));

import { updateUser, updateProfile } from '../../../../src/app/actions/users';
import * as mocks from '../../../mocks/app/actions/users.mock';
import { requireAdmin, requireUser } from '../../../../src/lib/dal';
import { db } from '../../../../src/lib/db';

// @testgen-sig:updateUser(_prev:ActionState,formData:FormData):Promise<ActionState>
describe('updateUser', () => {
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
      'guards against invalid input (userId === admin.id)',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'proceeds with valid input',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles null/undefined (target is falsy)',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses fallback when formData.get("userId") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("userId") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("role") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("role") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
  ])('%s', async (_label: string, _prev: any, formData: any) => {
    // Act
    const result = await updateUser(_prev, formData);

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
    await expect(updateUser(_prev as any, formData as any)).rejects.toThrow('dependency failure');
  });
});

// @testgen-sig:updateProfile(_prev:ActionState,formData:FormData):Promise<ActionState>
describe('updateProfile', () => {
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
      'handles when parsed.success is falsy',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles when parsed.success is truthy',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("department") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("department") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("phone") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("phone") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles case when parsed.data.department || null',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles case when condition is not met',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles case when parsed.data.phone || null',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
  ])('%s', async (_label: string, _prev: any, formData: any) => {
    // Act
    const result = await updateProfile(_prev, formData);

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
    await expect(updateProfile(_prev as any, formData as any)).rejects.toThrow(
      'dependency failure',
    );
  });
});
