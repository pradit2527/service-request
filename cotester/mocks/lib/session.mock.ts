// Auto-generated mock data for src/lib/session.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

export const sessionCookieOptionsMocks = {
  'handles default case': {},
  'verifies dependency interactions': {},
};

export const createSessionMocks = {
  'handles valid ID': { userId: 1 },
  'handles zero ID': { userId: 0 },
  'handles negative ID': { userId: -1 },
  'handles rejection gracefully': { userId: 1 },
  'verifies dependency interactions': { userId: 1 },
  'propagates error when dependency fails': { userId: 1 },
};

export const deleteSessionMocks = {
  'handles default case': {},
  'handles rejection gracefully': {},
  'verifies dependency interactions': {},
  'propagates error when dependency fails': {},
};
