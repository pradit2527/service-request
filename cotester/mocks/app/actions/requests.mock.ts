// Auto-generated mock data for src/app/actions/requests.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

import { mockActionState, mockFormData } from './../../__shared__/types.mock';

export const createRequestMocks = {
  'handles valid actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'handles minimal actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'handles rejection gracefully': { _prev: mockActionState(), formData: mockFormData() },
  'verifies dependency interactions': { _prev: mockActionState(), formData: mockFormData() },
  'propagates error when dependency fails': { _prev: mockActionState(), formData: mockFormData() },
  'guards against invalid input (!isRequestType(type))': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'proceeds with valid input': { _prev: mockActionState(), formData: mockFormData() },
  'handles when core.success is truthy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when core.success is falsy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when forWhom === "other" && requestedForName.length < 3': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when condition is not met': { _prev: mockActionState(), formData: mockFormData() },
  'handles when fieldErrors.neededBy is falsy': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when fieldErrors.neededBy is truthy': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when valid is falsy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when valid is truthy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when neededBy < earliest': { _prev: mockActionState(), formData: mockFormData() },
  'handles when needsApproval is truthy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when needsApproval is falsy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when approver is falsy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when approver is truthy': { _prev: mockActionState(), formData: mockFormData() },
  'guards against invalid input (!core.success || Object.keys(fieldErrors).length > 0)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns correctly when lead is 0': { _prev: mockActionState(), formData: mockFormData() },
  'returns fallback when lead is not 0': { _prev: mockActionState(), formData: mockFormData() },
  'returns correctly when approverId is truthy': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns fallback when approverId is falsy': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns correctly when forWhom === "other"': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns fallback when condition is not met': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("title") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("title") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("description") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("description") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("neededBy") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("neededBy") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("forWhom") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("forWhom") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("requestedForName") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("requestedForName") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("approverId") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("approverId") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get(`d_${field.name}`) is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get(`d_${field.name}`) value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
};

export const addCommentMocks = {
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
  'guards against invalid input (!request || !canViewRequest(user, request))': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'proceeds with valid input': { _prev: mockActionState(), formData: mockFormData() },
  'guards against invalid input (!canComment(user, request))': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when isStaff(user) && !isInternal && !request.firstResponseAt...': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when condition is not met': { _prev: mockActionState(), formData: mockFormData() },
  'handles when !isInternal && request.requesterId === user.id &&...': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when moved.count === 1': { _prev: mockActionState(), formData: mockFormData() },
  'uses fallback when formData.get("requestId") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("requestId") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("body") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("body") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles case when formData.get("internal") === "on" &&...': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles case when condition is not met': { _prev: mockActionState(), formData: mockFormData() },
  'handles case when isStaff(user) && !isInternal && !request.firstResponseAt': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles case when isStaff(user) && !isInternal': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles case when !isInternal && request.requesterId === user.id': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
};

export const changeStatusMocks = {
  'handles valid actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'handles minimal actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'verifies dependency interactions': { _prev: mockActionState(), formData: mockFormData() },
  'propagates error when dependency fails': { _prev: mockActionState(), formData: mockFormData() },
  'handles null/undefined (parsed.success is falsy)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'proceeds when value exists': { _prev: mockActionState(), formData: mockFormData() },
  'handles null/undefined (request is falsy)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'guards against invalid input (!allowedStatusChanges(user, request).includes(to))': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'proceeds with valid input': { _prev: mockActionState(), formData: mockFormData() },
  'guards against invalid input (NOTE_REQUIRED_STATUSES.includes(to) && !note)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'guards against invalid input (updated.count !== 1)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when autoAssign is truthy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when autoAssign is falsy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when note is truthy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when note is falsy': { _prev: mockActionState(), formData: mockFormData() },
  'guards against invalid input (error instanceof StaleRequestError)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns correctly when CLOSED_STATUSES.includes(to)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns fallback when condition is not met': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns correctly when DECISION_STATUSES.includes(to)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("requestId") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("requestId") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("to") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("to") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("note") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("note") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when request.firstResponseAt is truthy is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses request.firstResponseAt is truthy value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'succeeds without throwing': { _prev: mockActionState(), formData: mockFormData() },
  'handles error thrown inside try block': { _prev: mockActionState(), formData: mockFormData() },
};

export const assignRequestMocks = {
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
  'handles null/undefined (request is falsy)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when assigneeId is truthy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when assigneeId is falsy': { _prev: mockActionState(), formData: mockFormData() },
  'handles null/undefined (assignee is falsy)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'guards against invalid input ((request.assigneeId ?? "") === assigneeId)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'proceeds with valid input': { _prev: mockActionState(), formData: mockFormData() },
  'returns correctly when responds is truthy': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns fallback when responds is falsy': { _prev: mockActionState(), formData: mockFormData() },
  'uses fallback when formData.get("requestId") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("requestId") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("assigneeId") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("assigneeId") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when request.assigneeId is truthy is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses request.assigneeId is truthy value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles case when assigneeId !== "" && !request.firstResponseAt': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles case when condition is not met': { _prev: mockActionState(), formData: mockFormData() },
  'handles case when assigneeId || null': { _prev: mockActionState(), formData: mockFormData() },
  'uses fallback when request.assignee?.name is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses request.assignee?.name value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when request.assignee is truthy is defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when request.assignee is truthy is null/undefined (optional chain short-circuits)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
};

export const reassignApproverMocks = {
  'handles valid actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'handles minimal actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'handles rejection gracefully': { _prev: mockActionState(), formData: mockFormData() },
  'verifies dependency interactions': { _prev: mockActionState(), formData: mockFormData() },
  'propagates error when dependency fails': { _prev: mockActionState(), formData: mockFormData() },
  'handles null/undefined (request is falsy)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'proceeds when value exists': { _prev: mockActionState(), formData: mockFormData() },
  'guards against invalid input (request.status !== "PENDING_APPROVAL")': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'proceeds with valid input': { _prev: mockActionState(), formData: mockFormData() },
  'handles null/undefined (approver is falsy)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("requestId") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("requestId") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("approverId") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("approverId") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when request.approver?.name is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses request.approver?.name value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when request.approver is truthy is defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when request.approver is truthy is null/undefined (optional chain short-circuits)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
};

export const changeSlaTierMocks = {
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
  'handles null/undefined (request is falsy)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'guards against invalid input (CLOSED_STATUSES.includes(request.status))': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'proceeds with valid input': { _prev: mockActionState(), formData: mockFormData() },
  'guards against invalid input (request.slaTier === tier)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns correctly when request.firstResponseAt is truthy': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns fallback when request.firstResponseAt is falsy': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("requestId") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("requestId") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("tier") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("tier") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
};

export const decideByManagerMocks = {
  'handles valid actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'handles minimal actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'verifies dependency interactions': { _prev: mockActionState(), formData: mockFormData() },
  'propagates error when dependency fails': { _prev: mockActionState(), formData: mockFormData() },
  'handles null/undefined (parsed.success is falsy)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'proceeds when value exists': { _prev: mockActionState(), formData: mockFormData() },
  'guards against invalid input (!request || !canViewRequest(user, request))': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'proceeds with valid input': { _prev: mockActionState(), formData: mockFormData() },
  'guards against invalid input (!canDecideAsManager(user, request))': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'guards against invalid input (decision === "reject" && !note)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'guards against invalid input (updated.count !== 1)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'handles when note is truthy': { _prev: mockActionState(), formData: mockFormData() },
  'handles when note is falsy': { _prev: mockActionState(), formData: mockFormData() },
  'guards against invalid input (error instanceof StaleRequestError)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns correctly when decision === "approve"': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns fallback when condition is not met': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'returns correctly when decision === "reject"': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("requestId") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("requestId") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("decision") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("decision") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("note") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("note") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'succeeds without throwing': { _prev: mockActionState(), formData: mockFormData() },
  'handles error thrown inside try block': { _prev: mockActionState(), formData: mockFormData() },
};

export const cancelRequestMocks = {
  'handles valid actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'handles minimal actionstate': { _prev: mockActionState(), formData: mockFormData() },
  'verifies dependency interactions': { _prev: mockActionState(), formData: mockFormData() },
  'propagates error when dependency fails': { _prev: mockActionState(), formData: mockFormData() },
  'guards against invalid input (!request || !canViewRequest(user, request))': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'proceeds with valid input': { _prev: mockActionState(), formData: mockFormData() },
  'guards against invalid input (!canCancelRequest(user, request))': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'guards against invalid input (updated.count !== 1)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'guards against invalid input (error instanceof StaleRequestError)': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses fallback when formData.get("requestId") is null/undefined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'uses formData.get("requestId") value when defined': {
    _prev: mockActionState(),
    formData: mockFormData(),
  },
  'succeeds without throwing': { _prev: mockActionState(), formData: mockFormData() },
  'handles error thrown inside try block': { _prev: mockActionState(), formData: mockFormData() },
};
