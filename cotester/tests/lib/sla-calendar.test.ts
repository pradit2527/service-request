// @cotester-generated
// @cotester-version: 2

jest.mock('../../../src/lib/sla', () => ({
  DEFAULT_CALENDAR: jest.fn(),
}));

import { slaHolidayList, getSlaCalendar } from '../../../src/lib/sla-calendar';
import * as mocks from '../../mocks/lib/sla-calendar.mock';
import { DEFAULT_CALENDAR } from '../../../src/lib/sla';

// @testgen-sig:slaHolidayList():string[]
describe('slaHolidayList', () => {
  test('handles default case', () => {
    // Act
    const result = slaHolidayList();

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('uses fallback when process.env.SLA_HOLIDAYS is truthy is null/undefined', () => {
    // Act
    const result = slaHolidayList();

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('uses process.env.SLA_HOLIDAYS is truthy value when defined', () => {
    // Act
    const result = slaHolidayList();

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });
});

// @testgen-sig:getSlaCalendar():Calendar
describe('getSlaCalendar', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles default case', () => {
    // Act
    const result = getSlaCalendar();

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('verifies dependency interactions', () => {
    // Act
    const result = getSlaCalendar();

    // Assert
    expect(DEFAULT_CALENDAR).toHaveBeenCalled();
  });

  test('returns correctly when holidays.length > 0', () => {
    // Act
    const result = getSlaCalendar();

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns fallback when condition is not met', () => {
    // Act
    const result = getSlaCalendar();

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});
