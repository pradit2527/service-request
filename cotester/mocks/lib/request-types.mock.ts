// Auto-generated mock data for src/lib/request-types.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

export const isRequestTypeMocks = {
  'handles default case': { value: {} as any },
  'handles truthy condition': { value: {} as any },
  'handles falsy condition': { value: {} as any },
};

export const visibleFieldNamesMocks = {
  'handles primary role': { type: 'admin', values: ['item-1', 'item-2', 'item-3'] },
  'handles default role': { type: 'user', values: [] as any[] },
  'handles when field.showWhen is falsy': { type: 'admin', values: ['item-1', 'item-2', 'item-3'] },
  'handles when field.showWhen is truthy': { type: 'user', values: [] as any[] },
  'handles when visible.has(field.showWhen.field) &&...': {
    type: 'admin',
    values: ['item-1', 'item-2', 'item-3'],
  },
  'handles when condition is not met': { type: 'user', values: [] as any[] },
  'uses fallback when values[field.showWhen.field] is null/undefined': {
    type: 'admin',
    values: ['item-1', 'item-2', 'item-3'],
  },
  'uses values[field.showWhen.field] value when defined': { type: 'user', values: [] as any[] },
  'handles type = "HARDWARE"': { type: 'HARDWARE', values: ['item-1', 'item-2', 'item-3'] },
  'handles type = "SOFTWARE"': { type: 'SOFTWARE', values: ['item-1', 'item-2', 'item-3'] },
  'handles type = "ACCESS_ACCOUNT"': {
    type: 'ACCESS_ACCOUNT',
    values: ['item-1', 'item-2', 'item-3'],
  },
  'handles type = "CONSULTATION"': { type: 'CONSULTATION', values: ['item-1', 'item-2', 'item-3'] },
  'handles type = "NETWORK_WORKPLACE"': {
    type: 'NETWORK_WORKPLACE',
    values: ['item-1', 'item-2', 'item-3'],
  },
};

export const validateDetailsMocks = {
  'handles primary role': { type: 'admin', raw: {} as any },
  'handles default role': { type: 'user', raw: {} as any },
  'handles when !visible.has(field.name)': { type: 'admin', raw: {} as any },
  'handles when condition is not met': { type: 'user', raw: {} as any },
  'handles when input is ""': { type: 'admin', raw: {} as any },
  'handles when input is not ""': { type: 'user', raw: {} as any },
  'handles when field.required is truthy': { type: 'admin', raw: {} as any },
  'handles when field.required is falsy': { type: 'user', raw: {} as any },
  'handles when input.length > limit': { type: 'admin', raw: {} as any },
  'handles when !field.options?.some((o) => o.value === input)': { type: 'admin', raw: {} as any },
  'handles when !Number.isFinite(n) || !Number.isInteger(n)': { type: 'admin', raw: {} as any },
  'handles when n < min || n > max': { type: 'admin', raw: {} as any },
  'handles when valid is falsy': { type: 'admin', raw: {} as any },
  'handles when valid is truthy': { type: 'user', raw: {} as any },
  'returns correctly when field.kind === "select"': { type: 'admin', raw: {} as any },
  'returns fallback when condition is not met': { type: 'user', raw: {} as any },
  'returns correctly when field.kind === "text"': { type: 'admin', raw: {} as any },
  'uses fallback when raw[field.name] is null/undefined': { type: 'admin', raw: {} as any },
  'uses raw[field.name] value when defined': { type: 'user', raw: {} as any },
  'uses fallback when field.min is truthy is null/undefined': { type: 'admin', raw: {} as any },
  'uses field.min is truthy value when defined': { type: 'user', raw: {} as any },
  'uses fallback when field.max is truthy is null/undefined': { type: 'admin', raw: {} as any },
  'uses field.max is truthy value when defined': { type: 'user', raw: {} as any },
  'handles when field.options is truthy is defined': { type: 'admin', raw: {} as any },
  'handles when field.options is truthy is null/undefined (optional chain short-circuits)': {
    type: 'user',
    raw: {} as any,
  },
  'handles case "text"': { type: 'admin', raw: {} as any },
  'handles default/unmatched case (cases: "text", "textarea", "select", ...)': {
    type: 'user',
    raw: {} as any,
  },
  'handles type = "HARDWARE"': { type: 'HARDWARE', raw: {} as any },
  'handles type = "SOFTWARE"': { type: 'SOFTWARE', raw: {} as any },
  'handles type = "ACCESS_ACCOUNT"': { type: 'ACCESS_ACCOUNT', raw: {} as any },
  'handles type = "CONSULTATION"': { type: 'CONSULTATION', raw: {} as any },
  'handles type = "NETWORK_WORKPLACE"': { type: 'NETWORK_WORKPLACE', raw: {} as any },
};

export const describeDetailsMocks = {
  'handles primary role': { type: 'admin', details: {} as any },
  'handles default role': { type: 'user', details: {} as any },
  'handles when raw === undefined || raw === null || raw === ""': {
    type: 'admin',
    details: {} as any,
  },
  'handles when condition is not met': { type: 'user', details: {} as any },
  'returns correctly when details && typeof details === "object"': {
    type: 'admin',
    details: {} as any,
  },
  'returns fallback when condition is not met': { type: 'user', details: {} as any },
  'returns correctly when field.kind === "select"': { type: 'admin', details: {} as any },
  'handles case when raw === undefined || raw === null': { type: 'admin', details: {} as any },
  'handles case when condition is not met': { type: 'user', details: {} as any },
  'uses fallback when field.options?.find((o) => o.value === text)?.label is null/undefined': {
    type: 'admin',
    details: {} as any,
  },
  'uses field.options?.find((o) => o.value === text)?.label value when defined': {
    type: 'user',
    details: {} as any,
  },
  'handles when field.options?.find((o) => o.value === text) is defined': {
    type: 'admin',
    details: {} as any,
  },
  'handles when field.options?.find((o) => o.value === text) is null/undefined (optional chain short-circuits)':
    { type: 'user', details: {} as any },
  'handles when field.options is truthy is defined': { type: 'admin', details: {} as any },
  'handles when field.options is truthy is null/undefined (optional chain short-circuits)': {
    type: 'user',
    details: {} as any,
  },
  'handles type = "HARDWARE"': { type: 'HARDWARE', details: {} as any },
  'handles type = "SOFTWARE"': { type: 'SOFTWARE', details: {} as any },
  'handles type = "ACCESS_ACCOUNT"': { type: 'ACCESS_ACCOUNT', details: {} as any },
  'handles type = "CONSULTATION"': { type: 'CONSULTATION', details: {} as any },
  'handles type = "NETWORK_WORKPLACE"': { type: 'NETWORK_WORKPLACE', details: {} as any },
};
