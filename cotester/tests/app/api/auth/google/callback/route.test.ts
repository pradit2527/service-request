// @cotester-generated
// @cotester-version: 2

jest.mock('../../../../../../../src/lib/env', () => ({
  isAllowedEmail: jest.fn(),
  appUrl: jest.fn(),
}));

jest.mock('../../../../../../../src/lib/google', () => ({
  completeSignIn: jest.fn(),
}));

jest.mock('../../../../../../../src/lib/jwt', () => ({
  OAUTH_COOKIE: jest.fn(),
  SESSION_COOKIE: jest.fn(),
  signSession: jest.fn(),
  verifyOAuthState: jest.fn(),
}));

jest.mock('../../../../../../../src/lib/session', () => ({
  sessionCookieOptions: jest.fn(),
}));

jest.mock('../../../../../../../src/lib/users', () => ({
  signInGoogleUser: jest.fn(),
}));

import { GET } from '../../../../../../../src/app/api/auth/google/callback/route';
import * as mocks from '../../../../../../mocks/app/api/auth/google/callback/route.mock';
import { isAllowedEmail, appUrl } from '../../../../../../../src/lib/env';
import { completeSignIn } from '../../../../../../../src/lib/google';
import {
  OAUTH_COOKIE,
  SESSION_COOKIE,
  signSession,
  verifyOAuthState,
} from '../../../../../../../src/lib/jwt';
import { sessionCookieOptions } from '../../../../../../../src/lib/session';
import { signInGoogleUser } from '../../../../../../../src/lib/users';

// Drizzle expression builder stubs — import or mock these in your test setup:
// jest.mock('drizzle-orm', () => ({
//   eq: jest.fn((col, val) => `${col}=${val}`),
//   and: jest.fn((...args) => args.join(' AND ')),
//   or: jest.fn((...args) => args.join(' OR ')),
//   ne: jest.fn(), gt: jest.fn(), gte: jest.fn(), lt: jest.fn(), lte: jest.fn(),
//   like: jest.fn(), ilike: jest.fn(), inArray: jest.fn(), notInArray: jest.fn(),
// }));
function _drizzleChain(terminal: any = []) {
  const chain: any = {};
  [
    'from',
    'where',
    'limit',
    'offset',
    'orderBy',
    'values',
    'set',
    'returning',
    'leftJoin',
    'innerJoin',
    'groupBy',
    'having',
    'onConflictDoNothing',
    'onConflictDoUpdate',
  ].forEach((m) => {
    chain[m] = jest.fn().mockReturnValue(chain);
  });
  chain.then = jest.fn().mockImplementation((cb: any) => Promise.resolve(terminal).then(cb));
  // Make the chain itself thenable so `await db.select().from(t)` works
  chain[Symbol.toPrimitive] = () => terminal;
  return chain;
}
const mockCookies: any = {
  select: jest.fn().mockImplementation(() => _drizzleChain([])),
  insert: jest.fn().mockImplementation(() => _drizzleChain([{ id: 1 }])),
  update: jest.fn().mockImplementation(() => _drizzleChain([{ id: 1 }])),
  delete: jest.fn().mockImplementation(() => _drizzleChain([])),
  query: jest.fn().mockResolvedValue([]),
  execute: jest.fn().mockResolvedValue([]),
  transaction: jest.fn().mockImplementation((cb: any) => cb(mockCookies)),
};

// @testgen-sig:GET(request:NextRequest):Promise<NextResponse<unknown>>
describe('GET', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid nextrequest', async () => {
    // Arrange
    const request = mocks.GETMocks['handles valid nextrequest'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect(isAllowedEmail).toHaveBeenCalled();
    expect(appUrl).toHaveBeenCalled();
    expect(completeSignIn).toHaveBeenCalled();
    expect(signSession).toHaveBeenCalled();
    expect(verifyOAuthState).toHaveBeenCalled();
    expect(sessionCookieOptions).toHaveBeenCalled();
    expect(signInGoogleUser).toHaveBeenCalled();
  });

  test('handles minimal nextrequest', async () => {
    // Arrange
    const request = mocks.GETMocks['handles minimal nextrequest'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles rejection gracefully', async () => {
    // Arrange
    const request = mocks.GETMocks['handles rejection gracefully'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('verifies dependency interactions', async () => {
    // Arrange
    const request = {
      body: {} as any /* object */,
      headers: { 'Content-Type': 'application/json' },
      method: 'GET',
      url: 'https://api.example.com/v1/resource',
    };

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(isAllowedEmail).toHaveBeenCalled();
    expect(appUrl).toHaveBeenCalled();
    expect(completeSignIn).toHaveBeenCalled();
    expect(OAUTH_COOKIE).toHaveBeenCalled();
    expect(SESSION_COOKIE).toHaveBeenCalled();
    expect(signSession).toHaveBeenCalled();
    expect(verifyOAuthState).toHaveBeenCalled();
    expect(sessionCookieOptions).toHaveBeenCalled();
    expect(signInGoogleUser).toHaveBeenCalled();
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    // No async dependency found — add a mockRejectedValueOnce call for the relevant dep
    const request = {
      body: {} as any /* object */,
      headers: { 'Content-Type': 'application/json' },
      method: 'GET',
      url: 'https://api.example.com/v1/resource',
    };

    // Act & Assert
    await expect(GET(request as any)).rejects.toThrow('dependency failure');
  });

  test('guards against invalid input (params.get("error"))', async () => {
    // Arrange
    const request = mocks.GETMocks['guards against invalid input (params.get("error"))'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect(isAllowedEmail).toHaveBeenCalled();
    expect(appUrl).toHaveBeenCalled();
    expect(completeSignIn).toHaveBeenCalled();
    expect(signSession).toHaveBeenCalled();
    expect(verifyOAuthState).toHaveBeenCalled();
    expect(sessionCookieOptions).toHaveBeenCalled();
    expect(signInGoogleUser).toHaveBeenCalled();
  });

  test('proceeds with valid input', async () => {
    // Arrange
    const request = mocks.GETMocks['proceeds with valid input'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect(isAllowedEmail).toHaveBeenCalled();
    expect(appUrl).toHaveBeenCalled();
    expect(completeSignIn).toHaveBeenCalled();
    expect(signSession).toHaveBeenCalled();
    expect(verifyOAuthState).toHaveBeenCalled();
    expect(sessionCookieOptions).toHaveBeenCalled();
    expect(signInGoogleUser).toHaveBeenCalled();
  });

  test('guards against invalid input (!code || !state || !saved || saved.state !== state)', async () => {
    // Arrange
    const request =
      mocks.GETMocks[
        'guards against invalid input (!code || !state || !saved || saved.state !== state)'
      ].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect(isAllowedEmail).toHaveBeenCalled();
    expect(appUrl).toHaveBeenCalled();
    expect(completeSignIn).toHaveBeenCalled();
    expect(signSession).toHaveBeenCalled();
    expect(verifyOAuthState).toHaveBeenCalled();
    expect(sessionCookieOptions).toHaveBeenCalled();
    expect(signInGoogleUser).toHaveBeenCalled();
  });

  test('guards against invalid input (!isAllowedEmail(profile.email))', async () => {
    // Arrange
    const request =
      mocks.GETMocks['guards against invalid input (!isAllowedEmail(profile.email))'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect(isAllowedEmail).toHaveBeenCalled();
    expect(appUrl).toHaveBeenCalled();
    expect(completeSignIn).toHaveBeenCalled();
    expect(signSession).toHaveBeenCalled();
    expect(verifyOAuthState).toHaveBeenCalled();
    expect(sessionCookieOptions).toHaveBeenCalled();
    expect(signInGoogleUser).toHaveBeenCalled();
  });

  test('handles null/undefined (result.ok is falsy)', async () => {
    // Arrange
    const request = mocks.GETMocks['handles null/undefined (result.ok is falsy)'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('proceeds when value exists', async () => {
    // Arrange
    const request = mocks.GETMocks['proceeds when value exists'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles case when !code || !state || !saved', async () => {
    // Arrange
    const request = mocks.GETMocks['handles case when !code || !state || !saved'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles case when condition is not met', async () => {
    // Arrange
    const request = mocks.GETMocks['handles case when condition is not met'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles case when !code || !state', async () => {
    // Arrange
    const request = mocks.GETMocks['handles case when !code || !state'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when request.cookies.get(OAUTH_COOKIE) is defined', async () => {
    // Arrange
    const request =
      mocks.GETMocks['handles when request.cookies.get(OAUTH_COOKIE) is defined'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when request.cookies.get(OAUTH_COOKIE) is null/undefined (optional chain short-circuits)', async () => {
    // Arrange
    const request =
      mocks.GETMocks[
        'handles when request.cookies.get(OAUTH_COOKIE) is null/undefined (optional chain short-circuits)'
      ].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('succeeds without throwing', async () => {
    // Arrange
    const request = mocks.GETMocks['succeeds without throwing'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles error thrown inside try block', async () => {
    // Arrange
    const request = mocks.GETMocks['handles error thrown inside try block'].request;

    // Act
    const result = await GET(request as any);
    // TIP: alternatively use: await expect(GET(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});
