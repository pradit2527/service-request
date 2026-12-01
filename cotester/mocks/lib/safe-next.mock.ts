// Auto-generated mock data for src/lib/safe-next.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

export const safeNextMocks = {
  'handles valid input': { value: 'test-string-value' },
  'handles empty string': { value: '' },
  'handles special characters': { value: "O'Brien & Sons <LLC>" },
  'handles whitespace-only input': { value: '   ' },
  'guards against invalid input (!value || !value.startsWith("/"))': { value: 'test-string-value' },
  'proceeds with valid input': { value: '' },
  'guards against invalid input (value.startsWith("//") || value.startsWith("/\\\\"))': {
    value: 'test-string-value',
  },
  'guards against invalid input (/[\\r\\n]/.test(value))': { value: 'test-string-value' },
};
