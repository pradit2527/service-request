// Auto-generated mock data for src/lib/sla.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

import { mockCalendar, mockSlaSubject } from './../__shared__/types.mock';

export const isSlaTierMocks = {
  'handles default case': { value: {} as any },
  'handles truthy condition': { value: {} as any },
  'handles falsy condition': { value: {} as any },
  'handles case when typeof value === "string" && (SLA_TIERS as readonly...': { value: {} as any },
  'handles case when condition is not met': { value: {} as any },
};

export const classifyTierMocks = {
  'handles primary role': { type: 'admin', details: {} as any },
  'handles default role': { type: 'user', details: {} as any },
  'guards against invalid input (details.licenseType === "need-purchase")': {
    type: 'admin',
    details: {} as any,
  },
  'proceeds with valid input': { type: 'user', details: {} as any },
  'guards against invalid input (details.action === "reset" || details.action === "revoke")': {
    type: 'admin',
    details: {} as any,
  },
  'guards against invalid input (details.action === "grant" && details.system ===...)': {
    type: 'admin',
    details: {} as any,
  },
  'guards against invalid input (details.service === "desk-move")': {
    type: 'admin',
    details: {} as any,
  },
  'returns correctly when details.itemType === "font"': { type: 'admin', details: {} as any },
  'returns fallback when condition is not met': { type: 'user', details: {} as any },
  'handles case "HARDWARE"': { type: 'admin', details: {} as any },
  'handles default/unmatched case (cases: "HARDWARE", "SOFTWARE", "ACCESS_ACCOUNT", ...)': {
    type: 'user',
    details: {} as any,
  },
  'handles type = "HARDWARE"': { type: 'HARDWARE', details: {} as any },
  'handles type = "SOFTWARE"': { type: 'SOFTWARE', details: {} as any },
  'handles type = "ACCESS_ACCOUNT"': { type: 'ACCESS_ACCOUNT', details: {} as any },
  'handles type = "CONSULTATION"': { type: 'CONSULTATION', details: {} as any },
  'handles type = "NETWORK_WORKPLACE"': { type: 'NETWORK_WORKPLACE', details: {} as any },
};

export const businessMinutesBetweenMocks = {
  'handles current timestamp': { from: new Date(), to: new Date(), cal: mockCalendar() },
  'handles past date (24h ago)': {
    from: new Date(Date.now() - 86400000),
    to: new Date(Date.now() - 86400000),
    cal: mockCalendar(),
  },
  'handles future date (7 days)': {
    from: new Date(Date.now() + 7 * 86400000),
    to: new Date(Date.now() + 7 * 86400000),
    cal: mockCalendar(),
  },
  'handles epoch start': { from: new Date(0), to: new Date(0), cal: mockCalendar() },
  'guards against invalid input (to.getTime() < from.getTime())': {
    from: new Date(),
    to: new Date(),
    cal: mockCalendar(),
  },
  'proceeds with valid input': {
    from: new Date(Date.now() - 86400000),
    to: new Date(Date.now() - 86400000),
    cal: mockCalendar(),
  },
  'handles when !isWorkingDay(day, cal)': { from: new Date(), to: new Date(), cal: mockCalendar() },
  'handles when condition is not met': {
    from: new Date(Date.now() - 86400000),
    to: new Date(Date.now() - 86400000),
    cal: mockCalendar(),
  },
  'handles when hi > lo': { from: new Date(), to: new Date(), cal: mockCalendar() },
  'handles optional params omitted': { from: new Date(), to: new Date(), cal: mockCalendar() },
};

export const addBusinessMinutesMocks = {
  'handles current timestamp': { start: new Date(), minutes: 100, cal: mockCalendar() },
  'handles past date (24h ago)': {
    start: new Date(Date.now() - 86400000),
    minutes: Number.MAX_SAFE_INTEGER,
    cal: mockCalendar(),
  },
  'handles future date (7 days)': {
    start: new Date(Date.now() + 7 * 86400000),
    minutes: Number.MAX_SAFE_INTEGER,
    cal: mockCalendar(),
  },
  'handles epoch start': {
    start: new Date(0),
    minutes: Number.MAX_SAFE_INTEGER,
    cal: mockCalendar(),
  },
  'throws Error': { start: new Date(0), minutes: Number.MAX_SAFE_INTEGER, cal: mockCalendar() },
  'guards against invalid input (minutes <= 0)': {
    start: new Date(),
    minutes: 0,
    cal: mockCalendar(),
  },
  'proceeds with valid input': {
    start: new Date(Date.now() - 86400000),
    minutes: Number.MAX_SAFE_INTEGER,
    cal: mockCalendar(),
  },
  'handles when !isWorkingDay(day, cal)': { start: new Date(), minutes: 100, cal: mockCalendar() },
  'handles when condition is not met': {
    start: new Date(Date.now() - 86400000),
    minutes: Number.MAX_SAFE_INTEGER,
    cal: mockCalendar(),
  },
  'handles when begin >= finish': { start: new Date(), minutes: 100, cal: mockCalendar() },
  'guards against invalid input (remaining <= finish - begin)': {
    start: new Date(),
    minutes: 100,
    cal: mockCalendar(),
  },
  'handles optional params omitted': { start: new Date(), minutes: 100, cal: mockCalendar() },
};

export const addBusinessDaysMocks = {
  'handles valid input': { fromDate: 'test-string-value', days: 100, cal: mockCalendar() },
  'handles empty string': { fromDate: '', days: -50, cal: mockCalendar() },
  'handles special characters': { fromDate: "O'Brien & Sons <LLC>", days: 0, cal: mockCalendar() },
  'handles whitespace-only input': {
    fromDate: '   ',
    days: Number.MAX_SAFE_INTEGER,
    cal: mockCalendar(),
  },
  'handles when isWorkingDay(day, cal)': {
    fromDate: 'test-string-value',
    days: 100,
    cal: mockCalendar(),
  },
  'handles when condition is not met': { fromDate: '', days: -50, cal: mockCalendar() },
  'handles optional params omitted': {
    fromDate: 'test-string-value',
    days: 100,
    cal: mockCalendar(),
  },
};

export const earliestNeededByMocks = {
  'handles primary role': { tier: 'admin', today: 'test-string-value', cal: mockCalendar() },
  'handles default role': { tier: 'user', today: '', cal: mockCalendar() },
  'handles tier = "HARDWARE"': {
    tier: 'HARDWARE',
    today: 'test-string-value',
    cal: mockCalendar(),
  },
  'handles tier = "STANDARD"': {
    tier: 'STANDARD',
    today: 'test-string-value',
    cal: mockCalendar(),
  },
  'handles tier = "PROVISIONING"': {
    tier: 'PROVISIONING',
    today: 'test-string-value',
    cal: mockCalendar(),
  },
  'handles tier = "COMPLEX"': { tier: 'COMPLEX', today: 'test-string-value', cal: mockCalendar() },
  'handles optional params omitted': {
    tier: 'admin',
    today: 'test-string-value',
    cal: mockCalendar(),
  },
};

export const dueDatesMocks = {
  'handles primary role': {
    tier: 'admin',
    createdAt: new Date('2025-06-15T10:30:00Z'),
    pausedMinutes: 100,
    cal: mockCalendar(),
  },
  'handles default role': {
    tier: 'user',
    createdAt: new Date('1970-01-01T00:00:00Z'),
    pausedMinutes: -50,
    cal: mockCalendar(),
  },
  'handles tier = "HARDWARE"': {
    tier: 'HARDWARE',
    createdAt: new Date('2025-06-15T10:30:00Z'),
    pausedMinutes: 100,
    cal: mockCalendar(),
  },
  'handles tier = "STANDARD"': {
    tier: 'STANDARD',
    createdAt: new Date('2025-06-15T10:30:00Z'),
    pausedMinutes: 100,
    cal: mockCalendar(),
  },
  'handles tier = "PROVISIONING"': {
    tier: 'PROVISIONING',
    createdAt: new Date('2025-06-15T10:30:00Z'),
    pausedMinutes: 100,
    cal: mockCalendar(),
  },
  'handles tier = "COMPLEX"': {
    tier: 'COMPLEX',
    createdAt: new Date('2025-06-15T10:30:00Z'),
    pausedMinutes: 100,
    cal: mockCalendar(),
  },
  'handles optional params omitted': {
    tier: 'admin',
    createdAt: new Date('2025-06-15T10:30:00Z'),
    pausedMinutes: undefined,
    cal: mockCalendar(),
  },
};

export const slaPatchForStatusChangeMocks = {
  'handles valid { tier: slatier; createdat: date; pausedat: date': {
    input: { id: 1, name: 'Test { tier: slatier; createdat: date; pausedat: date' } as any,
  },
  'handles minimal { tier: slatier; createdat: date; pausedat: date': {
    input: {} as any /* minimal { tier: slatier; createdat: date; pausedat: date */,
  },
  'handles null input': { input: null },
  'handles undefined input': { input: undefined },
  'verifies dependency interactions': {
    input: { id: 1, name: 'Test { tier: slatier; createdat: date; pausedat: date' } as any,
  },
  'guards against invalid input (toPaused && !input.pausedAt)': {
    input: { id: 1, name: 'Test { tier: slatier; createdat: date; pausedat: date' } as any,
  },
  'proceeds with valid input': {
    input: {} as any /* minimal { tier: slatier; createdat: date; pausedat: date */,
  },
  'handles when !toPaused && input.pausedAt': {
    input: { id: 1, name: 'Test { tier: slatier; createdat: date; pausedat: date' } as any,
  },
  'handles when condition is not met': {
    input: {} as any /* minimal { tier: slatier; createdat: date; pausedat: date */,
  },
  'returns correctly when input.firstResponseAt is truthy': {
    input: { id: 1, name: 'Test { tier: slatier; createdat: date; pausedat: date' } as any,
  },
  'returns fallback when input.firstResponseAt is falsy': {
    input: {} as any /* minimal { tier: slatier; createdat: date; pausedat: date */,
  },
  'uses fallback when input.cal is truthy is null/undefined': {
    input: { id: 1, name: 'Test { tier: slatier; createdat: date; pausedat: date' } as any,
  },
  'uses input.cal is truthy value when defined': {
    input: {} as any /* minimal { tier: slatier; createdat: date; pausedat: date */,
  },
};

export const evaluateSlaMocks = {
  'handles valid text': { subject: mockSlaSubject(), now: new Date(), cal: mockCalendar() },
  'handles empty text': {
    subject: mockSlaSubject(),
    now: new Date(Date.now() - 86400000),
    cal: mockCalendar(),
  },
  'guards against invalid input (!subject.responseDueAt || !subject.fulfillmentDueAt)': {
    subject: mockSlaSubject(),
    now: new Date(),
    cal: mockCalendar(),
  },
  'proceeds with valid input': {
    subject: mockSlaSubject(),
    now: new Date(Date.now() - 86400000),
    cal: mockCalendar(),
  },
  'handles when subject.status === "COMPLETED" && subject.closedAt': {
    subject: mockSlaSubject(),
    now: new Date(),
    cal: mockCalendar(),
  },
  'handles when condition is not met': {
    subject: mockSlaSubject(),
    now: new Date(Date.now() - 86400000),
    cal: mockCalendar(),
  },
  'handles when closed is truthy': {
    subject: mockSlaSubject(),
    now: new Date(),
    cal: mockCalendar(),
  },
  'handles when closed is falsy': {
    subject: mockSlaSubject(),
    now: new Date(Date.now() - 86400000),
    cal: mockCalendar(),
  },
  'returns correctly when subject.firstResponseAt is truthy': {
    subject: mockSlaSubject(),
    now: new Date(),
    cal: mockCalendar(),
  },
  'returns fallback when subject.firstResponseAt is falsy': {
    subject: mockSlaSubject(),
    now: new Date(Date.now() - 86400000),
    cal: mockCalendar(),
  },
  'handles optional params omitted': {
    subject: mockSlaSubject(),
    now: undefined,
    cal: mockCalendar(),
  },
};

export const tallyMocks = {
  'handles empty collection': { states: [] as any[] },
  'handles single item': { states: ['item-1'] },
  'handles multiple items': { states: ['alpha', 'beta', 'gamma'] },
  'returns correctly when met + breached > 0': { states: [] as any[] },
  'returns fallback when condition is not met': { states: ['item-1'] },
};

export const startOfMonthBangkokMocks = {
  'handles current timestamp': { now: new Date(), cal: mockCalendar() },
  'handles past date (24h ago)': { now: new Date(Date.now() - 86400000), cal: mockCalendar() },
  'handles future date (7 days)': { now: new Date(Date.now() + 7 * 86400000), cal: mockCalendar() },
  'handles epoch start': { now: new Date(0), cal: mockCalendar() },
  'handles optional params omitted': { now: undefined, cal: mockCalendar() },
};

export const formatBusinessDurationMocks = {
  'handles typical value': { minutes: 100 },
  'handles negative value': { minutes: -50 },
  'handles zero': { minutes: 0 },
  'handles boundary value': { minutes: Number.MAX_SAFE_INTEGER },
  'guards against invalid input (abs < 60)': { minutes: 100 },
  'proceeds with valid input': { minutes: -50 },
  'guards against invalid input (abs < BUSINESS_DAY_MINUTES)': { minutes: 100 },
};
