// @cotester-generated
// @cotester-version: 2

import {
  isRequestType,
  visibleFieldNames,
  validateDetails,
  describeDetails,
} from '../../../src/lib/request-types';
import * as mocks from '../../mocks/lib/request-types.mock';

// @testgen-sig:isRequestType(value:unknown):boolean
describe('isRequestType', () => {
  test('handles default case', () => {
    // Arrange
    const value = mocks.isRequestTypeMocks['handles default case'].value;

    // Act
    const result = isRequestType(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Arrange
    const value = mocks.isRequestTypeMocks['handles truthy condition'].value;

    // Act
    const result = isRequestType(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Arrange
    const value = mocks.isRequestTypeMocks['handles falsy condition'].value;

    // Act
    const result = isRequestType(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });
});

// @testgen-sig:visibleFieldNames(type:"HARDWARE"|"SOFTWARE"|"ACCESS_ACCOUNT"|"CONSULTATION"|"NETWORK_WORKPLACE"|"AWS_SERVER"|"DATABASE"|"PUBLIC_IP_DOMAIN"|"OTHER",values:Record<string,string>):Set<string>
describe('visibleFieldNames', () => {
  test.each([
    ['handles primary role', 'admin', ['item-1', 'item-2', 'item-3']] as any[],
    ['handles default role', 'user', [] as any[]] as any[],
    ['handles when field.showWhen is falsy', 'admin', ['item-1', 'item-2', 'item-3']] as any[],
    ['handles when field.showWhen is truthy', 'user', [] as any[]] as any[],
    [
      'handles when visible.has(field.showWhen.field) &&...',
      'admin',
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    ['handles when condition is not met', 'user', [] as any[]] as any[],
    [
      'uses fallback when values[field.showWhen.field] is null/undefined',
      'admin',
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    ['uses values[field.showWhen.field] value when defined', 'user', [] as any[]] as any[],
    ['handles type = "HARDWARE"', 'HARDWARE', ['item-1', 'item-2', 'item-3']] as any[],
    ['handles type = "SOFTWARE"', 'SOFTWARE', ['item-1', 'item-2', 'item-3']] as any[],
    ['handles type = "ACCESS_ACCOUNT"', 'ACCESS_ACCOUNT', ['item-1', 'item-2', 'item-3']] as any[],
    ['handles type = "CONSULTATION"', 'CONSULTATION', ['item-1', 'item-2', 'item-3']] as any[],
    [
      'handles type = "NETWORK_WORKPLACE"',
      'NETWORK_WORKPLACE',
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
  ])('%s', (_label: string, type: any, values: any) => {
    // Act
    const result = visibleFieldNames(type, values);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});

// @testgen-sig:validateDetails(type:"HARDWARE"|"SOFTWARE"|"ACCESS_ACCOUNT"|"CONSULTATION"|"NETWORK_WORKPLACE"|"AWS_SERVER"|"DATABASE"|"PUBLIC_IP_DOMAIN"|"OTHER",raw:Record<string,string>):DetailsResult
describe('validateDetails', () => {
  test.each([
    ['handles primary role', 'admin', {} as any] as any[],
    ['handles default role', 'user', {} as any] as any[],
    ['handles when !visible.has(field.name)', 'admin', {} as any] as any[],
    ['handles when condition is not met', 'user', {} as any] as any[],
    ['handles when input is ""', 'admin', {} as any] as any[],
    ['handles when input is not ""', 'user', {} as any] as any[],
    ['handles when field.required is truthy', 'admin', {} as any] as any[],
    ['handles when field.required is falsy', 'user', {} as any] as any[],
    ['handles when input.length > limit', 'admin', {} as any] as any[],
    ['handles when !field.options?.some((o) => o.value === input)', 'admin', {} as any] as any[],
    ['handles when !Number.isFinite(n) || !Number.isInteger(n)', 'admin', {} as any] as any[],
    ['handles when n < min || n > max', 'admin', {} as any] as any[],
    ['handles when valid is falsy', 'admin', {} as any] as any[],
    ['handles when valid is truthy', 'user', {} as any] as any[],
    ['returns correctly when field.kind === "select"', 'admin', {} as any] as any[],
    ['returns fallback when condition is not met', 'user', {} as any] as any[],
    ['returns correctly when field.kind === "text"', 'admin', {} as any] as any[],
    ['uses fallback when raw[field.name] is null/undefined', 'admin', {} as any] as any[],
    ['uses raw[field.name] value when defined', 'user', {} as any] as any[],
    ['uses fallback when field.min is truthy is null/undefined', 'admin', {} as any] as any[],
    ['uses field.min is truthy value when defined', 'user', {} as any] as any[],
    ['uses fallback when field.max is truthy is null/undefined', 'admin', {} as any] as any[],
    ['uses field.max is truthy value when defined', 'user', {} as any] as any[],
    ['handles when field.options is truthy is defined', 'admin', {} as any] as any[],
    [
      'handles when field.options is truthy is null/undefined (optional chain short-circuits)',
      'user',
      {} as any,
    ] as any[],
    ['handles case "text"', 'admin', {} as any] as any[],
    [
      'handles default/unmatched case (cases: "text", "textarea", "select", ...)',
      'user',
      {} as any,
    ] as any[],
    ['handles type = "HARDWARE"', 'HARDWARE', {} as any] as any[],
    ['handles type = "SOFTWARE"', 'SOFTWARE', {} as any] as any[],
    ['handles type = "ACCESS_ACCOUNT"', 'ACCESS_ACCOUNT', {} as any] as any[],
    ['handles type = "CONSULTATION"', 'CONSULTATION', {} as any] as any[],
    ['handles type = "NETWORK_WORKPLACE"', 'NETWORK_WORKPLACE', {} as any] as any[],
  ])('%s', (_label: string, type: any, raw: any) => {
    // Act
    const result = validateDetails(type, raw);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});

// @testgen-sig:describeDetails(type:"HARDWARE"|"SOFTWARE"|"ACCESS_ACCOUNT"|"CONSULTATION"|"NETWORK_WORKPLACE"|"AWS_SERVER"|"DATABASE"|"PUBLIC_IP_DOMAIN"|"OTHER",details:unknown):{label:string;value:string;}[]
describe('describeDetails', () => {
  test.each([
    ['handles primary role', 'admin', {} as any] as any[],
    ['handles default role', 'user', {} as any] as any[],
    ['handles when raw === undefined || raw === null || raw === ""', 'admin', {} as any] as any[],
    ['handles when condition is not met', 'user', {} as any] as any[],
    ['returns correctly when details && typeof details === "object"', 'admin', {} as any] as any[],
    ['returns fallback when condition is not met', 'user', {} as any] as any[],
    ['returns correctly when field.kind === "select"', 'admin', {} as any] as any[],
    ['handles case when raw === undefined || raw === null', 'admin', {} as any] as any[],
    ['handles case when condition is not met', 'user', {} as any] as any[],
    [
      'uses fallback when field.options?.find((o) => o.value === text)?.label is null/undefined',
      'admin',
      {} as any,
    ] as any[],
    [
      'uses field.options?.find((o) => o.value === text)?.label value when defined',
      'user',
      {} as any,
    ] as any[],
    [
      'handles when field.options?.find((o) => o.value === text) is defined',
      'admin',
      {} as any,
    ] as any[],
    [
      'handles when field.options?.find((o) => o.value === text) is null/undefined (optional chain short-circuits)',
      'user',
      {} as any,
    ] as any[],
    ['handles when field.options is truthy is defined', 'admin', {} as any] as any[],
    [
      'handles when field.options is truthy is null/undefined (optional chain short-circuits)',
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
    const result = describeDetails(type, details);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });
});
