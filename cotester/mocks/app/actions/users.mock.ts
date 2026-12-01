// Auto-generated mock data for src/app/actions/users.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

import { mockActionState, mockFormData } from './../../__shared__/types.mock';

export const updateUserMocks = {
  'handles valid actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'handles minimal actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'handles rejection gracefully': { _prev: mockActionState(), formData: mockFormData() },
  'verifies dependency interactions': { _prev: mockActionState(), formData: mockFormData() },
  'propagates error when dependency fails': { _prev: mockActionState(), formData: mockFormData() },
  'handles null/undefined (parsed.success is falsy)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'proceeds when value exists': { _prev: mockActionState(), formData: mockFormData() },
  'handles null/undefined (target is falsy)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when userId === admin.id': { _prev: mockActionState(), formData: mockFormData() },
  'handles when condition is not met': { _prev: mockActionState(), formData: mockFormData() },
  'uses fallback when formData.get("userId") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("userId") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("role") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("role") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
};

export const updateProfileMocks = {
  'handles valid actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'handles minimal actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'handles rejection gracefully': { _prev: mockActionState(), formData: mockFormData() },
  'verifies dependency interactions': { _prev: mockActionState(), formData: mockFormData() },
  'propagates error when dependency fails': { _prev: mockActionState(), formData: mockFormData() },
  'handles when parsed.success is falsy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when parsed.success is truthy': { _prev: mockActionState(), formData: mockFormData() },
  'uses fallback when formData.get("department") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("department") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("phone") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("phone") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles case when parsed.data.department || null': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles case when condition is not met': { _prev: mockActionState(), formData: mockFormData() },
  'handles case when parsed.data.phone || null': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
};
