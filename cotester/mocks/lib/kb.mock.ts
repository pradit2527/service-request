// Auto-generated mock data for src/lib/kb.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

export const isKbCategoryMocks = {
  'handles default case': { value: {} as any },
  'handles truthy condition': { value: {} as any },
  'handles falsy condition': { value: {} as any },
};

export const kbCategoryLabelMocks = {
  'handles valid input': { value: 'test-string-value' },
  'handles empty string': { value: '' },
  'handles special characters': { value: "O'Brien & Sons <LLC>" },
  'handles whitespace-only input': { value: '   ' },
  'uses fallback when KB_CATEGORIES.find((c) => c.value === value)?.label is null/undefined': {
    value: 'test-string-value',
  },
  'uses KB_CATEGORIES.find((c) => c.value === value)?.label value when defined': { value: '' },
  'handles when KB_CATEGORIES.find((c) => c.value === value) is defined': {
    value: 'test-string-value',
  },
  'handles when KB_CATEGORIES.find((c) => c.value === value) is null/undefined (optional chain short-circuits)':
    { value: '' },
};
