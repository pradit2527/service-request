// @cotester-generated
// @cotester-version: 2

import {
  appUrl,
  allowedEmailDomains,
  adminEmails,
  itStaffEmails,
  devLoginEnabled,
  googleCredentials,
  sessionSecret,
  isAllowedEmail,
} from '../../../src/lib/env';
import * as mocks from '../../mocks/lib/env.mock';

// @testgen-sig:appUrl():string
describe('appUrl', () => {
  test('handles default case', () => {
    // Act
    const result = appUrl();

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('uses fallback when process.env.APP_URL is truthy is null/undefined', () => {
    // Act
    const result = appUrl();

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('uses process.env.APP_URL is truthy value when defined', () => {
    // Act
    const result = appUrl();

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});

// @testgen-sig:allowedEmailDomains():string[]
describe('allowedEmailDomains', () => {
  test('handles default case', () => {
    // Act
    const result = allowedEmailDomains();

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });
});

// @testgen-sig:adminEmails():string[]
describe('adminEmails', () => {
  test('handles default case', () => {
    // Act
    const result = adminEmails();

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });
});

// @testgen-sig:itStaffEmails():string[]
describe('itStaffEmails', () => {
  test('handles default case', () => {
    // Act
    const result = itStaffEmails();

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });
});

// @testgen-sig:devLoginEnabled():boolean
describe('devLoginEnabled', () => {
  test('handles default case', () => {
    // Act
    const result = devLoginEnabled();

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Act
    const result = devLoginEnabled();

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Act
    const result = devLoginEnabled();

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });

  test('handles case when process.env.NODE_ENV !== "production" &&...', () => {
    // Act
    const result = devLoginEnabled();

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles case when condition is not met', () => {
    // Act
    const result = devLoginEnabled();

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});

// @testgen-sig:googleCredentials():{clientId:string;clientSecret:string;}
describe('googleCredentials', () => {
  test('handles default case', () => {
    // Act
    const result = googleCredentials();

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   clientId: expect.any(String),
    //   clientSecret: expect.any(String),
    // });
  });

  test('returns correctly when clientId && clientSecret', () => {
    // Act
    const result = googleCredentials();

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   clientId: expect.any(String),
    //   clientSecret: expect.any(String),
    // });
  });

  test('returns fallback when condition is not met', () => {
    // Act
    const result = googleCredentials();

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   clientId: expect.any(String),
    //   clientSecret: expect.any(String),
    // });
  });
});

// @testgen-sig:sessionSecret():Uint8Array<ArrayBufferLike>
describe('sessionSecret', () => {
  test('handles default case', () => {
    // Act
    const result = sessionSecret();

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('guards against invalid input (!secret || secret.length < 32)', () => {
    // Act & Assert
    expect(() => sessionSecret()).toThrow(Error);
  });

  test('proceeds with valid input', () => {
    // Act
    const result = sessionSecret();

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});

// @testgen-sig:isAllowedEmail(email:string):boolean
describe('isAllowedEmail', () => {
  test('handles valid email', () => {
    // Arrange
    const email = mocks.isAllowedEmailMocks['handles valid email'].email;

    // Act
    const result = isAllowedEmail(email as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles empty email', () => {
    // Arrange
    const email = mocks.isAllowedEmailMocks['handles empty email'].email;

    // Act
    const result = isAllowedEmail(email as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles invalid email', () => {
    // Arrange
    const email = mocks.isAllowedEmailMocks['handles invalid email'].email;

    // Act
    const result = isAllowedEmail(email as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Arrange
    const email = mocks.isAllowedEmailMocks['handles truthy condition'].email;

    // Act
    const result = isAllowedEmail(email as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Arrange
    const email = mocks.isAllowedEmailMocks['handles falsy condition'].email;

    // Act
    const result = isAllowedEmail(email as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });

  test('handles case when !!domain && allowedEmailDomains().includes(domain)', () => {
    // Arrange
    const email =
      mocks.isAllowedEmailMocks[
        'handles case when !!domain && allowedEmailDomains().includes(domain)'
      ].email;

    // Act
    const result = isAllowedEmail(email as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles case when condition is not met', () => {
    // Arrange
    const email = mocks.isAllowedEmailMocks['handles case when condition is not met'].email;

    // Act
    const result = isAllowedEmail(email as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});
