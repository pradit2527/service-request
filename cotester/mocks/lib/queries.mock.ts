// Auto-generated mock data for src/lib/queries.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

import { mockListFilters, mockViewer } from './../__shared__/types.mock';

export const listRequestsMocks = {
  'handles valid viewer': { viewer: mockViewer(), filters: mockListFilters() },
  'handles minimal viewer': { viewer: mockViewer(), filters: mockListFilters() },
  'handles rejection gracefully': { viewer: mockViewer(), filters: mockListFilters() },
  'verifies dependency interactions': { viewer: mockViewer(), filters: mockListFilters() },
  'propagates error when dependency fails': { viewer: mockViewer(), filters: mockListFilters() },
  'handles when staff is falsy': { viewer: mockViewer(), filters: mockListFilters() },
  'handles when staff is truthy': { viewer: mockViewer(), filters: mockListFilters() },
  'handles when filters.scope === "assigned"': { viewer: mockViewer(), filters: mockListFilters() },
  'handles when condition is not met': { viewer: mockViewer(), filters: mockListFilters() },
  'handles when filters.scope === "unassigned"': {
    viewer: mockViewer(),
    filters: mockListFilters(),
  },
  'handles when staff && filters.sla === "breached"': {
    viewer: mockViewer(),
    filters: mockListFilters(),
  },
  'handles when filters.status === "OPEN"': { viewer: mockViewer(), filters: mockListFilters() },
  'handles when filters.status is truthy': { viewer: mockViewer(), filters: mockListFilters() },
  'handles when filters.status is falsy': { viewer: mockViewer(), filters: mockListFilters() },
  'handles when filters.type is truthy': { viewer: mockViewer(), filters: mockListFilters() },
  'handles when filters.type is falsy': { viewer: mockViewer(), filters: mockListFilters() },
  'handles when q is truthy': { viewer: mockViewer(), filters: mockListFilters() },
  'handles when q is falsy': { viewer: mockViewer(), filters: mockListFilters() },
  'returns correctly when staff is truthy': { viewer: mockViewer(), filters: mockListFilters() },
  'returns fallback when staff is falsy': { viewer: mockViewer(), filters: mockListFilters() },
  'uses fallback when filters.page is truthy is null/undefined': {
    viewer: mockViewer(),
    filters: mockListFilters(),
  },
  'uses filters.page is truthy value when defined': {
    viewer: mockViewer(),
    filters: mockListFilters(),
  },
  'handles when filters.q is truthy is defined': {
    viewer: mockViewer(),
    filters: mockListFilters(),
  },
  'handles when filters.q is truthy is null/undefined (optional chain short-circuits)': {
    viewer: mockViewer(),
    filters: mockListFilters(),
  },
};

export const getRequestDetailMocks = {
  'handles valid viewer': { viewer: mockViewer(), id: 1 },
  'handles minimal viewer': { viewer: mockViewer(), id: 0 },
  'handles rejection gracefully': { viewer: mockViewer(), id: 1 },
  'verifies dependency interactions': { viewer: mockViewer(), id: 1 },
  'propagates error when dependency fails': { viewer: mockViewer(), id: 1 },
  'guards against invalid input (!request || !canViewRequest(viewer, request))': {
    viewer: mockViewer(),
    id: 1,
  },
  'proceeds with valid input': { viewer: mockViewer(), id: 0 },
  'returns correctly when staff is truthy': { viewer: mockViewer(), id: 1 },
  'returns fallback when staff is falsy': { viewer: mockViewer(), id: 0 },
};

export const listAssignableStaffMocks = {
  'handles default case': {},
  'verifies dependency interactions': {},
};

export const listApproversMocks = {
  'handles valid ID': { excludeUserId: 1 },
  'handles zero ID': { excludeUserId: 0 },
  'handles negative ID': { excludeUserId: -1 },
  'verifies dependency interactions': { excludeUserId: 1 },
};

export const listPendingApprovalsMocks = {
  'handles valid ID': { userId: 1 },
  'handles zero ID': { userId: 0 },
  'handles negative ID': { userId: -1 },
  'verifies dependency interactions': { userId: 1 },
};

export const countPendingApprovalsMocks = {
  'handles valid ID': { userId: 1 },
  'handles zero ID': { userId: 0 },
  'handles negative ID': { userId: -1 },
  'verifies dependency interactions': { userId: 1 },
};

export const getEmployeeDashboardMocks = {
  'handles valid viewer': { viewer: mockViewer() },
  'handles minimal viewer': { viewer: mockViewer() },
  'handles rejection gracefully': { viewer: mockViewer() },
  'verifies dependency interactions': { viewer: mockViewer() },
  'propagates error when dependency fails': { viewer: mockViewer() },
};

export const getStaffDashboardMocks = {
  'handles valid viewer': { viewer: mockViewer() },
  'handles minimal viewer': { viewer: mockViewer() },
  'handles rejection gracefully': { viewer: mockViewer() },
  'verifies dependency interactions': { viewer: mockViewer() },
  'propagates error when dependency fails': { viewer: mockViewer() },
};

export const getSlaOverviewMocks = {
  'handles current timestamp': { now: new Date() },
  'handles past date (24h ago)': { now: new Date(Date.now() - 86400000) },
  'handles future date (7 days)': { now: new Date(Date.now() + 7 * 86400000) },
  'handles epoch start': { now: new Date(0) },
  'handles rejection gracefully': { now: new Date() },
  'verifies dependency interactions': { now: new Date() },
  'propagates error when dependency fails': { now: new Date() },
  'handles when clocks.some((c) => c.state === "breached")': { now: new Date() },
  'handles when condition is not met': { now: new Date(Date.now() - 86400000) },
  'handles when clocks.some((c) => c.state === "paused")': { now: new Date() },
  'handles when clocks.some((c) => c.state === "running" &&...': { now: new Date() },
  'handles case when c.state === "running" && (c.percentUsed ?? 0) >= 0.8': { now: new Date() },
  'handles case when condition is not met': { now: new Date(Date.now() - 86400000) },
  'uses fallback when c.percentUsed is truthy is null/undefined': { now: new Date() },
  'uses c.percentUsed is truthy value when defined': { now: new Date(Date.now() - 86400000) },
  'handles optional params omitted': { now: undefined },
};

export const searchArticlesMocks = {
  'handles valid viewer': {
    viewer: mockViewer(),
    params: { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
  },
  'handles minimal viewer': {
    viewer: mockViewer(),
    params: {} as any /* minimal { q?: string; category?: string; } */,
  },
  'handles rejection gracefully': {
    viewer: mockViewer(),
    params: { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
  },
  'verifies dependency interactions': {
    viewer: mockViewer(),
    params: { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
  },
  'propagates error when dependency fails': {
    viewer: mockViewer(),
    params: { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
  },
  'handles when !isStaff(viewer)': {
    viewer: mockViewer(),
    params: { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
  },
  'handles when condition is not met': {
    viewer: mockViewer(),
    params: {} as any /* minimal { q?: string; category?: string; } */,
  },
  'handles when params.category && isKbCategory(params.category)': {
    viewer: mockViewer(),
    params: { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
  },
  'uses fallback when params.q is truthy is null/undefined': {
    viewer: mockViewer(),
    params: { id: 1, name: 'Test { q?: string; category?: string; }' } as any,
  },
  'uses params.q is truthy value when defined': {
    viewer: mockViewer(),
    params: {} as any /* minimal { q?: string; category?: string; } */,
  },
};

export const getArticleMocks = {
  'handles valid viewer': { viewer: mockViewer(), id: 1 },
  'handles minimal viewer': { viewer: mockViewer(), id: 0 },
  'handles rejection gracefully': { viewer: mockViewer(), id: 1 },
  'verifies dependency interactions': { viewer: mockViewer(), id: 1 },
  'propagates error when dependency fails': { viewer: mockViewer(), id: 1 },
  'guards against invalid input (!article || (!article.isPublished && !isStaff(viewer)))': {
    viewer: mockViewer(),
    id: 1,
  },
  'proceeds with valid input': { viewer: mockViewer(), id: 0 },
  'handles case when !article.isPublished && !isStaff(viewer)': { viewer: mockViewer(), id: 1 },
  'handles case when condition is not met': { viewer: mockViewer(), id: 0 },
};
