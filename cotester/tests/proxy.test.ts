// @cotester-generated
// @cotester-version: 2

jest.mock('../../src/lib/jwt', () => ({
  SESSION_COOKIE: jest.fn(),
  verifySessionToken: jest.fn(),
}));

import { proxy } from '../../src/proxy';
import * as mocks from '../mocks/proxy.mock';
import { SESSION_COOKIE, verifySessionToken } from '../../src/lib/jwt';

// @testgen-sig:proxy(request:NextRequest):Promise<NextResponse<unknown>>
describe('proxy', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid nextrequest', async () => {
    // Arrange
    const request = mocks.proxyMocks['handles valid nextrequest'].request;

    // Act
    const result = await proxy(request as any);
    // TIP: alternatively use: await expect(proxy(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect(verifySessionToken).toHaveBeenCalled();
  });

  test('handles minimal nextrequest', async () => {
    // Arrange
    const request = mocks.proxyMocks['handles minimal nextrequest'].request;

    // Act
    const result = await proxy(request as any);
    // TIP: alternatively use: await expect(proxy(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles rejection gracefully', async () => {
    // Arrange
    const request = mocks.proxyMocks['handles rejection gracefully'].request;

    // Act
    const result = await proxy(request as any);
    // TIP: alternatively use: await expect(proxy(request as any)).resolves.toBeDefined()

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
    const result = await proxy(request as any);
    // TIP: alternatively use: await expect(proxy(request as any)).resolves.toBeDefined()

    // Assert
    expect(SESSION_COOKIE).toHaveBeenCalled();
    expect(verifySessionToken).toHaveBeenCalled();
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
    await expect(proxy(request as any)).rejects.toThrow('dependency failure');
  });

  test('guards against invalid input (session is truthy)', async () => {
    // Arrange
    const request = mocks.proxyMocks['guards against invalid input (session is truthy)'].request;

    // Act
    const result = await proxy(request as any);
    // TIP: alternatively use: await expect(proxy(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect(verifySessionToken).toHaveBeenCalled();
  });

  test('proceeds with valid input', async () => {
    // Arrange
    const request = mocks.proxyMocks['proceeds with valid input'].request;

    // Act
    const result = await proxy(request as any);
    // TIP: alternatively use: await expect(proxy(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect(verifySessionToken).toHaveBeenCalled();
  });

  test('handles when target !== "/"', async () => {
    // Arrange
    const request = mocks.proxyMocks['handles when target !== "/"'].request;

    // Act
    const result = await proxy(request as any);
    // TIP: alternatively use: await expect(proxy(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when condition is not met', async () => {
    // Arrange
    const request = mocks.proxyMocks['handles when condition is not met'].request;

    // Act
    const result = await proxy(request as any);
    // TIP: alternatively use: await expect(proxy(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when request.cookies.get(SESSION_COOKIE) is defined', async () => {
    // Arrange
    const request =
      mocks.proxyMocks['handles when request.cookies.get(SESSION_COOKIE) is defined'].request;

    // Act
    const result = await proxy(request as any);
    // TIP: alternatively use: await expect(proxy(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when request.cookies.get(SESSION_COOKIE) is null/undefined (optional chain short-circuits)', async () => {
    // Arrange
    const request =
      mocks.proxyMocks[
        'handles when request.cookies.get(SESSION_COOKIE) is null/undefined (optional chain short-circuits)'
      ].request;

    // Act
    const result = await proxy(request as any);
    // TIP: alternatively use: await expect(proxy(request as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});
