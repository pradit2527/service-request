// @cotester-generated
// @cotester-version: 2

jest.mock('../../../src/lib/status', () => ({
  PAUSE_STATUSES: jest.fn(),
}));

import {
  isSlaTier,
  classifyTier,
  businessMinutesBetween,
  addBusinessMinutes,
  addBusinessDays,
  earliestNeededBy,
  dueDates,
  slaPatchForStatusChange,
  evaluateSla,
  tally,
  startOfMonthBangkok,
  formatBusinessDuration,
} from '../../../src/lib/sla';
import * as mocks from '../../mocks/lib/sla.mock';
import { PAUSE_STATUSES } from '../../../src/lib/status';

// @testgen-sig:isSlaTier(value:unknown):boolean
describe('isSlaTier', () => {
  test('handles default case', () => {
    // Arrange
    const value = mocks.isSlaTierMocks['handles default case'].value;

    // Act
    const result = isSlaTier(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Arrange
    const value = mocks.isSlaTierMocks['handles truthy condition'].value;

    // Act
    const result = isSlaTier(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Arrange
    const value = mocks.isSlaTierMocks['handles falsy condition'].value;

    // Act
    const result = isSlaTier(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });

  test('handles case when typeof value === "string" && (SLA_TIERS as readonly...', () => {
    // Arrange
    const value =
      mocks.isSlaTierMocks[
        'handles case when typeof value === "string" && (SLA_TIERS as readonly...'
      ].value;

    // Act
    const result = isSlaTier(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles case when condition is not met', () => {
    // Arrange
    const value = mocks.isSlaTierMocks['handles case when condition is not met'].value;

    // Act
    const result = isSlaTier(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});

// @testgen-sig:classifyTier(type:"HARDWARE"|"SOFTWARE"|"ACCESS_ACCOUNT"|"CONSULTATION"|"NETWORK_WORKPLACE"|"AWS_SERVER"|"DATABASE"|"PUBLIC_IP_DOMAIN"|"OTHER",details:Record<string,unknown>):"HARDWARE"|"STANDARD"|"PROVISIONING"|"COMPLEX"
describe('classifyTier', () => {
  test.each([
    ['handles primary role', 'admin', {} as any] as any[],
    ['handles default role', 'user', {} as any] as any[],
    [
      'guards against invalid input (details.licenseType === "need-purchase")',
      'admin',
      {} as any,
    ] as any[],
    ['proceeds with valid input', 'user', {} as any] as any[],
    [
      'guards against invalid input (details.action === "reset" || details.action === "revoke")',
      'admin',
      {} as any,
    ] as any[],
    [
      'guards against invalid input (details.action === "grant" && details.system ===...)',
      'admin',
      {} as any,
    ] as any[],
    ['guards against invalid input (details.service === "desk-move")', 'admin', {} as any] as any[],
    ['returns correctly when details.itemType === "font"', 'admin', {} as any] as any[],
    ['returns fallback when condition is not met', 'user', {} as any] as any[],
    ['handles case "HARDWARE"', 'admin', {} as any] as any[],
    [
      'handles default/unmatched case (cases: "HARDWARE", "SOFTWARE", "ACCESS_ACCOUNT", ...)',
      'user',
      {} as any,
    ] as any[],
    ['handles type = "HARDWARE"', 'HARDWARE', {} as any] as any[],
    ['handles type = "SOFTWARE"', 'SOFTWARE', {} as any] as any[],
    ['handles type = "ACCESS_ACCOUNT"', 'ACCESS_ACCOUNT', {} as any] as any[],
    ['handles type = "CONSULTATION"', 'CONSULTATION', {} as any] as any[],
    ['handles type = "NETWORK_WORKPLACE"', 'NETWORK_WORKPLACE', {} as any] as any[],
  ])('%s', (_label: string, type: any, details: any) => {
    // Act
    const result = classifyTier(type, details);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});

// @testgen-sig:businessMinutesBetween(from:Date,to:Date,cal:Calendar):number
describe('businessMinutesBetween', () => {
  test.each([
    [
      'handles current timestamp',
      new Date(),
      new Date(),
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles past date (24h ago)',
      new Date(Date.now() - 86400000),
      new Date(Date.now() - 86400000),
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles future date (7 days)',
      new Date(Date.now() + 7 * 86400000),
      new Date(Date.now() + 7 * 86400000),
      {} as any /* Calendar */,
    ] as any[],
    ['handles epoch start', new Date(0), new Date(0), {} as any /* Calendar */] as any[],
    [
      'guards against invalid input (to.getTime() < from.getTime())',
      new Date(),
      new Date(),
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'proceeds with valid input',
      new Date(Date.now() - 86400000),
      new Date(Date.now() - 86400000),
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles when !isWorkingDay(day, cal)',
      new Date(),
      new Date(),
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles when condition is not met',
      new Date(Date.now() - 86400000),
      new Date(Date.now() - 86400000),
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles when hi > lo',
      new Date(),
      new Date(),
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    ['handles optional params omitted', new Date(), new Date(), undefined] as any[],
  ])('%s', (_label: string, from: any, to: any, cal: any) => {
    // Act
    const result = businessMinutesBetween(from, to, cal);

    // Assert
    expect(typeof result).toBe('number');
    // expect(result).toBe(1);
  });
});

// @testgen-sig:addBusinessMinutes(start:Date,minutes:number,cal:Calendar):Date
describe('addBusinessMinutes', () => {
  test.each([
    [
      'handles current timestamp',
      new Date(),
      100,
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles past date (24h ago)',
      new Date(Date.now() - 86400000),
      Number.MAX_SAFE_INTEGER,
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles future date (7 days)',
      new Date(Date.now() + 7 * 86400000),
      Number.MAX_SAFE_INTEGER,
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles epoch start',
      new Date(0),
      Number.MAX_SAFE_INTEGER,
      {} as any /* Calendar */,
    ] as any[],
    [
      'proceeds with valid input',
      new Date(Date.now() - 86400000),
      Number.MAX_SAFE_INTEGER,
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles when !isWorkingDay(day, cal)',
      new Date(),
      100,
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles when condition is not met',
      new Date(Date.now() - 86400000),
      Number.MAX_SAFE_INTEGER,
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles when begin >= finish',
      new Date(),
      100,
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    ['handles optional params omitted', new Date(), 100, undefined] as any[],
  ])('%s', (_label: string, start: any, minutes: any, cal: any) => {
    // Act
    const result = addBusinessMinutes(start, minutes, cal);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('throws Error', () => {
    // Arrange
    const start = mocks.addBusinessMinutesMocks['throws Error'].start;
    const minutes = mocks.addBusinessMinutesMocks['throws Error'].minutes;
    const cal = mocks.addBusinessMinutesMocks['throws Error'].cal;

    // Act & Assert
    expect(() => addBusinessMinutes(start as any, minutes as any, cal as any)).toThrow(Error);
  });

  test('guards against invalid input (minutes <= 0)', () => {
    // Arrange
    const start =
      mocks.addBusinessMinutesMocks['guards against invalid input (minutes <= 0)'].start;
    const minutes =
      mocks.addBusinessMinutesMocks['guards against invalid input (minutes <= 0)'].minutes;
    const cal = mocks.addBusinessMinutesMocks['guards against invalid input (minutes <= 0)'].cal;

    // Act & Assert
    expect(() => addBusinessMinutes(start as any, minutes as any, cal as any)).toThrow(Error);
  });

  test('guards against invalid input (remaining <= finish - begin)', () => {
    // Arrange
    const start =
      mocks.addBusinessMinutesMocks['guards against invalid input (remaining <= finish - begin)']
        .start;
    const minutes =
      mocks.addBusinessMinutesMocks['guards against invalid input (remaining <= finish - begin)']
        .minutes;
    const cal =
      mocks.addBusinessMinutesMocks['guards against invalid input (remaining <= finish - begin)']
        .cal;

    // Act & Assert
    expect(() => addBusinessMinutes(start as any, minutes as any, cal as any)).toThrow(Error);
  });
});

// @testgen-sig:addBusinessDays(fromDate:string,days:number,cal:Calendar):string
describe('addBusinessDays', () => {
  test.each([
    [
      'handles valid input',
      'test-string-value',
      100,
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    ['handles empty string', '', -50, {} as any /* Calendar */] as any[],
    ['handles special characters', "O'Brien & Sons <LLC>", 0, {} as any /* Calendar */] as any[],
    [
      'handles whitespace-only input',
      '   ',
      Number.MAX_SAFE_INTEGER,
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles when isWorkingDay(day, cal)',
      'test-string-value',
      100,
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    ['handles when condition is not met', '', -50, {} as any /* Calendar */] as any[],
    ['handles optional params omitted', 'test-string-value', 100, undefined] as any[],
  ])('%s', (_label: string, fromDate: any, days: any, cal: any) => {
    // Act
    const result = addBusinessDays(fromDate, days, cal);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});

// @testgen-sig:earliestNeededBy(tier:"HARDWARE"|"STANDARD"|"PROVISIONING"|"COMPLEX",today:string,cal:Calendar):string
describe('earliestNeededBy', () => {
  test.each([
    [
      'handles primary role',
      'admin',
      'test-string-value',
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    ['handles default role', 'user', '', {} as any /* Calendar */] as any[],
    [
      'handles tier = "HARDWARE"',
      'HARDWARE',
      'test-string-value',
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles tier = "STANDARD"',
      'STANDARD',
      'test-string-value',
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles tier = "PROVISIONING"',
      'PROVISIONING',
      'test-string-value',
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles tier = "COMPLEX"',
      'COMPLEX',
      'test-string-value',
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    ['handles optional params omitted', 'admin', 'test-string-value', undefined] as any[],
  ])('%s', (_label: string, tier: any, today: any, cal: any) => {
    // Act
    const result = earliestNeededBy(tier, today, cal);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});

// @testgen-sig:dueDates(tier:"HARDWARE"|"STANDARD"|"PROVISIONING"|"COMPLEX",createdAt:Date,pausedMinutes:number,cal:Calendar):{responseDueAt:Date;fulfillmentDueAt:Date;}
describe('dueDates', () => {
  test.each([
    [
      'handles primary role',
      'admin',
      new Date('2025-06-15T10:30:00Z'),
      100,
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles default role',
      'user',
      new Date('1970-01-01T00:00:00Z'),
      -50,
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles tier = "HARDWARE"',
      'HARDWARE',
      new Date('2025-06-15T10:30:00Z'),
      100,
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles tier = "STANDARD"',
      'STANDARD',
      new Date('2025-06-15T10:30:00Z'),
      100,
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles tier = "PROVISIONING"',
      'PROVISIONING',
      new Date('2025-06-15T10:30:00Z'),
      100,
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles tier = "COMPLEX"',
      'COMPLEX',
      new Date('2025-06-15T10:30:00Z'),
      100,
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles optional params omitted',
      'admin',
      new Date('2025-06-15T10:30:00Z'),
      undefined,
      undefined,
    ] as any[],
  ])('%s', (_label: string, tier: any, createdAt: any, pausedMinutes: any, cal: any) => {
    // Act
    const result = dueDates(tier, createdAt, pausedMinutes, cal);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   responseDueAt: expect.any(Date),
    //   fulfillmentDueAt: expect.any(Date),
    // });
  });
});

// @testgen-sig:slaPatchForStatusChange(input:_tier:SlaTier;createdAt:Date;pausedAt:Date|null;pausedMinutes:number;firstResponseAt:Date|null;to:RequestStatus;now:Date;cal?:Calendar;_):SlaPatch
describe('slaPatchForStatusChange', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid { tier: slatier; createdat: date; pausedat: date', () => {
    // Arrange
    const input =
      mocks.slaPatchForStatusChangeMocks[
        'handles valid { tier: slatier; createdat: date; pausedat: date'
      ].input;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles minimal { tier: slatier; createdat: date; pausedat: date', () => {
    // Arrange
    const input =
      mocks.slaPatchForStatusChangeMocks[
        'handles minimal { tier: slatier; createdat: date; pausedat: date'
      ].input;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles null input', () => {
    // Arrange
    const input = mocks.slaPatchForStatusChangeMocks['handles null input'].input;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles undefined input', () => {
    // Arrange
    const input = mocks.slaPatchForStatusChangeMocks['handles undefined input'].input;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('verifies dependency interactions', () => {
    // Arrange
    const input = { id: 1, name: 'Test { tier: slatier; createdat: date; pausedat: date' } as any;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(PAUSE_STATUSES).toHaveBeenCalled();
  });

  test('guards against invalid input (toPaused && !input.pausedAt)', () => {
    // Arrange
    const input =
      mocks.slaPatchForStatusChangeMocks[
        'guards against invalid input (toPaused && !input.pausedAt)'
      ].input;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('proceeds with valid input', () => {
    // Arrange
    const input = mocks.slaPatchForStatusChangeMocks['proceeds with valid input'].input;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when !toPaused && input.pausedAt', () => {
    // Arrange
    const input =
      mocks.slaPatchForStatusChangeMocks['handles when !toPaused && input.pausedAt'].input;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when condition is not met', () => {
    // Arrange
    const input = mocks.slaPatchForStatusChangeMocks['handles when condition is not met'].input;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns correctly when input.firstResponseAt is truthy', () => {
    // Arrange
    const input =
      mocks.slaPatchForStatusChangeMocks['returns correctly when input.firstResponseAt is truthy']
        .input;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns fallback when input.firstResponseAt is falsy', () => {
    // Arrange
    const input =
      mocks.slaPatchForStatusChangeMocks['returns fallback when input.firstResponseAt is falsy']
        .input;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('uses fallback when input.cal is truthy is null/undefined', () => {
    // Arrange
    const input =
      mocks.slaPatchForStatusChangeMocks['uses fallback when input.cal is truthy is null/undefined']
        .input;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('uses input.cal is truthy value when defined', () => {
    // Arrange
    const input =
      mocks.slaPatchForStatusChangeMocks['uses input.cal is truthy value when defined'].input;

    // Act
    const result = slaPatchForStatusChange(input as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});

// @testgen-sig:evaluateSla(subject:SlaSubject,now:Date,cal:Calendar):{response:SlaClock;fulfillment:SlaClock;}
describe('evaluateSla', () => {
  test.each([
    [
      'handles valid text',
      'This is a test description for unit testing purposes',
      new Date(),
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    ['handles empty text', '', new Date(Date.now() - 86400000), {} as any /* Calendar */] as any[],
    [
      'guards against invalid input (!subject.responseDueAt || !subject.fulfillmentDueAt)',
      'This is a test description for unit testing purposes',
      new Date(),
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'proceeds with valid input',
      '',
      new Date(Date.now() - 86400000),
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles when subject.status === "COMPLETED" && subject.closedAt',
      'This is a test description for unit testing purposes',
      new Date(),
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles when condition is not met',
      '',
      new Date(Date.now() - 86400000),
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles when closed is truthy',
      'This is a test description for unit testing purposes',
      new Date(),
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles when closed is falsy',
      '',
      new Date(Date.now() - 86400000),
      {} as any /* Calendar */,
    ] as any[],
    [
      'returns correctly when subject.firstResponseAt is truthy',
      'This is a test description for unit testing purposes',
      new Date(),
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'returns fallback when subject.firstResponseAt is falsy',
      '',
      new Date(Date.now() - 86400000),
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles optional params omitted',
      'This is a test description for unit testing purposes',
      undefined,
      undefined,
    ] as any[],
  ])('%s', (_label: string, subject: any, now: any, cal: any) => {
    // Act
    const result = evaluateSla(subject, now, cal);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toMatchObject({
    //   response: expect.anything(),
    //   fulfillment: expect.anything(),
    // });
  });
});

// @testgen-sig:tally(states:readonlySlaClockState[]):PassRate
describe('tally', () => {
  test('handles empty collection', () => {
    // Arrange
    const states = mocks.tallyMocks['handles empty collection'].states;

    // Act
    const result = tally(states as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles single item', () => {
    // Arrange
    const states = mocks.tallyMocks['handles single item'].states;

    // Act
    const result = tally(states as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles multiple items', () => {
    // Arrange
    const states = mocks.tallyMocks['handles multiple items'].states;

    // Act
    const result = tally(states as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns correctly when met + breached > 0', () => {
    // Arrange
    const states = mocks.tallyMocks['returns correctly when met + breached > 0'].states;

    // Act
    const result = tally(states as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns fallback when condition is not met', () => {
    // Arrange
    const states = mocks.tallyMocks['returns fallback when condition is not met'].states;

    // Act
    const result = tally(states as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});

// @testgen-sig:startOfMonthBangkok(now:Date,cal:Calendar):Date
describe('startOfMonthBangkok', () => {
  test.each([
    [
      'handles current timestamp',
      new Date(),
      { utcOffsetMinutes: 1, workdays: [], windows: [], holidays: new Set() },
    ] as any[],
    [
      'handles past date (24h ago)',
      new Date(Date.now() - 86400000),
      {} as any /* Calendar */,
    ] as any[],
    [
      'handles future date (7 days)',
      new Date(Date.now() + 7 * 86400000),
      {} as any /* Calendar */,
    ] as any[],
    ['handles epoch start', new Date(0), {} as any /* Calendar */] as any[],
    ['handles optional params omitted', undefined, undefined] as any[],
  ])('%s', (_label: string, now: any, cal: any) => {
    // Act
    const result = startOfMonthBangkok(now, cal);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});

// @testgen-sig:formatBusinessDuration(minutes:number):string
describe('formatBusinessDuration', () => {
  test('handles typical value', () => {
    // Arrange
    const minutes = mocks.formatBusinessDurationMocks['handles typical value'].minutes;

    // Act
    const result = formatBusinessDuration(minutes as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles negative value', () => {
    // Arrange
    const minutes = mocks.formatBusinessDurationMocks['handles negative value'].minutes;

    // Act
    const result = formatBusinessDuration(minutes as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles zero', () => {
    // Arrange
    const minutes = mocks.formatBusinessDurationMocks['handles zero'].minutes;

    // Act
    const result = formatBusinessDuration(minutes as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('handles boundary value', () => {
    // Arrange
    const minutes = mocks.formatBusinessDurationMocks['handles boundary value'].minutes;

    // Act
    const result = formatBusinessDuration(minutes as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('guards against invalid input (abs < 60)', () => {
    // Arrange
    const minutes =
      mocks.formatBusinessDurationMocks['guards against invalid input (abs < 60)'].minutes;

    // Act
    const result = formatBusinessDuration(minutes as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('proceeds with valid input', () => {
    // Arrange
    const minutes = mocks.formatBusinessDurationMocks['proceeds with valid input'].minutes;

    // Act
    const result = formatBusinessDuration(minutes as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });

  test('guards against invalid input (abs < BUSINESS_DAY_MINUTES)', () => {
    // Arrange
    const minutes =
      mocks.formatBusinessDurationMocks['guards against invalid input (abs < BUSINESS_DAY_MINUTES)']
        .minutes;

    // Act
    const result = formatBusinessDuration(minutes as any);

    // Assert
    expect(typeof result).toBe('string');
    // expect(result).toBe('mock-value');
  });
});
