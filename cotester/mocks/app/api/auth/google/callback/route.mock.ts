// Auto-generated mock data for src/app/api/auth/google/callback/route.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

import { mockNextRequest } from './../../../../../__shared__/types.mock';

export const GETMocks = {
  'handles valid nextrequest': { request: mockNextRequest() },
  'handles minimal nextrequest': { request: mockNextRequest() },
  'handles rejection gracefully': { request: mockNextRequest() },
  'verifies dependency interactions': { request: mockNextRequest() },
  'propagates error when dependency fails': { request: mockNextRequest() },
  'guards against invalid input (params.get("error"))': { request: mockNextRequest() },
  'proceeds with valid input': { request: mockNextRequest() },
  'guards against invalid input (!code || !state || !saved || saved.state !== state)': {
    request: mockNextRequest(),
  },
  'guards against invalid input (!isAllowedEmail(profile.email))': { request: mockNextRequest() },
  'handles null/undefined (result.ok is falsy)': { request: mockNextRequest() },
  'proceeds when value exists': { request: mockNextRequest() },
  'handles case when !code || !state || !saved': { request: mockNextRequest() },
  'handles case when condition is not met': { request: mockNextRequest() },
  'handles case when !code || !state': { request: mockNextRequest() },
  'handles when request.cookies.get(OAUTH_COOKIE) is defined': { request: mockNextRequest() },
  'handles when request.cookies.get(OAUTH_COOKIE) is null/undefined (optional chain short-circuits)':
    { request: mockNextRequest() },
  'succeeds without throwing': { request: mockNextRequest() },
  'handles error thrown inside try block': { request: mockNextRequest() },
};
