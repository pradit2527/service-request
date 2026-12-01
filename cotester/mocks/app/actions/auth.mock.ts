// Auto-generated mock data for src/app/actions/auth.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

import { mockFormData } from './../../__shared__/types.mock';

export const logoutMocks = {
  'handles default case': {},
  'handles rejection gracefully': {},
  'verifies dependency interactions': {},
  'propagates error when dependency fails': {},
};

export const devLoginMocks = {
  'handles valid formdata': { formData: mockFormData() },
  'handles minimal formdata': { formData: mockFormData() },
  'handles rejection gracefully': { formData: mockFormData() },
  'verifies dependency interactions': { formData: mockFormData() },
  'propagates error when dependency fails': { formData: mockFormData() },
  'handles when !devLoginEnabled()': { formData: mockFormData() },
  'handles when condition is not met': { formData: mockFormData() },
  'handles when user is falsy': { formData: mockFormData() },
  'handles when user is truthy': { formData: mockFormData() },
  'uses fallback when formData.get("userId") is null/undefined': { formData: mockFormData() },
  'uses formData.get("userId") value when defined': { formData: mockFormData() },
};
