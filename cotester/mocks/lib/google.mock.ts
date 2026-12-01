// Auto-generated mock data for src/lib/google.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

export const randomTokenMocks = {
  'handles typical value': { bytes: 100 },
  'handles negative value': { bytes: -50 },
  'handles zero': { bytes: 0 },
  'handles boundary value': { bytes: Number.MAX_SAFE_INTEGER },
  'handles optional params omitted': { bytes: undefined },
};

export const pkceChallengeMocks = {
  'handles valid input': { verifier: 'test-string-value' },
  'handles empty string': { verifier: '' },
  'handles special characters': { verifier: "O'Brien & Sons <LLC>" },
  'handles whitespace-only input': { verifier: '   ' },
};

export const buildAuthorizationUrlMocks = {
  'handles valid { state: string; nonce: string; verifier: string; }': {
    params: { id: 1, name: 'Test { state: string; nonce: string; verifier: string; }' } as any,
  },
  'handles minimal { state: string; nonce: string; verifier: string; }': {
    params: {} as any /* minimal { state: string; nonce: string; verifier: string; } */,
  },
  'verifies dependency interactions': {
    params: { id: 1, name: 'Test { state: string; nonce: string; verifier: string; }' } as any,
  },
  'handles null/undefined (creds is falsy)': {
    params: { id: 1, name: 'Test { state: string; nonce: string; verifier: string; }' } as any,
  },
  'proceeds when value exists': {
    params: {} as any /* minimal { state: string; nonce: string; verifier: string; } */,
  },
  'handles when domains.length === 1': {
    params: { id: 1, name: 'Test { state: string; nonce: string; verifier: string; }' } as any,
  },
  'handles when condition is not met': {
    params: {} as any /* minimal { state: string; nonce: string; verifier: string; } */,
  },
};

export const completeSignInMocks = {
  'handles valid { code: string; verifier: string; nonce: string; }': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
  'handles minimal { code: string; verifier: string; nonce: string; }': {
    params: {} as any /* minimal { code: string; verifier: string; nonce: string; } */,
  },
  'verifies dependency interactions': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
  'propagates error when dependency fails': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
  'handles null/undefined (creds is falsy)': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
  'proceeds when value exists': {
    params: {} as any /* minimal { code: string; verifier: string; nonce: string; } */,
  },
  'handles null/undefined (response.ok is falsy)': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
  'handles null/undefined (body.id_token is falsy)': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
  'guards against invalid input (payload.nonce !== params.nonce)': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
  'proceeds with valid input': {
    params: {} as any /* minimal { code: string; verifier: string; nonce: string; } */,
  },
  'guards against invalid input (payload.email_verified is not true)': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
  'guards against invalid input (typeof payload.sub !== "string" || typeof payload.email...)': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
  'guards against invalid input (hostedDomain && !allowedEmailDomains().includes(hostedDom...)': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
  'returns correctly when typeof payload.hd === "string"': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
  'returns fallback when condition is not met': {
    params: {} as any /* minimal { code: string; verifier: string; nonce: string; } */,
  },
  'returns correctly when typeof payload.name === "string" && payload.name': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
  'returns correctly when typeof payload.picture === "string"': {
    params: { id: 1, name: 'Test { code: string; verifier: string; nonce: string; }' } as any,
  },
};
