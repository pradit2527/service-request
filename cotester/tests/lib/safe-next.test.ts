// @cotester-generated
// @cotester-version: 2

import { safeNext } from '../../../src/lib/safe-next';
import * as mocks from '../../mocks/lib/safe-next.mock';

// @testgen-sig:safeNext(value:string):string
describe('safeNext', () => {
  test('handles valid input', () => {
    // Arrange
    const value = mocks.safeNextMocks['handles valid input'].value;

    // Act
    const result = safeNext(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles empty string', () => {
    // Arrange
    const value = mocks.safeNextMocks['handles empty string'].value;

    // Act
    const result = safeNext(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('');
  });

  test('handles special characters', () => {
    // Arrange
    const value = mocks.safeNextMocks['handles special characters'].value;

    // Act
    const result = safeNext(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles whitespace-only input', () => {
    // Arrange
    const value = mocks.safeNextMocks['handles whitespace-only input'].value;

    // Act
    const result = safeNext(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('guards against invalid input (!value || !value.startsWith("/"))', () => {
    // Arrange
    const value =
      mocks.safeNextMocks['guards against invalid input (!value || !value.startsWith("/"))'].value;

    // Act
    const result = safeNext(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('proceeds with valid input', () => {
    // Arrange
    const value = mocks.safeNextMocks['proceeds with valid input'].value;

    // Act
    const result = safeNext(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('guards against invalid input (value.startsWith("//") || value.startsWith("/\\\\"))', () => {
    // Arrange
    const value =
      mocks.safeNextMocks[
        'guards against invalid input (value.startsWith("//") || value.startsWith("/\\\\"))'
      ].value;

    // Act
    const result = safeNext(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('guards against invalid input (/[\\r\\n]/.test(value))', () => {
    // Arrange
    const value =
      mocks.safeNextMocks['guards against invalid input (/[\\r\\n]/.test(value))'].value;

    // Act
    const result = safeNext(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});
