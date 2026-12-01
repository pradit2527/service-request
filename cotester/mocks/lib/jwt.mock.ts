// Auto-generated mock data for src/lib/jwt.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

import { mockOAuthPayload } from './../__shared__/types.mock';

export const signSessionMocks = {
  'handles valid ID': { userId: 1 },
  'handles zero ID': { userId: 0 },
  'handles negative ID': { userId: -1 },
  'handles rejection gracefully': { userId: 1 },
};

export const verifySessionTokenMocks = {
  'handles valid token': { token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIn0.abc' },
  'handles empty token': { token: '' },
  'handles rejection gracefully': {
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIn0.abc',
  },
  'returns correctly when payload && typeof payload.sub === "string"': {
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIn0.abc',
  },
  'returns fallback when condition is not met': { token: '' },
};

export const signOAuthStateMocks = {
  'handles valid oauthpayload': { payload: mockOAuthPayload() },
  'handles minimal oauthpayload': { payload: mockOAuthPayload() },
  'handles rejection gracefully': { payload: mockOAuthPayload() },
};

export const verifyOAuthStateMocks = {
  'handles valid token': { token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIn0.abc' },
  'handles empty token': { token: '' },
  'handles rejection gracefully': {
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIn0.abc',
  },
  'guards against invalid input (p &&\n    typeof p.state === "string" &&\n    typeof...)': {
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIn0.abc',
  },
  'proceeds with valid input': { token: '' },
  'handles case when p &&\n    typeof p.state === "string" &&\n    typeof...': {
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIn0.abc',
  },
  'handles case when condition is not met': { token: '' },
  'handles case when p &&\n    typeof p.state === "string"': {
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIn0.abc',
  },
};
