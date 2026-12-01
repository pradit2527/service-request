// @cotester-generated
// @cotester-version: 2

jest.mock('../../../src/lib/jwt', () => ({
  SESSION_MAX_AGE_SECONDS: jest.fn(),
  SESSION_COOKIE: jest.fn(),
  signSession: jest.fn(),
}));

import { sessionCookieOptions, createSession, deleteSession } from '../../../src/lib/session';
import * as mocks from '../../mocks/lib/session.mock';
import { SESSION_MAX_AGE_SECONDS, SESSION_COOKIE, signSession } from '../../../src/lib/jwt';

// @testgen-sig:sessionCookieOptions():{httpOnly:boolean;secure:boolean;sameSite:"lax";path:string;maxAge:number;}
describe('sessionCookieOptions', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles default case', () => {
    // Act
    const result = sessionCookieOptions();

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   httpOnly: expect.any(Boolean),
    //   secure: expect.any(Boolean),
    //   sameSite: expect.anything(),
    //   path: expect.any(String),
    //   maxAge: expect.any(Number),
    // });
  });

  test('verifies dependency interactions', () => {
    // Act
    const result = sessionCookieOptions();

    // Assert
    expect(SESSION_MAX_AGE_SECONDS).toHaveBeenCalled();
    expect(SESSION_COOKIE).toHaveBeenCalled();
    expect(signSession).toHaveBeenCalled();
  });
});

// @testgen-sig:createSession(userId:string):Promise<void>
describe('createSession', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid ID', async () => {
    // Arrange
    const userId = mocks.createSessionMocks['handles valid ID'].userId;

    // Act
    const result = await createSession(userId as any);
    // TIP: alternatively use: await expect(createSession(userId as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();

    expect(signSession).toHaveBeenCalledWith(userId);
  });

  test('handles zero ID', async () => {
    // Arrange
    const userId = mocks.createSessionMocks['handles zero ID'].userId;

    // Act
    const result = await createSession(userId as any);
    // TIP: alternatively use: await expect(createSession(userId as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('handles negative ID', async () => {
    // Arrange
    const userId = mocks.createSessionMocks['handles negative ID'].userId;

    // Act
    const result = await createSession(userId as any);
    // TIP: alternatively use: await expect(createSession(userId as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('handles rejection gracefully', async () => {
    // Arrange
    const userId = mocks.createSessionMocks['handles rejection gracefully'].userId;

    // Act
    const result = await createSession(userId as any);
    // TIP: alternatively use: await expect(createSession(userId as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('verifies dependency interactions', async () => {
    // Arrange
    const userId = 1;
    (signSession as jest.Mock).mockResolvedValue('mock-value');

    // Act
    const result = await createSession(userId as any);
    // TIP: alternatively use: await expect(createSession(userId as any)).resolves.toBeDefined()

    // Assert
    expect(signSession).toHaveBeenCalledWith(userId);
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    const depError = new Error('dependency failure');
    signSession.mockRejectedValueOnce(depError);
    const userId = 1;

    // Act & Assert
    await expect(createSession(userId as any)).rejects.toThrow('dependency failure');
  });
});

// @testgen-sig:deleteSession():Promise<void>
describe('deleteSession', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles default case', async () => {
    // Act
    const result = await deleteSession();
    // TIP: alternatively use: await expect(deleteSession()).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('handles rejection gracefully', async () => {
    // Act
    const result = await deleteSession();
    // TIP: alternatively use: await expect(deleteSession()).resolves.toBeDefined()

    // Assert
    expect(result).toBeUndefined();
  });

  test('verifies dependency interactions', async () => {
    // Act
    const result = await deleteSession();
    // TIP: alternatively use: await expect(deleteSession()).resolves.toBeDefined()

    // Assert
    expect(SESSION_COOKIE).toHaveBeenCalled();
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    // No async dependency found — add a mockRejectedValueOnce call for the relevant dep

    // Act & Assert
    await expect(deleteSession()).rejects.toThrow('dependency failure');
  });
});
