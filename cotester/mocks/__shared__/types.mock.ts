// CoTester shared mock registry — auto-generated. You may edit factory bodies.
// New types are appended; existing entries are never overwritten.

export const mockFormData = (): any => ({ id: 1, name: 'Test FormData' } as any);

export const mockOAuthPayload = (): any => ({ state: 'active', verifier: 'test-value', nonce: 'test-value', next: 'test-value' });

export const mockNextRequest = (): any => ({ body: {}, headers: { 'Content-Type': 'application/json' }, method: 'GET' } as any);

export const mockActionState = (): any => ({ ok: true, error: 'test-value', fieldErrors: {} as any /* Record<string, string> */ });

export const mockViewer = (): any => ({ id: 1, role: 'admin' });

export const mockPick = (): any => ({ id: 1, name: 'Test Pick' } as any);

export const mockRequestRef = (): any => ({ requesterId: 1, status: 'active' });

export const mockListFilters = (): any => ({ q: 'test-value', status: 'active', type: 'admin', scope: 'assigned', page: 42 });

export const mockGoogleProfile = (): any => ({ sub: 'test-value', email: 'test@example.com', name: 'John Doe', picture: 'test-value' });

export const mockCalendar = (): any => ({ utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() });

export const mockSlaSubject = (): any => ({ slaTier: 'STANDARD', status: 'active', createdAt: new Date('2025-06-15T10:30:00Z'), firstResponseAt: new Date(Date.now() - 86400000) /* past date — 24h ago */, responseDueAt: new Date(Date.now() - 86400000) /* past date — 24h ago */, fulfillmentDueAt: new Date(Date.now() - 86400000) /* past date — 24h ago */, closedAt: new Date(Date.now() - 86400000) /* past date — 24h ago */, slaPausedAt: new Date(Date.now() - 86400000) /* past date — 24h ago */ });
