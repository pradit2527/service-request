// Auto-generated mock data for src/proxy.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

import { mockNextRequest } from './__shared__/types.mock';

export const proxyMocks = {
  'handles valid nextrequest': { request: mockNextRequest() },
  'handles minimal nextrequest': { request: mockNextRequest() },
  'handles rejection gracefully': { request: mockNextRequest() },
  'verifies dependency interactions': { request: mockNextRequest() },
  'propagates error when dependency fails': { request: mockNextRequest() },
  'guards against invalid input (session is truthy)': { request: mockNextRequest() },
  'proceeds with valid input': { request: mockNextRequest() },
  'handles when target !== "/"': { request: mockNextRequest() },
  'handles when condition is not met': { request: mockNextRequest() },
  'handles when request.cookies.get(SESSION_COOKIE) is defined': { request: mockNextRequest() },
  'handles when request.cookies.get(SESSION_COOKIE) is null/undefined (optional chain short-circuits)':
    { request: mockNextRequest() },
};
