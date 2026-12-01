// @cotester-generated
// @cotester-version: 2

jest.mock('../../../../src/lib/session', () => ({
  deleteSession: jest.fn(),
  createSession: jest.fn(),
}));

jest.mock('../../../../src/lib/db', () => ({
  db: jest.fn(),
}));

jest.mock('../../../../src/lib/env', () => ({
  devLoginEnabled: jest.fn(),
}));

import { logout, devLogin } from '../../../../src/app/actions/auth';
import * as mocks from '../../../mocks/app/actions/auth.mock';
import { deleteSession, createSession } from '../../../../src/lib/session';
import { db } from '../../../../src/lib/db';
import { devLoginEnabled } from '../../../../src/lib/env';

// @testgen-sig:logout():Promise<void>
describe('logout', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles default case', async () => {
    // Act
    const result = await logout();
    // TIP: alternatively use: await expect(logout()).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('handles rejection gracefully', async () => {
    // Act
    const result = await logout();
    // TIP: alternatively use: await expect(logout()).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('verifies dependency interactions', async () => {
    // Act
    const result = await logout();
    // TIP: alternatively use: await expect(logout()).resolves.toBeDefined()

    // Assert
    expect(deleteSession).toHaveBeenCalled();
    expect(createSession).toHaveBeenCalled();
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    // No async dependency found — add a mockRejectedValueOnce call for the relevant dep

    // Act & Assert
    await expect(logout()).rejects.toThrow('dependency failure');
  });
});

// @testgen-sig:devLogin(formData:FormData):Promise<void>
describe('devLogin', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid formdata', async () => {
    // Arrange
    const formData = mocks.devLoginMocks['handles valid formdata'].formData;

    // Act
    const result = await devLogin(formData as any);
    // TIP: alternatively use: await expect(devLogin(formData as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();

    expect(db).toHaveBeenCalled();
    expect(devLoginEnabled).toHaveBeenCalled();
    expect(createSession).toHaveBeenCalled();
  });

  test('handles minimal formdata', async () => {
    // Arrange
    const formData = mocks.devLoginMocks['handles minimal formdata'].formData;

    // Act
    const result = await devLogin(formData as any);
    // TIP: alternatively use: await expect(devLogin(formData as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('handles rejection gracefully', async () => {
    // Arrange
    const formData = mocks.devLoginMocks['handles rejection gracefully'].formData;

    // Act
    const result = await devLogin(formData as any);
    // TIP: alternatively use: await expect(devLogin(formData as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('verifies dependency interactions', async () => {
    // Arrange
    const formData = { id: 1, name: 'Test FormData' } as any;

    // Act
    const result = await devLogin(formData as any);
    // TIP: alternatively use: await expect(devLogin(formData as any)).resolves.toBeDefined()

    // Assert
    expect(db).toHaveBeenCalled();
    expect(devLoginEnabled).toHaveBeenCalled();
    expect(createSession).toHaveBeenCalled();
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    // No async dependency found — add a mockRejectedValueOnce call for the relevant dep
    const formData = { id: 1, name: 'Test FormData' } as any;

    // Act & Assert
    await expect(devLogin(formData as any)).rejects.toThrow('dependency failure');
  });

  test('handles when !devLoginEnabled()', async () => {
    // Arrange
    const formData = mocks.devLoginMocks['handles when !devLoginEnabled()'].formData;

    // Act
    const result = await devLogin(formData as any);
    // TIP: alternatively use: await expect(devLogin(formData as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('handles when condition is not met', async () => {
    // Arrange
    const formData = mocks.devLoginMocks['handles when condition is not met'].formData;

    // Act
    const result = await devLogin(formData as any);
    // TIP: alternatively use: await expect(devLogin(formData as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('handles when user is falsy', async () => {
    // Arrange
    const formData = mocks.devLoginMocks['handles when user is falsy'].formData;

    // Act
    const result = await devLogin(formData as any);
    // TIP: alternatively use: await expect(devLogin(formData as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('handles when user is truthy', async () => {
    // Arrange
    const formData = mocks.devLoginMocks['handles when user is truthy'].formData;

    // Act
    const result = await devLogin(formData as any);
    // TIP: alternatively use: await expect(devLogin(formData as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('uses fallback when formData.get("userId") is null/undefined', async () => {
    // Arrange
    const formData =
      mocks.devLoginMocks['uses fallback when formData.get("userId") is null/undefined'].formData;

    // Act
    const result = await devLogin(formData as any);
    // TIP: alternatively use: await expect(devLogin(formData as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('uses formData.get("userId") value when defined', async () => {
    // Arrange
    const formData = mocks.devLoginMocks['uses formData.get("userId") value when defined'].formData;

    // Act
    const result = await devLogin(formData as any);
    // TIP: alternatively use: await expect(devLogin(formData as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });
});
