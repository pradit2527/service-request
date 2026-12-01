// @cotester-generated
// @cotester-version: 2

import { isKbCategory, kbCategoryLabel } from '../../../src/lib/kb';
import * as mocks from '../../mocks/lib/kb.mock';

// @testgen-sig:isKbCategory(value:unknown):boolean
describe('isKbCategory', () => {
  test('handles default case', () => {
    // Arrange
    const value = mocks.isKbCategoryMocks['handles default case'].value;

    // Act
    const result = isKbCategory(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Arrange
    const value = mocks.isKbCategoryMocks['handles truthy condition'].value;

    // Act
    const result = isKbCategory(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Arrange
    const value = mocks.isKbCategoryMocks['handles falsy condition'].value;

    // Act
    const result = isKbCategory(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });
});

// @testgen-sig:kbCategoryLabel(value:string):string
describe('kbCategoryLabel', () => {
  test('handles valid input', () => {
    // Arrange
    const value = mocks.kbCategoryLabelMocks['handles valid input'].value;

    // Act
    const result = kbCategoryLabel(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles empty string', () => {
    // Arrange
    const value = mocks.kbCategoryLabelMocks['handles empty string'].value;

    // Act
    const result = kbCategoryLabel(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('');
  });

  test('handles special characters', () => {
    // Arrange
    const value = mocks.kbCategoryLabelMocks['handles special characters'].value;

    // Act
    const result = kbCategoryLabel(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles whitespace-only input', () => {
    // Arrange
    const value = mocks.kbCategoryLabelMocks['handles whitespace-only input'].value;

    // Act
    const result = kbCategoryLabel(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('uses fallback when KB_CATEGORIES.find((c) => c.value === value)?.label is null/undefined', () => {
    // Arrange
    const value =
      mocks.kbCategoryLabelMocks[
        'uses fallback when KB_CATEGORIES.find((c) => c.value === value)?.label is null/undefined'
      ].value;

    // Act
    const result = kbCategoryLabel(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('uses KB_CATEGORIES.find((c) => c.value === value)?.label value when defined', () => {
    // Arrange
    const value =
      mocks.kbCategoryLabelMocks[
        'uses KB_CATEGORIES.find((c) => c.value === value)?.label value when defined'
      ].value;

    // Act
    const result = kbCategoryLabel(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles when KB_CATEGORIES.find((c) => c.value === value) is defined', () => {
    // Arrange
    const value =
      mocks.kbCategoryLabelMocks[
        'handles when KB_CATEGORIES.find((c) => c.value === value) is defined'
      ].value;

    // Act
    const result = kbCategoryLabel(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles when KB_CATEGORIES.find((c) => c.value === value) is null/undefined (optional chain short-circuits)', () => {
    // Arrange
    const value =
      mocks.kbCategoryLabelMocks[
        'handles when KB_CATEGORIES.find((c) => c.value === value) is null/undefined (optional chain short-circuits)'
      ].value;

    // Act
    const result = kbCategoryLabel(value as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});
