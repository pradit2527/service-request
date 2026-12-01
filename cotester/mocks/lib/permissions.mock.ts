// Auto-generated mock data for src/lib/permissions.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

import { mockPick, mockRequestRef, mockViewer } from './../__shared__/types.mock';

export const isStaffMocks = {
  'handles valid viewer': { viewer: mockViewer() },
  'handles minimal viewer': { viewer: mockViewer() },
  'handles truthy condition': { viewer: mockViewer() },
  'handles falsy condition': { viewer: mockViewer() },
  'handles case when viewer.role === "IT_STAFF" || viewer.role === "ADMIN"': {
    viewer: mockViewer(),
  },
  'handles case when condition is not met': { viewer: mockViewer() },
};

export const isAdminMocks = {
  'handles valid viewer': { viewer: mockViewer() },
  'handles minimal viewer': { viewer: mockViewer() },
  'handles truthy condition': { viewer: mockViewer() },
  'handles falsy condition': { viewer: mockViewer() },
};

export const isApproverOfMocks = {
  'handles valid viewer': { viewer: mockViewer(), request: mockPick() },
  'handles minimal viewer': { viewer: mockViewer(), request: mockPick() },
  'handles truthy condition': { viewer: mockViewer(), request: mockPick() },
  'handles falsy condition': { viewer: mockViewer(), request: mockPick() },
  'handles case when !!request.approverId && request.approverId === viewer.id': {
    viewer: mockViewer(),
    request: mockPick(),
  },
  'handles case when condition is not met': { viewer: mockViewer(), request: mockPick() },
};

export const canViewRequestMocks = {
  'handles valid viewer': { viewer: mockViewer(), request: mockPick() },
  'handles minimal viewer': { viewer: mockViewer(), request: mockPick() },
  'handles truthy condition': { viewer: mockViewer(), request: mockPick() },
  'handles falsy condition': { viewer: mockViewer(), request: mockPick() },
  'handles case when isStaff(viewer) || request.requesterId === viewer.id': {
    viewer: mockViewer(),
    request: mockPick(),
  },
  'handles case when condition is not met': { viewer: mockViewer(), request: mockPick() },
};

export const canCancelRequestMocks = {
  'handles valid viewer': { viewer: mockViewer(), request: mockRequestRef() },
  'handles minimal viewer': { viewer: mockViewer(), request: mockRequestRef() },
  'handles truthy condition': { viewer: mockViewer(), request: mockRequestRef() },
  'handles falsy condition': { viewer: mockViewer(), request: mockRequestRef() },
  'verifies dependency interactions': { viewer: mockViewer(), request: mockRequestRef() },
};

export const canCommentMocks = {
  'handles valid viewer': { viewer: mockViewer(), request: mockRequestRef() },
  'handles minimal viewer': { viewer: mockViewer(), request: mockRequestRef() },
  'handles truthy condition': { viewer: mockViewer(), request: mockRequestRef() },
  'handles falsy condition': { viewer: mockViewer(), request: mockRequestRef() },
  'verifies dependency interactions': { viewer: mockViewer(), request: mockRequestRef() },
  'guards against invalid input (!canViewRequest(viewer, request))': {
    viewer: mockViewer(),
    request: mockRequestRef(),
  },
  'proceeds with valid input': { viewer: mockViewer(), request: mockRequestRef() },
  'guards against invalid input (isStaff(viewer))': {
    viewer: mockViewer(),
    request: mockRequestRef(),
  },
};

export const canPostInternalNoteMocks = {
  'handles valid viewer': { viewer: mockViewer() },
  'handles minimal viewer': { viewer: mockViewer() },
  'handles truthy condition': { viewer: mockViewer() },
  'handles falsy condition': { viewer: mockViewer() },
};

export const canDecideAsManagerMocks = {
  'handles valid viewer': { viewer: mockViewer(), request: mockRequestRef() },
  'handles minimal viewer': { viewer: mockViewer(), request: mockRequestRef() },
  'handles truthy condition': { viewer: mockViewer(), request: mockRequestRef() },
  'handles falsy condition': { viewer: mockViewer(), request: mockRequestRef() },
  'handles case when isApproverOf(viewer, request) && request.status ===...': {
    viewer: mockViewer(),
    request: mockRequestRef(),
  },
  'handles case when condition is not met': { viewer: mockViewer(), request: mockRequestRef() },
};

export const allowedStatusChangesMocks = {
  'handles valid viewer': { viewer: mockViewer(), request: mockRequestRef() },
  'handles minimal viewer': { viewer: mockViewer(), request: mockRequestRef() },
  'verifies dependency interactions': { viewer: mockViewer(), request: mockRequestRef() },
  'guards against invalid input (!isStaff(viewer))': {
    viewer: mockViewer(),
    request: mockRequestRef(),
  },
  'proceeds with valid input': { viewer: mockViewer(), request: mockRequestRef() },
  'handles case when request.requesterId === viewer.id && !isAdmin(viewer)': {
    viewer: mockViewer(),
    request: mockRequestRef(),
  },
  'handles case when condition is not met': { viewer: mockViewer(), request: mockRequestRef() },
  'handles case when own && DECISION_STATUSES.includes(to)': {
    viewer: mockViewer(),
    request: mockRequestRef(),
  },
};
