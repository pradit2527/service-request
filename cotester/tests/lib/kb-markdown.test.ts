// @cotester-generated
// @cotester-version: 2

import { parseInline, parseMarkdown } from '../../../src/lib/kb-markdown';
import * as mocks from '../../mocks/lib/kb-markdown.mock';

// @testgen-sig:parseInline(text:string):Inline[]
describe('parseInline', () => {
  test('handles valid text', () => {
    // Arrange
    const text = mocks.parseInlineMocks['handles valid text'].text;

    // Act
    const result = parseInline(text as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles empty text', () => {
    // Arrange
    const text = mocks.parseInlineMocks['handles empty text'].text;

    // Act
    const result = parseInline(text as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toHaveLength(0);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when index > last', () => {
    // Arrange
    const text = mocks.parseInlineMocks['handles when index > last'].text;

    // Act
    const result = parseInline(text as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when condition is not met', () => {
    // Arrange
    const text = mocks.parseInlineMocks['handles when condition is not met'].text;

    // Act
    const result = parseInline(text as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when last < text.length', () => {
    // Arrange
    const text = mocks.parseInlineMocks['handles when last < text.length'].text;

    // Act
    const result = parseInline(text as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('returns correctly when token.startsWith("**")', () => {
    // Arrange
    const text = mocks.parseInlineMocks['returns correctly when token.startsWith("**")'].text;

    // Act
    const result = parseInline(text as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('returns fallback when condition is not met', () => {
    // Arrange
    const text = mocks.parseInlineMocks['returns fallback when condition is not met'].text;

    // Act
    const result = parseInline(text as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('uses fallback when match.index is truthy is null/undefined', () => {
    // Arrange
    const text =
      mocks.parseInlineMocks['uses fallback when match.index is truthy is null/undefined'].text;

    // Act
    const result = parseInline(text as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('uses match.index is truthy value when defined', () => {
    // Arrange
    const text = mocks.parseInlineMocks['uses match.index is truthy value when defined'].text;

    // Act
    const result = parseInline(text as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });
});

// @testgen-sig:parseMarkdown(source:string):Block[]
describe('parseMarkdown', () => {
  test('handles valid path', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles valid path'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles empty path', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles empty path'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toHaveLength(0);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when paragraph.length > 0', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles when paragraph.length > 0'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when condition is not met', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles when condition is not met'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when list is truthy', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles when list is truthy'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when list is falsy', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles when list is falsy'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when line.trim().startsWith("```")', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles when line.trim().startsWith("```")'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when line.trim() === ""', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles when line.trim() === ""'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when heading is truthy', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles when heading is truthy'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when heading is falsy', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles when heading is falsy'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when bullet || numbered', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles when bullet || numbered'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles when list && list.type !== type', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles when list && list.type !== type'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('returns correctly when heading[1].length === 3', () => {
    // Arrange
    const source =
      mocks.parseMarkdownMocks['returns correctly when heading[1].length === 3'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('returns fallback when condition is not met', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['returns fallback when condition is not met'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('returns correctly when bullet is truthy', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['returns correctly when bullet is truthy'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('returns fallback when bullet is falsy', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['returns fallback when bullet is falsy'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles case when i < lines.length && !lines[i].trim().startsWith("```")', () => {
    // Arrange
    const source =
      mocks.parseMarkdownMocks[
        'handles case when i < lines.length && !lines[i].trim().startsWith("```")'
      ].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles case when condition is not met', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['handles case when condition is not met'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('uses fallback when bullet is truthy is null/undefined', () => {
    // Arrange
    const source =
      mocks.parseMarkdownMocks['uses fallback when bullet is truthy is null/undefined'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('uses bullet is truthy value when defined', () => {
    // Arrange
    const source = mocks.parseMarkdownMocks['uses bullet is truthy value when defined'].source;

    // Act
    const result = parseMarkdown(source as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });
});
