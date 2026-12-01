// @cotester-generated
// @cotester-version: 2

jest.mock('../../../../../../src/lib/env', () => ({
  appUrl: jest.fn(),
}));

jest.mock('../../../../../../src/lib/google', () => ({
  buildAuthorizationUrl: jest.fn(),
  randomToken: jest.fn(),
}));

jest.mock('../../../../../../src/lib/jwt', () => ({
  OAUTH_COOKIE: jest.fn(),
  OAUTH_MAX_AGE_SECONDS: jest.fn(),
  signOAuthState: jest.fn(),
}));

jest.mock('../../../../../../src/lib/safe-next', () => ({
  safeNext: jest.fn(),
}));

import { GET } from '../../../../../../src/app/api/auth/google/route';
import * as mocks from '../../../../../mocks/app/api/auth/google/route.mock';
import { appUrl } from '../../../../../../src/lib/env';
import { buildAuthorizationUrl, randomToken } from '../../../../../../src/lib/google';
import { OAUTH_COOKIE, OAUTH_MAX_AGE_SECONDS, signOAuthState } from '../../../../../../src/lib/jwt';
import { safeNext } from '../../../../../../src/lib/safe-next';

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

    expect(appUrl).toHaveBeenCalled();
    expect(buildAuthorizationUrl).toHaveBeenCalled();
    expect(randomToken).toHaveBeenCalled();
    expect(signOAuthState).toHaveBeenCalled();
    expect(safeNext).toHaveBeenCalled();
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
    expect(appUrl).toHaveBeenCalled();
    expect(buildAuthorizationUrl).toHaveBeenCalled();
    expect(randomToken).toHaveBeenCalled();
    expect(OAUTH_COOKIE).toHaveBeenCalled();
    expect(OAUTH_MAX_AGE_SECONDS).toHaveBeenCalled();
    expect(signOAuthState).toHaveBeenCalled();
    expect(safeNext).toHaveBeenCalled();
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

  test('handles null/undefined (authorizationUrl is falsy)', async () => {
    // Arrange
    const request = mocks.GETMocks['handles null/undefined (authorizationUrl is falsy)'].request;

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
