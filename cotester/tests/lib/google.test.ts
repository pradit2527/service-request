// @cotester-generated
// @cotester-version: 2

jest.mock('../../../src/lib/env', () => ({
  allowedEmailDomains: jest.fn(),
  appUrl: jest.fn(),
  googleCredentials: jest.fn(),
}));

import {
  randomToken,
  pkceChallenge,
  buildAuthorizationUrl,
  completeSignIn,
} from '../../../src/lib/google';
import * as mocks from '../../mocks/lib/google.mock';
import { allowedEmailDomains, appUrl, googleCredentials } from '../../../src/lib/env';

// @testgen-sig:randomToken(bytes:number):string
describe('randomToken', () => {
  test('handles typical value', () => {
    // Arrange
    const bytes = mocks.randomTokenMocks['handles typical value'].bytes;

    // Act
    const result = randomToken(bytes as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles negative value', () => {
    // Arrange
    const bytes = mocks.randomTokenMocks['handles negative value'].bytes;

    // Act
    const result = randomToken(bytes as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles zero', () => {
    // Arrange
    const bytes = mocks.randomTokenMocks['handles zero'].bytes;

    // Act
    const result = randomToken(bytes as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles boundary value', () => {
    // Arrange
    const bytes = mocks.randomTokenMocks['handles boundary value'].bytes;

    // Act
    const result = randomToken(bytes as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles optional params omitted', () => {
    // Arrange
    const bytes = mocks.randomTokenMocks['handles optional params omitted'].bytes;

    // Act
    const result = randomToken(bytes as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});

// @testgen-sig:pkceChallenge(verifier:string):string
describe('pkceChallenge', () => {
  test('handles valid input', () => {
    // Arrange
    const verifier = mocks.pkceChallengeMocks['handles valid input'].verifier;

    // Act
    const result = pkceChallenge(verifier as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles empty string', () => {
    // Arrange
    const verifier = mocks.pkceChallengeMocks['handles empty string'].verifier;

    // Act
    const result = pkceChallenge(verifier as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('');
  });

  test('handles special characters', () => {
    // Arrange
    const verifier = mocks.pkceChallengeMocks['handles special characters'].verifier;

    // Act
    const result = pkceChallenge(verifier as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles whitespace-only input', () => {
    // Arrange
    const verifier = mocks.pkceChallengeMocks['handles whitespace-only input'].verifier;

    // Act
    const result = pkceChallenge(verifier as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});

// @testgen-sig:buildAuthorizationUrl(params:_state:string;nonce:string;verifier:string;_):string
describe('buildAuthorizationUrl', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid { state: string; nonce: string; verifier: string; }', () => {
    // Arrange
    const params =
      mocks.buildAuthorizationUrlMocks[
        'handles valid { state: string; nonce: string; verifier: string; }'
      ].params;

    // Act
    const result = buildAuthorizationUrl(params as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');

    expect(allowedEmailDomains).toHaveBeenCalled();
    expect(appUrl).toHaveBeenCalled();
    expect(googleCredentials).toHaveBeenCalled();
  });

  test('handles minimal { state: string; nonce: string; verifier: string; }', () => {
    // Arrange
    const params =
      mocks.buildAuthorizationUrlMocks[
        'handles minimal { state: string; nonce: string; verifier: string; }'
      ].params;

    // Act
    const result = buildAuthorizationUrl(params as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('verifies dependency interactions', () => {
    // Arrange
    const params = {
      id: 1,
      name: 'Test { state: string; nonce: string; verifier: string; }',
    } as any;
    (allowedEmailDomains as jest.Mock).mockReturnValue([] as any[]);
    (appUrl as jest.Mock).mockReturnValue('mock-value');
    (googleCredentials as jest.Mock).mockReturnValue({ id: 1 });

    // Act
    const result = buildAuthorizationUrl(params as any);

    // Assert
    expect(allowedEmailDomains).toHaveBeenCalled();
    expect(appUrl).toHaveBeenCalled();
    expect(googleCredentials).toHaveBeenCalled();
  });

  test('handles null/undefined (creds is falsy)', () => {
    // Arrange
    const params =
      mocks.buildAuthorizationUrlMocks['handles null/undefined (creds is falsy)'].params;

    // Act
    const result = buildAuthorizationUrl(params as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('proceeds when value exists', () => {
    // Arrange
    const params = mocks.buildAuthorizationUrlMocks['proceeds when value exists'].params;

    // Act
    const result = buildAuthorizationUrl(params as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles when domains.length === 1', () => {
    // Arrange
    const params = mocks.buildAuthorizationUrlMocks['handles when domains.length === 1'].params;

    // Act
    const result = buildAuthorizationUrl(params as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles when condition is not met', () => {
    // Arrange
    const params = mocks.buildAuthorizationUrlMocks['handles when condition is not met'].params;

    // Act
    const result = buildAuthorizationUrl(params as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});

// @testgen-sig:completeSignIn(params:_code:string;verifier:string;nonce:string;_):Promise<GoogleProfile>
describe('completeSignIn', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid { code: string; verifier: string; nonce: string; }', async () => {
    // Arrange
    const params =
      mocks.completeSignInMocks['handles valid { code: string; verifier: string; nonce: string; }']
        .params;

    // Act
    const result = await completeSignIn(params as any);
    // TIP: alternatively use: await expect(completeSignIn(params as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect(allowedEmailDomains).toHaveBeenCalled();
    expect(appUrl).toHaveBeenCalled();
    expect(googleCredentials).toHaveBeenCalled();
  });

  test('handles minimal { code: string; verifier: string; nonce: string; }', async () => {
    // Arrange
    const params =
      mocks.completeSignInMocks[
        'handles minimal { code: string; verifier: string; nonce: string; }'
      ].params;

    // Act
    const result = await completeSignIn(params as any);
    // TIP: alternatively use: await expect(completeSignIn(params as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('verifies dependency interactions', async () => {
    // Arrange
    const params = {
      id: 1,
      name: 'Test { code: string; verifier: string; nonce: string; }',
    } as any;
    (allowedEmailDomains as jest.Mock).mockReturnValue([] as any[]);
    (appUrl as jest.Mock).mockReturnValue('mock-value');
    (googleCredentials as jest.Mock).mockReturnValue({ id: 1 });

    // Act
    const result = await completeSignIn(params as any);
    // TIP: alternatively use: await expect(completeSignIn(params as any)).resolves.toBeDefined()

    // Assert
    expect(allowedEmailDomains).toHaveBeenCalled();
    expect(appUrl).toHaveBeenCalled();
    expect(googleCredentials).toHaveBeenCalled();
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    // No async dependency found — add a mockRejectedValueOnce call for the relevant dep
    const params = {
      id: 1,
      name: 'Test { code: string; verifier: string; nonce: string; }',
    } as any;

    // Act & Assert
    await expect(completeSignIn(params as any)).rejects.toThrow('dependency failure');
  });

  test('handles null/undefined (creds is falsy)', async () => {
    // Arrange
    const params = mocks.completeSignInMocks['handles null/undefined (creds is falsy)'].params;

    // Act & Assert
    await expect(completeSignIn(params as any)).rejects.toThrow();
  });

  test('proceeds when value exists', async () => {
    // Arrange
    const params = mocks.completeSignInMocks['proceeds when value exists'].params;

    // Act
    const result = await completeSignIn(params as any);
    // TIP: alternatively use: await expect(completeSignIn(params as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles null/undefined (response.ok is falsy)', async () => {
    // Arrange
    const params =
      mocks.completeSignInMocks['handles null/undefined (response.ok is falsy)'].params;

    // Act & Assert
    await expect(completeSignIn(params as any)).rejects.toThrow();
  });

  test('handles null/undefined (body.id_token is falsy)', async () => {
    // Arrange
    const params =
      mocks.completeSignInMocks['handles null/undefined (body.id_token is falsy)'].params;

    // Act & Assert
    await expect(completeSignIn(params as any)).rejects.toThrow();
  });

  test('guards against invalid input (payload.nonce !== params.nonce)', async () => {
    // Arrange
    const params =
      mocks.completeSignInMocks['guards against invalid input (payload.nonce !== params.nonce)']
        .params;

    // Act & Assert
    await expect(completeSignIn(params as any)).rejects.toThrow();
  });

  test('proceeds with valid input', async () => {
    // Arrange
    const params = mocks.completeSignInMocks['proceeds with valid input'].params;

    // Act
    const result = await completeSignIn(params as any);
    // TIP: alternatively use: await expect(completeSignIn(params as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect(allowedEmailDomains).toHaveBeenCalled();
    expect(appUrl).toHaveBeenCalled();
    expect(googleCredentials).toHaveBeenCalled();
  });

  test('guards against invalid input (payload.email_verified is not true)', async () => {
    // Arrange
    const params =
      mocks.completeSignInMocks['guards against invalid input (payload.email_verified is not true)']
        .params;

    // Act & Assert
    await expect(completeSignIn(params as any)).rejects.toThrow();
  });

  test('guards against invalid input (typeof payload.sub !== "string" || typeof payload.email...)', async () => {
    // Arrange
    const params =
      mocks.completeSignInMocks[
        'guards against invalid input (typeof payload.sub !== "string" || typeof payload.email...)'
      ].params;

    // Act & Assert
    await expect(completeSignIn(params as any)).rejects.toThrow();
  });

  test('guards against invalid input (hostedDomain && !allowedEmailDomains().includes(hostedDom...)', async () => {
    // Arrange
    const params =
      mocks.completeSignInMocks[
        'guards against invalid input (hostedDomain && !allowedEmailDomains().includes(hostedDom...)'
      ].params;

    // Act & Assert
    await expect(completeSignIn(params as any)).rejects.toThrow();
  });

  test('returns correctly when typeof payload.hd === "string"', async () => {
    // Arrange
    const params =
      mocks.completeSignInMocks['returns correctly when typeof payload.hd === "string"'].params;

    // Act
    const result = await completeSignIn(params as any);
    // TIP: alternatively use: await expect(completeSignIn(params as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns fallback when condition is not met', async () => {
    // Arrange
    const params = mocks.completeSignInMocks['returns fallback when condition is not met'].params;

    // Act
    const result = await completeSignIn(params as any);
    // TIP: alternatively use: await expect(completeSignIn(params as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns correctly when typeof payload.name === "string" && payload.name', async () => {
    // Arrange
    const params =
      mocks.completeSignInMocks[
        'returns correctly when typeof payload.name === "string" && payload.name'
      ].params;

    // Act
    const result = await completeSignIn(params as any);
    // TIP: alternatively use: await expect(completeSignIn(params as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns correctly when typeof payload.picture === "string"', async () => {
    // Arrange
    const params =
      mocks.completeSignInMocks['returns correctly when typeof payload.picture === "string"']
        .params;

    // Act
    const result = await completeSignIn(params as any);
    // TIP: alternatively use: await expect(completeSignIn(params as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});
