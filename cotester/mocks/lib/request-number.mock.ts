// Auto-generated mock data for src/lib/request-number.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

export const counterKeyMocks = {
  'handles typical value': { year: 100 },
  'handles negative value': { year: -50 },
  'handles zero': { year: 0 },
  'handles boundary value': { year: Number.MAX_SAFE_INTEGER },
};

export const formatRequestNoMocks = {
  'handles typical value': { year: 100, sequence: 100 },
  'handles negative value': { year: -50, sequence: -50 },
  'handles zero': { year: 0, sequence: 0 },
  'handles boundary value': { year: Number.MAX_SAFE_INTEGER, sequence: Number.MAX_SAFE_INTEGER },
};

export const currentYearBangkokMocks = {
  'handles current timestamp': { now: new Date() },
  'handles past date (24h ago)': { now: new Date(Date.now() - 86400000) },
  'handles future date (7 days)': { now: new Date(Date.now() + 7 * 86400000) },
  'handles epoch start': { now: new Date(0) },
  'handles optional params omitted': { now: undefined },
};

export const todayBangkokMocks = {
  'handles current timestamp': { now: new Date() },
  'handles past date (24h ago)': { now: new Date(Date.now() - 86400000) },
  'handles future date (7 days)': { now: new Date(Date.now() + 7 * 86400000) },
  'handles epoch start': { now: new Date(0) },
  'handles optional params omitted': { now: undefined },
};
