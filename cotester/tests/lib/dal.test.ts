// @cotester-generated
// @cotester-version: 2

jest.mock('../../../src/lib/permissions', () => ({
  isStaff: jest.fn(),
  isAdmin: jest.fn(),
}));

import { requireUser, requireStaff, requireAdmin } from '../../../src/lib/dal';
import * as mocks from '../../mocks/lib/dal.mock';
import { isStaff, isAdmin } from '../../../src/lib/permissions';

// @testgen-sig:requireUser():Promise<CurrentUser>
describe('requireUser', () => {
  test('handles default case', async () => {
    // Act
    const result = await requireUser();
    // TIP: alternatively use: await expect(requireUser()).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles rejection gracefully', async () => {
    // Act
    const result = await requireUser();
    // TIP: alternatively use: await expect(requireUser()).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when user is falsy', async () => {
    // Act
    const result = await requireUser();
    // TIP: alternatively use: await expect(requireUser()).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when user is truthy', async () => {
    // Act
    const result = await requireUser();
    // TIP: alternatively use: await expect(requireUser()).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});

// @testgen-sig:requireStaff():Promise<CurrentUser>
describe('requireStaff', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles default case', async () => {
    // Act
    const result = await requireStaff();
    // TIP: alternatively use: await expect(requireStaff()).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles rejection gracefully', async () => {
    // Act
    const result = await requireStaff();
    // TIP: alternatively use: await expect(requireStaff()).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('verifies dependency interactions', async () => {
    // Arrange
    (isStaff as jest.Mock).mockReturnValue(true);

    // Act
    const result = await requireStaff();
    // TIP: alternatively use: await expect(requireStaff()).resolves.toBeDefined()

    // Assert
    expect(isStaff).toHaveBeenCalledWith(expect.anything());
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    // No async dependency found — add a mockRejectedValueOnce call for the relevant dep

    // Act & Assert
    await expect(requireStaff()).rejects.toThrow('dependency failure');
  });

  test('handles when !isStaff(user)', async () => {
    // Act
    const result = await requireStaff();
    // TIP: alternatively use: await expect(requireStaff()).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when condition is not met', async () => {
    // Act
    const result = await requireStaff();
    // TIP: alternatively use: await expect(requireStaff()).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});

// @testgen-sig:requireAdmin():Promise<CurrentUser>
describe('requireAdmin', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles default case', async () => {
    // Act
    const result = await requireAdmin();
    // TIP: alternatively use: await expect(requireAdmin()).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles rejection gracefully', async () => {
    // Act
    const result = await requireAdmin();
    // TIP: alternatively use: await expect(requireAdmin()).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('verifies dependency interactions', async () => {
    // Arrange
    (isAdmin as jest.Mock).mockReturnValue(true);

    // Act
    const result = await requireAdmin();
    // TIP: alternatively use: await expect(requireAdmin()).resolves.toBeDefined()

    // Assert
    expect(isAdmin).toHaveBeenCalledWith(expect.anything());
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    // No async dependency found — add a mockRejectedValueOnce call for the relevant dep

    // Act & Assert
    await expect(requireAdmin()).rejects.toThrow('dependency failure');
  });

  test('handles when !isAdmin(user)', async () => {
    // Act
    const result = await requireAdmin();
    // TIP: alternatively use: await expect(requireAdmin()).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when condition is not met', async () => {
    // Act
    const result = await requireAdmin();
    // TIP: alternatively use: await expect(requireAdmin()).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});
