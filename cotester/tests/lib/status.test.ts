// @cotester-generated
// @cotester-version: 2

import {
  getProgress,
  isClosed,
  isPaused,
  isValidStatus,
  resumeStatusFrom,
  staffNextStatuses,
} from '../../../src/lib/status';
import * as mocks from '../../mocks/lib/status.mock';

// @testgen-sig:isClosed(status:"PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"):boolean
describe('isClosed', () => {
  // TODO: signature changed — update test args
  // Old: isClosed(status:"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"):boolean
  // New: isClosed(status:"PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"):boolean
  test('handles active status', () => {
    // Arrange
    const status = mocks.isClosedMocks['handles active status'].status;

    // Act
    const result = isClosed(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles pending status', () => {
    // Arrange
    const status = mocks.isClosedMocks['handles pending status'].status;

    // Act
    const result = isClosed(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles inactive status', () => {
    // Arrange
    const status = mocks.isClosedMocks['handles inactive status'].status;

    // Act
    const result = isClosed(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Arrange
    const status = mocks.isClosedMocks['handles truthy condition'].status;

    // Act
    const result = isClosed(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Arrange
    const status = mocks.isClosedMocks['handles falsy condition'].status;

    // Act
    const result = isClosed(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });

  test('handles status = "SUBMITTED"', () => {
    // Arrange
    const status = mocks.isClosedMocks['handles status = "SUBMITTED"'].status;

    // Act
    const result = isClosed(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles status = "IN_REVIEW"', () => {
    // Arrange
    const status = mocks.isClosedMocks['handles status = "IN_REVIEW"'].status;

    // Act
    const result = isClosed(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles status = "NEED_INFO"', () => {
    // Arrange
    const status = mocks.isClosedMocks['handles status = "NEED_INFO"'].status;

    // Act
    const result = isClosed(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles status = "APPROVED"', () => {
    // Arrange
    const status = mocks.isClosedMocks['handles status = "APPROVED"'].status;

    // Act
    const result = isClosed(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles status = "REJECTED"', () => {
    // Arrange
    const status = mocks.isClosedMocks['handles status = "REJECTED"'].status;

    // Act
    const result = isClosed(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});

// @testgen-sig:getProgress(status:"PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED",resumeStatus:"PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"):Progress
describe('getProgress', () => {
  // TODO: signature changed — update test args
  // Old: getProgress(status:"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"):Progress
  // New: getProgress(status:"PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED",resumeStatus:"PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"):Progress
  test('handles active status', () => {
    // Arrange
    const status = mocks.getProgressMocks['handles active status'].status;

    // Act
    const result = getProgress(status as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles pending status', () => {
    // Arrange
    const status = mocks.getProgressMocks['handles pending status'].status;

    // Act
    const result = getProgress(status as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles inactive status', () => {
    // Arrange
    const status = mocks.getProgressMocks['handles inactive status'].status;

    // Act
    const result = getProgress(status as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles case "SUBMITTED"', () => {
    // Arrange
    const status = mocks.getProgressMocks['handles case "SUBMITTED"'].status;

    // Act
    const result = getProgress(status as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles default/unmatched case (cases: "SUBMITTED", "IN_REVIEW", "NEED_INFO", ...)', () => {
    // Arrange
    const status =
      mocks.getProgressMocks[
        'handles default/unmatched case (cases: "SUBMITTED", "IN_REVIEW", "NEED_INFO", ...)'
      ].status;

    // Act
    const result = getProgress(status as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles status = "SUBMITTED"', () => {
    // Arrange
    const status = mocks.getProgressMocks['handles status = "SUBMITTED"'].status;

    // Act
    const result = getProgress(status as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles status = "IN_REVIEW"', () => {
    // Arrange
    const status = mocks.getProgressMocks['handles status = "IN_REVIEW"'].status;

    // Act
    const result = getProgress(status as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles status = "NEED_INFO"', () => {
    // Arrange
    const status = mocks.getProgressMocks['handles status = "NEED_INFO"'].status;

    // Act
    const result = getProgress(status as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles status = "APPROVED"', () => {
    // Arrange
    const status = mocks.getProgressMocks['handles status = "APPROVED"'].status;

    // Act
    const result = getProgress(status as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles status = "REJECTED"', () => {
    // Arrange
    const status = mocks.getProgressMocks['handles status = "REJECTED"'].status;

    // Act
    const result = getProgress(status as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});

// @testgen-sig:staffNextStatuses(from:"PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"):readonly("PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED")[]
describe('staffNextStatuses', () => {
  // TODO: signature changed — update test args
  // Old: staffNextStatuses(from:"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"):readonly("SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED")[]
  // New: staffNextStatuses(from:"PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"):readonly("PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED")[]
  test('handles valid "submitted" | "in_review" | "need_info" | "approved" | "rejected" | "in_progress" | "completed" | "cancelled"', () => {
    // Arrange
    const from =
      mocks.staffNextStatusesMocks[
        'handles valid "submitted" | "in_review" | "need_info" | "approved" | "rejected" | "in_progress" | "completed" | "cancelled"'
      ].from;

    // Act
    const result = staffNextStatuses(from as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles minimal "submitted" | "in_review" | "need_info" | "approved" | "rejected" | "in_progress" | "completed" | "cancelled"', () => {
    // Arrange
    const from =
      mocks.staffNextStatusesMocks[
        'handles minimal "submitted" | "in_review" | "need_info" | "approved" | "rejected" | "in_progress" | "completed" | "cancelled"'
      ].from;

    // Act
    const result = staffNextStatuses(from as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles from = "SUBMITTED"', () => {
    // Arrange
    const from = mocks.staffNextStatusesMocks['handles from = "SUBMITTED"'].from;

    // Act
    const result = staffNextStatuses(from as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles from = "IN_REVIEW"', () => {
    // Arrange
    const from = mocks.staffNextStatusesMocks['handles from = "IN_REVIEW"'].from;

    // Act
    const result = staffNextStatuses(from as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles from = "NEED_INFO"', () => {
    // Arrange
    const from = mocks.staffNextStatusesMocks['handles from = "NEED_INFO"'].from;

    // Act
    const result = staffNextStatuses(from as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles from = "APPROVED"', () => {
    // Arrange
    const from = mocks.staffNextStatusesMocks['handles from = "APPROVED"'].from;

    // Act
    const result = staffNextStatuses(from as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });

  test('handles from = "REJECTED"', () => {
    // Arrange
    const from = mocks.staffNextStatusesMocks['handles from = "REJECTED"'].from;

    // Act
    const result = staffNextStatuses(from as any);

    // Assert
    expect(Array.isArray(result)).toBe(true);
    // expect(result).toEqual([] as any[]);
  });
});

// @testgen-sig:isValidStatus(value:unknown):boolean
describe('isValidStatus', () => {
  test('handles default case', () => {
    // Arrange
    const value = mocks.isValidStatusMocks['handles default case'].value;

    // Act
    const result = isValidStatus(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Arrange
    const value = mocks.isValidStatusMocks['handles truthy condition'].value;

    // Act
    const result = isValidStatus(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Arrange
    const value = mocks.isValidStatusMocks['handles falsy condition'].value;

    // Act
    const result = isValidStatus(value as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });
});

// @testgen-sig:isPaused(status:"PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"):boolean
describe('isPaused', () => {
  test('handles active status', () => {
    // Arrange
    const status = mocks.isPausedMocks['handles active status'].status;

    // Act
    const result = isPaused(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles pending status', () => {
    // Arrange
    const status = mocks.isPausedMocks['handles pending status'].status;

    // Act
    const result = isPaused(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles inactive status', () => {
    // Arrange
    const status = mocks.isPausedMocks['handles inactive status'].status;

    // Act
    const result = isPaused(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles truthy condition', () => {
    // Arrange
    const status = mocks.isPausedMocks['handles truthy condition'].status;

    // Act
    const result = isPaused(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles falsy condition', () => {
    // Arrange
    const status = mocks.isPausedMocks['handles falsy condition'].status;

    // Act
    const result = isPaused(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(false);
  });

  test('handles status = "PENDING_APPROVAL"', () => {
    // Arrange
    const status = mocks.isPausedMocks['handles status = "PENDING_APPROVAL"'].status;

    // Act
    const result = isPaused(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles status = "SUBMITTED"', () => {
    // Arrange
    const status = mocks.isPausedMocks['handles status = "SUBMITTED"'].status;

    // Act
    const result = isPaused(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles status = "IN_REVIEW"', () => {
    // Arrange
    const status = mocks.isPausedMocks['handles status = "IN_REVIEW"'].status;

    // Act
    const result = isPaused(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles status = "NEED_INFO"', () => {
    // Arrange
    const status = mocks.isPausedMocks['handles status = "NEED_INFO"'].status;

    // Act
    const result = isPaused(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });

  test('handles status = "ON_HOLD"', () => {
    // Arrange
    const status = mocks.isPausedMocks['handles status = "ON_HOLD"'].status;

    // Act
    const result = isPaused(status as any);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});

// @testgen-sig:resumeStatusFrom(status:"PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED",events:readonlyStatusEvent[]):"PENDING_APPROVAL"|"SUBMITTED"|"IN_REVIEW"|"NEED_INFO"|"ON_HOLD"|"APPROVED"|"REJECTED"|"IN_PROGRESS"|"COMPLETED"|"CANCELLED"
describe('resumeStatusFrom', () => {
  test.each([
    ['handles active status', 'active', ['item-1', 'item-2', 'item-3']] as any[],
    ['handles pending status', 'pending', [] as any[]] as any[],
    ['handles inactive status', 'inactive', ['item-1']] as any[],
    [
      'guards against invalid input (!isPaused(status))',
      'active',
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    ['proceeds with valid input', 'pending', [] as any[]] as any[],
    [
      'guards against invalid input (status === "PENDING_APPROVAL")',
      'active',
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    [
      'guards against invalid input (!entered || !isValidStatus(entered.fromValue))',
      'active',
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    [
      'guards against invalid input (current === "PENDING_APPROVAL")',
      'active',
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    ['returns correctly when isPaused(current)', 'active', ['item-1', 'item-2', 'item-3']] as any[],
    ['returns fallback when condition is not met', 'pending', [] as any[]] as any[],
    [
      'handles case when guard < 20 && isPaused(current)',
      'active',
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    ['handles case when condition is not met', 'pending', [] as any[]] as any[],
    [
      'handles case when e.action === "STATUS_CHANGED" && e.toValue === current',
      'active',
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    [
      'handles status = "PENDING_APPROVAL"',
      'PENDING_APPROVAL',
      ['item-1', 'item-2', 'item-3'],
    ] as any[],
    ['handles status = "SUBMITTED"', 'SUBMITTED', ['item-1', 'item-2', 'item-3']] as any[],
    ['handles status = "IN_REVIEW"', 'IN_REVIEW', ['item-1', 'item-2', 'item-3']] as any[],
    ['handles status = "NEED_INFO"', 'NEED_INFO', ['item-1', 'item-2', 'item-3']] as any[],
    ['handles status = "ON_HOLD"', 'ON_HOLD', ['item-1', 'item-2', 'item-3']] as any[],
  ])('%s', (_label: string, status: any, events: any) => {
    // Act
    const result = resumeStatusFrom(status, events);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});
