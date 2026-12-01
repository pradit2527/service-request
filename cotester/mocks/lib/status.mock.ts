// Auto-generated mock data for src/lib/status.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

export const isPausedMocks = {
  'handles active status': { status: 'active' },
  'handles pending status': { status: 'pending' },
  'handles inactive status': { status: 'inactive' },
  'handles truthy condition': { status: 'active' },
  'handles falsy condition': { status: 'active' },
  'handles status = "PENDING_APPROVAL"': { status: 'PENDING_APPROVAL' },
  'handles status = "SUBMITTED"': { status: 'SUBMITTED' },
  'handles status = "IN_REVIEW"': { status: 'IN_REVIEW' },
  'handles status = "NEED_INFO"': { status: 'NEED_INFO' },
  'handles status = "ON_HOLD"': { status: 'ON_HOLD' },
};

export const isClosedMocks = {
  'handles active status': { status: 'active' },
  'handles pending status': { status: 'pending' },
  'handles inactive status': { status: 'inactive' },
  'handles truthy condition': { status: 'active' },
  'handles falsy condition': { status: 'active' },
  'handles status = "PENDING_APPROVAL"': { status: 'PENDING_APPROVAL' },
  'handles status = "SUBMITTED"': { status: 'SUBMITTED' },
  'handles status = "IN_REVIEW"': { status: 'IN_REVIEW' },
  'handles status = "NEED_INFO"': { status: 'NEED_INFO' },
  'handles status = "ON_HOLD"': { status: 'ON_HOLD' },
};

export const isValidStatusMocks = {
  'handles default case': { value: {} as any },
  'handles truthy condition': { value: {} as any },
  'handles falsy condition': { value: {} as any },
};

export const staffNextStatusesMocks = {
  'handles valid "pending_approval" | "submitted" | "in_review" | "need_info" | "on_hold" | "approved" | "rejected" | "in_progress" | "completed" | "cancelled"':
    {
      from: {
        id: 1,
        name: 'Test "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"',
      } as any,
    },
  'handles minimal "pending_approval" | "submitted" | "in_review" | "need_info" | "on_hold" | "approved" | "rejected" | "in_progress" | "completed" | "cancelled"':
    {
      from: {} as any /* minimal "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" */,
    },
  'handles from = "PENDING_APPROVAL"': { from: 'PENDING_APPROVAL' },
  'handles from = "SUBMITTED"': { from: 'SUBMITTED' },
  'handles from = "IN_REVIEW"': { from: 'IN_REVIEW' },
  'handles from = "NEED_INFO"': { from: 'NEED_INFO' },
  'handles from = "ON_HOLD"': { from: 'ON_HOLD' },
};

export const getProgressMocks = {
  'handles active status': {
    status: 'active',
    resumeStatus: {
      id: 1,
      name: 'Test "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"',
    } as any,
  },
  'handles pending status': {
    status: 'pending',
    resumeStatus:
      {} as any /* minimal "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" */,
  },
  'handles inactive status': {
    status: 'inactive',
    resumeStatus:
      {} as any /* minimal "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" */,
  },
  'handles when isPaused(status)': {
    status: 'active',
    resumeStatus: {
      id: 1,
      name: 'Test "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"',
    } as any,
  },
  'handles when condition is not met': {
    status: 'pending',
    resumeStatus:
      {} as any /* minimal "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" */,
  },
  'returns correctly when status === "PENDING_APPROVAL"': {
    status: 'active',
    resumeStatus: {
      id: 1,
      name: 'Test "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"',
    } as any,
  },
  'returns fallback when condition is not met': {
    status: 'pending',
    resumeStatus:
      {} as any /* minimal "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" */,
  },
  'returns correctly when resumeStatus && !isPaused(resumeStatus)': {
    status: 'active',
    resumeStatus: {
      id: 1,
      name: 'Test "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"',
    } as any,
  },
  'handles status = "PENDING_APPROVAL"': {
    status: 'PENDING_APPROVAL',
    resumeStatus: {
      id: 1,
      name: 'Test "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"',
    } as any,
  },
  'handles status = "SUBMITTED"': {
    status: 'SUBMITTED',
    resumeStatus: {
      id: 1,
      name: 'Test "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"',
    } as any,
  },
  'handles status = "IN_REVIEW"': {
    status: 'IN_REVIEW',
    resumeStatus: {
      id: 1,
      name: 'Test "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"',
    } as any,
  },
  'handles status = "NEED_INFO"': {
    status: 'NEED_INFO',
    resumeStatus: {
      id: 1,
      name: 'Test "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"',
    } as any,
  },
  'handles status = "ON_HOLD"': {
    status: 'ON_HOLD',
    resumeStatus: {
      id: 1,
      name: 'Test "PENDING_APPROVAL" | "SUBMITTED" | "IN_REVIEW" | "NEED_INFO" | "ON_HOLD" | "APPROVED" | "REJECTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"',
    } as any,
  },
  'handles resumeStatus = "PENDING_APPROVAL"': {
    status: 'active',
    resumeStatus: 'PENDING_APPROVAL',
  },
  'handles resumeStatus = "SUBMITTED"': { status: 'active', resumeStatus: 'SUBMITTED' },
  'handles resumeStatus = "IN_REVIEW"': { status: 'active', resumeStatus: 'IN_REVIEW' },
  'handles resumeStatus = "NEED_INFO"': { status: 'active', resumeStatus: 'NEED_INFO' },
  'handles resumeStatus = "ON_HOLD"': { status: 'active', resumeStatus: 'ON_HOLD' },
  'handles optional params omitted': { status: 'active', resumeStatus: undefined },
};

export const resumeStatusFromMocks = {
  'handles active status': { status: 'active', events: ['item-1', 'item-2', 'item-3'] },
  'handles pending status': { status: 'pending', events: [] as any[] },
  'handles inactive status': { status: 'inactive', events: ['item-1'] },
  'guards against invalid input (!isPaused(status))': {
    status: 'active',
    events: ['item-1', 'item-2', 'item-3'],
  },
  'proceeds with valid input': { status: 'pending', events: [] as any[] },
  'guards against invalid input (status === "PENDING_APPROVAL")': {
    status: 'active',
    events: ['item-1', 'item-2', 'item-3'],
  },
  'guards against invalid input (!entered || !isValidStatus(entered.fromValue))': {
    status: 'active',
    events: ['item-1', 'item-2', 'item-3'],
  },
  'guards against invalid input (current === "PENDING_APPROVAL")': {
    status: 'active',
    events: ['item-1', 'item-2', 'item-3'],
  },
  'returns correctly when isPaused(current)': {
    status: 'active',
    events: ['item-1', 'item-2', 'item-3'],
  },
  'returns fallback when condition is not met': { status: 'pending', events: [] as any[] },
  'handles case when guard < 20 && isPaused(current)': {
    status: 'active',
    events: ['item-1', 'item-2', 'item-3'],
  },
  'handles case when condition is not met': { status: 'pending', events: [] as any[] },
  'handles case when e.action === "STATUS_CHANGED" && e.toValue === current': {
    status: 'active',
    events: ['item-1', 'item-2', 'item-3'],
  },
  'handles status = "PENDING_APPROVAL"': {
    status: 'PENDING_APPROVAL',
    events: ['item-1', 'item-2', 'item-3'],
  },
  'handles status = "SUBMITTED"': { status: 'SUBMITTED', events: ['item-1', 'item-2', 'item-3'] },
  'handles status = "IN_REVIEW"': { status: 'IN_REVIEW', events: ['item-1', 'item-2', 'item-3'] },
  'handles status = "NEED_INFO"': { status: 'NEED_INFO', events: ['item-1', 'item-2', 'item-3'] },
  'handles status = "ON_HOLD"': { status: 'ON_HOLD', events: ['item-1', 'item-2', 'item-3'] },
};
