// Auto-generated mock data for src/lib/kb-markdown.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

export const parseInlineMocks = {
  'handles valid text': { text: 'This is a test description for unit testing purposes' },
  'handles empty text': { text: '' },
  'handles when index > last': { text: 'This is a test description for unit testing purposes' },
  'handles when condition is not met': { text: '' },
  'handles when last < text.length': {
    text: 'This is a test description for unit testing purposes',
  },
  'returns correctly when token.startsWith("**")': {
    text: 'This is a test description for unit testing purposes',
  },
  'returns fallback when condition is not met': { text: '' },
  'uses fallback when match.index is truthy is null/undefined': {
    text: 'This is a test description for unit testing purposes',
  },
  'uses match.index is truthy value when defined': { text: '' },
};

export const parseMarkdownMocks = {
  'handles valid path': { source: 'src/utils/helper.ts' },
  'handles empty path': { source: '' },
  'handles when paragraph.length > 0': { source: 'src/utils/helper.ts' },
  'handles when condition is not met': { source: '' },
  'handles when list is truthy': { source: 'src/utils/helper.ts' },
  'handles when list is falsy': { source: '' },
  'handles when line.trim().startsWith("```")': { source: 'src/utils/helper.ts' },
  'handles when line.trim() === ""': { source: 'src/utils/helper.ts' },
  'handles when heading is truthy': { source: 'src/utils/helper.ts' },
  'handles when heading is falsy': { source: '' },
  'handles when bullet || numbered': { source: 'src/utils/helper.ts' },
  'handles when list && list.type !== type': { source: 'src/utils/helper.ts' },
  'returns correctly when heading[1].length === 3': { source: 'src/utils/helper.ts' },
  'returns fallback when condition is not met': { source: '' },
  'returns correctly when bullet is truthy': { source: 'src/utils/helper.ts' },
  'returns fallback when bullet is falsy': { source: '' },
  'handles case when i < lines.length && !lines[i].trim().startsWith("```")': {
    source: 'src/utils/helper.ts',
  },
  'handles case when condition is not met': { source: '' },
  'uses fallback when bullet is truthy is null/undefined': { source: 'src/utils/helper.ts' },
  'uses bullet is truthy value when defined': { source: '' },
};
