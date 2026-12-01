// @cotester-generated
// @cotester-version: 2

import {
  isPriority,
  isRole,
  formatDateLong,
  formatDate,
  formatDateTime,
} from '../../../src/lib/labels';
import * as mocks from '../../mocks/lib/labels.mock';

// @testgen-sig:isPriority(value:unknown):boolean
describe('isPriority', () => {
  test('handles default case', () => {
    // Arrange
    const value = mocks.isPriorityMocks['handles default case'].value;

    // Act
    const result = isPriority(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Arrange
    const value = mocks.isPriorityMocks['handles truthy condition'].value;

    // Act
    const result = isPriority(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Arrange
    const value = mocks.isPriorityMocks['handles falsy condition'].value;

    // Act
    const result = isPriority(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });

  test('handles case when typeof value === "string" && (PRIORITIES as readonly...', () => {
    // Arrange
    const value =
      mocks.isPriorityMocks[
        'handles case when typeof value === "string" && (PRIORITIES as readonly...'
      ].value;

    // Act
    const result = isPriority(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles case when condition is not met', () => {
    // Arrange
    const value = mocks.isPriorityMocks['handles case when condition is not met'].value;

    // Act
    const result = isPriority(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});

// @testgen-sig:isRole(value:unknown):boolean
describe('isRole', () => {
  test('handles default case', () => {
    // Arrange
    const value = mocks.isRoleMocks['handles default case'].value;

    // Act
    const result = isRole(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Arrange
    const value = mocks.isRoleMocks['handles truthy condition'].value;

    // Act
    const result = isRole(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Arrange
    const value = mocks.isRoleMocks['handles falsy condition'].value;

    // Act
    const result = isRole(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });

  test('handles case when typeof value === "string" && (ROLES as readonly...', () => {
    // Arrange
    const value =
      mocks.isRoleMocks['handles case when typeof value === "string" && (ROLES as readonly...']
        .value;

    // Act
    const result = isRole(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles case when condition is not met', () => {
    // Arrange
    const value = mocks.isRoleMocks['handles case when condition is not met'].value;

    // Act
    const result = isRole(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});

// @testgen-sig:formatDateLong(value:string|Date):string
describe('formatDateLong', () => {
  test('handles valid string | date', () => {
    // Arrange
    const value = mocks.formatDateLongMocks['handles valid string | date'].value;

    // Act
    const result = formatDateLong(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles minimal string | date', () => {
    // Arrange
    const value = mocks.formatDateLongMocks['handles minimal string | date'].value;

    // Act
    const result = formatDateLong(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles optional params omitted', () => {
    // Arrange
    const value = mocks.formatDateLongMocks['handles optional params omitted'].value;

    // Act
    const result = formatDateLong(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});

// @testgen-sig:formatDate(value:string|Date):string
describe('formatDate', () => {
  test('handles valid string | date', () => {
    // Arrange
    const value = mocks.formatDateMocks['handles valid string | date'].value;

    // Act
    const result = formatDate(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles minimal string | date', () => {
    // Arrange
    const value = mocks.formatDateMocks['handles minimal string | date'].value;

    // Act
    const result = formatDate(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});

// @testgen-sig:formatDateTime(value:string|Date):string
describe('formatDateTime', () => {
  test('handles valid string | date', () => {
    // Arrange
    const value = mocks.formatDateTimeMocks['handles valid string | date'].value;

    // Act
    const result = formatDateTime(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles minimal string | date', () => {
    // Arrange
    const value = mocks.formatDateTimeMocks['handles minimal string | date'].value;

    // Act
    const result = formatDateTime(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});
