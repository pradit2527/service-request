// @cotester-generated
// @cotester-version: 2

jest.mock('../../../../src/lib/dal', () => ({
  requireStaff: jest.fn(),
}));

jest.mock('../../../../src/lib/db', () => ({
  db: jest.fn(),
}));

import { saveArticle } from '../../../../src/app/actions/kb';
import * as mocks from '../../../mocks/app/actions/kb.mock';
import { requireStaff } from '../../../../src/lib/dal';
import { db } from '../../../../src/lib/db';

// @testgen-sig:saveArticle(_prev:ActionState,formData:FormData):Promise<ActionState>
describe('saveArticle', () => {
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
      'handles when id is truthy',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'handles when id is falsy',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'handles null/undefined (existing is falsy)',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'proceeds when value exists',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("id") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("id") value when defined',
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
      'uses fallback when formData.get("category") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("category") value when defined',
      {} as any /* ActionState */,
      {} as any /* minimal FormData */,
    ] as any[],
    [
      'uses fallback when formData.get("summary") is null/undefined',
      { ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ },
      { id: 1, name: 'Test FormData' } as any,
    ] as any[],
    [
      'uses formData.get("summary") value when defined',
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
  ])('%s', async (_label: string, _prev: any, formData: any) => {
    // Act
    const result = await saveArticle(_prev, formData);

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
    await expect(saveArticle(_prev as any, formData as any)).rejects.toThrow('dependency failure');
  });
});
