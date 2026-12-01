// Auto-generated mock data for src/lib/users.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

import { mockGoogleProfile } from './../__shared__/types.mock';

export const signInGoogleUserMocks = {
  'handles valid path': { profile: mockGoogleProfile() },
  'handles empty path': { profile: mockGoogleProfile() },
  'handles rejection gracefully': { profile: mockGoogleProfile() },
  'verifies dependency interactions': { profile: mockGoogleProfile() },
  'propagates error when dependency fails': { profile: mockGoogleProfile() },
  'handles when existing is truthy': { profile: mockGoogleProfile() },
  'handles when existing is falsy': { profile: mockGoogleProfile() },
  'handles null/undefined (existing.isActive is falsy)': { profile: mockGoogleProfile() },
  'proceeds when value exists': { profile: mockGoogleProfile() },
  'guards against invalid input (existing.googleSub && existing.googleSub !== profile.sub)': {
    profile: mockGoogleProfile(),
  },
  'proceeds with valid input': { profile: mockGoogleProfile() },
  'returns correctly when isAdminEmail is truthy': { profile: mockGoogleProfile() },
  'returns fallback when isAdminEmail is falsy': { profile: mockGoogleProfile() },
  'returns correctly when itStaffEmails().includes(email)': { profile: mockGoogleProfile() },
  'returns fallback when condition is not met': { profile: mockGoogleProfile() },
};
