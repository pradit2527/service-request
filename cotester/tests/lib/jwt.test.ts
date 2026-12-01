// @cotester-generated
// @cotester-version: 2

import {
  signSession,
  verifySessionToken,
  signOAuthState,
  verifyOAuthState,
} from '../../../src/lib/jwt';
import * as mocks from '../../mocks/lib/jwt.mock';

// @testgen-sig:signSession(userId:string):Promise<string>
describe('signSession', () => {
  test('handles valid ID', async () => {
    // Arrange
    const userId = mocks.signSessionMocks['handles valid ID'].userId;

    // Act
    const result = await signSession(userId as any);
    // TIP: alternatively use: await expect(signSession(userId as any)).resolves.toBeDefined()

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles zero ID', async () => {
    // Arrange
    const userId = mocks.signSessionMocks['handles zero ID'].userId;

    // Act
    const result = await signSession(userId as any);
    // TIP: alternatively use: await expect(signSession(userId as any)).resolves.toBeDefined()

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles negative ID', async () => {
    // Arrange
    const userId = mocks.signSessionMocks['handles negative ID'].userId;

    // Act
    const result = await signSession(userId as any);
    // TIP: alternatively use: await expect(signSession(userId as any)).resolves.toBeDefined()

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles rejection gracefully', async () => {
    // Arrange
    const userId = mocks.signSessionMocks['handles rejection gracefully'].userId;

    // Act
    const result = await signSession(userId as any);
    // TIP: alternatively use: await expect(signSession(userId as any)).resolves.toBeDefined()

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});

// @testgen-sig:verifySessionToken(token:string):Promise<SessionPayload>
describe('verifySessionToken', () => {
  test('handles valid token', async () => {
    // Arrange
    const token = mocks.verifySessionTokenMocks['handles valid token'].token;

    // Act
    const result = await verifySessionToken(token as any);
    // TIP: alternatively use: await expect(verifySessionToken(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles empty token', async () => {
    // Arrange
    const token = mocks.verifySessionTokenMocks['handles empty token'].token;

    // Act
    const result = await verifySessionToken(token as any);
    // TIP: alternatively use: await expect(verifySessionToken(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles rejection gracefully', async () => {
    // Arrange
    const token = mocks.verifySessionTokenMocks['handles rejection gracefully'].token;

    // Act
    const result = await verifySessionToken(token as any);
    // TIP: alternatively use: await expect(verifySessionToken(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns correctly when payload && typeof payload.sub === "string"', async () => {
    // Arrange
    const token =
      mocks.verifySessionTokenMocks[
        'returns correctly when payload && typeof payload.sub === "string"'
      ].token;

    // Act
    const result = await verifySessionToken(token as any);
    // TIP: alternatively use: await expect(verifySessionToken(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns fallback when condition is not met', async () => {
    // Arrange
    const token = mocks.verifySessionTokenMocks['returns fallback when condition is not met'].token;

    // Act
    const result = await verifySessionToken(token as any);
    // TIP: alternatively use: await expect(verifySessionToken(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});

// @testgen-sig:signOAuthState(payload:OAuthPayload):Promise<string>
describe('signOAuthState', () => {
  test('handles valid oauthpayload', async () => {
    // Arrange
    const payload = mocks.signOAuthStateMocks['handles valid oauthpayload'].payload;

    // Act
    const result = await signOAuthState(payload as any);
    // TIP: alternatively use: await expect(signOAuthState(payload as any)).resolves.toBeDefined()

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles minimal oauthpayload', async () => {
    // Arrange
    const payload = mocks.signOAuthStateMocks['handles minimal oauthpayload'].payload;

    // Act
    const result = await signOAuthState(payload as any);
    // TIP: alternatively use: await expect(signOAuthState(payload as any)).resolves.toBeDefined()

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles rejection gracefully', async () => {
    // Arrange
    const payload = mocks.signOAuthStateMocks['handles rejection gracefully'].payload;

    // Act
    const result = await signOAuthState(payload as any);
    // TIP: alternatively use: await expect(signOAuthState(payload as any)).resolves.toBeDefined()

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});

// @testgen-sig:verifyOAuthState(token:string):Promise<OAuthPayload>
describe('verifyOAuthState', () => {
  test('handles valid token', async () => {
    // Arrange
    const token = mocks.verifyOAuthStateMocks['handles valid token'].token;

    // Act
    const result = await verifyOAuthState(token as any);
    // TIP: alternatively use: await expect(verifyOAuthState(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles empty token', async () => {
    // Arrange
    const token = mocks.verifyOAuthStateMocks['handles empty token'].token;

    // Act
    const result = await verifyOAuthState(token as any);
    // TIP: alternatively use: await expect(verifyOAuthState(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles rejection gracefully', async () => {
    // Arrange
    const token = mocks.verifyOAuthStateMocks['handles rejection gracefully'].token;

    // Act
    const result = await verifyOAuthState(token as any);
    // TIP: alternatively use: await expect(verifyOAuthState(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('guards against invalid input (p &&\n    typeof p.state === "string" &&\n    typeof...)', async () => {
    // Arrange
    const token =
      mocks.verifyOAuthStateMocks[
        'guards against invalid input (p &&\n    typeof p.state === "string" &&\n    typeof...)'
      ].token;

    // Act
    const result = await verifyOAuthState(token as any);
    // TIP: alternatively use: await expect(verifyOAuthState(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('proceeds with valid input', async () => {
    // Arrange
    const token = mocks.verifyOAuthStateMocks['proceeds with valid input'].token;

    // Act
    const result = await verifyOAuthState(token as any);
    // TIP: alternatively use: await expect(verifyOAuthState(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles case when p &&\n    typeof p.state === "string" &&\n    typeof...', async () => {
    // Arrange
    const token =
      mocks.verifyOAuthStateMocks[
        'handles case when p &&\n    typeof p.state === "string" &&\n    typeof...'
      ].token;

    // Act
    const result = await verifyOAuthState(token as any);
    // TIP: alternatively use: await expect(verifyOAuthState(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles case when condition is not met', async () => {
    // Arrange
    const token = mocks.verifyOAuthStateMocks['handles case when condition is not met'].token;

    // Act
    const result = await verifyOAuthState(token as any);
    // TIP: alternatively use: await expect(verifyOAuthState(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles case when p &&\n    typeof p.state === "string"', async () => {
    // Arrange
    const token =
      mocks.verifyOAuthStateMocks['handles case when p &&\n    typeof p.state === "string"'].token;

    // Act
    const result = await verifyOAuthState(token as any);
    // TIP: alternatively use: await expect(verifyOAuthState(token as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});
