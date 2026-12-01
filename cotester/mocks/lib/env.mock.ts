// Auto-generated mock data for src/lib/env.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

export const appUrlMocks = {
  'handles default case': {},
  'uses fallback when process.env.APP_URL is truthy is null/undefined': {},
  'uses process.env.APP_URL is truthy value when defined': {},
};

export const allowedEmailDomainsMocks = {
  'handles default case': {},
};

export const adminEmailsMocks = {
  'handles default case': {},
};

export const itStaffEmailsMocks = {
  'handles default case': {},
};

export const devLoginEnabledMocks = {
  'handles default case': {},
  'handles truthy condition': {},
  'handles falsy condition': {},
  'handles case when process.env.NODE_ENV !== "production" &&...': {},
  'handles case when condition is not met': {},
};

export const googleCredentialsMocks = {
  'handles default case': {},
  'returns correctly when clientId && clientSecret': {},
  'returns fallback when condition is not met': {},
};

export const sessionSecretMocks = {
  'handles default case': {},
  'guards against invalid input (!secret || secret.length < 32)': {},
  'proceeds with valid input': {},
};

export const isAllowedEmailMocks = {
  'handles valid email': { email: 'test@example.com' },
  'handles empty email': { email: '' },
  'handles invalid email': { email: 'not-an-email' },
  'handles truthy condition': { email: 'test@example.com' },
  'handles falsy condition': { email: 'test@example.com' },
  'handles case when !!domain && allowedEmailDomains().includes(domain)': {
    email: 'test@example.com',
  },
  'handles case when condition is not met': { email: '' },
};
