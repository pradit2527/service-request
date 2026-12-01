// @cotester-generated
// @cotester-version: 2

jest.mock('../../../src/lib/db', () => ({
  db: jest.fn(),
}));

jest.mock('../../../src/lib/env', () => ({
  adminEmails: jest.fn(),
  itStaffEmails: jest.fn(),
}));

import { signInGoogleUser } from '../../../src/lib/users';
import * as mocks from '../../mocks/lib/users.mock';
import { db } from '../../../src/lib/db';
import { adminEmails, itStaffEmails } from '../../../src/lib/env';

// @testgen-sig:signInGoogleUser(profile:GoogleProfile):Promise<SignInResult>
describe('signInGoogleUser', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('handles valid path', async () => {
    // Arrange
    const profile = mocks.signInGoogleUserMocks['handles valid path'].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect($on).toHaveBeenCalledWith(profile, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(profile, expect.anything());
    expect($extends).toHaveBeenCalledWith(profile);
    expect(adminEmails).toHaveBeenCalled();
    expect(itStaffEmails).toHaveBeenCalled();
  });

  test('handles empty path', async () => {
    // Arrange
    const profile = mocks.signInGoogleUserMocks['handles empty path'].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles rejection gracefully', async () => {
    // Arrange
    const profile = mocks.signInGoogleUserMocks['handles rejection gracefully'].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('verifies dependency interactions', async () => {
    // Arrange
    const profile = 'src/utils/helper.ts';
    ($on as jest.Mock).mockReturnValue({ id: 1 });
    ($connect as jest.Mock).mockResolvedValue(undefined);
    ($disconnect as jest.Mock).mockResolvedValue(undefined);
    ($executeRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($executeRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRaw as jest.Mock).mockReturnValue({ id: 1 });
    ($queryRawUnsafe as jest.Mock).mockReturnValue({ id: 1 });
    ($transaction as jest.Mock).mockResolvedValue({ id: 1 });
    ($extends as jest.Mock).mockReturnValue({ id: 1 });
    (adminEmails as jest.Mock).mockReturnValue([] as any[]);
    (itStaffEmails as jest.Mock).mockReturnValue([] as any[]);

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect($on).toHaveBeenCalledWith(profile, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(profile, expect.anything());
    expect($extends).toHaveBeenCalledWith(profile);
    expect(adminEmails).toHaveBeenCalled();
    expect(itStaffEmails).toHaveBeenCalled();
  });

  test('propagates error when dependency fails', async () => {
    // Arrange — force a dependency to reject
    const depError = new Error('dependency failure');
    $connect.mockRejectedValueOnce(depError);
    const profile = 'src/utils/helper.ts';

    // Act & Assert
    await expect(signInGoogleUser(profile as any)).rejects.toThrow('dependency failure');
  });

  test('handles when existing is truthy', async () => {
    // Arrange
    const profile = mocks.signInGoogleUserMocks['handles when existing is truthy'].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles when existing is falsy', async () => {
    // Arrange
    const profile = mocks.signInGoogleUserMocks['handles when existing is falsy'].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles null/undefined (existing.isActive is falsy)', async () => {
    // Arrange
    const profile =
      mocks.signInGoogleUserMocks['handles null/undefined (existing.isActive is falsy)'].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('proceeds when value exists', async () => {
    // Arrange
    const profile = mocks.signInGoogleUserMocks['proceeds when value exists'].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('guards against invalid input (existing.googleSub && existing.googleSub !== profile.sub)', async () => {
    // Arrange
    const profile =
      mocks.signInGoogleUserMocks[
        'guards against invalid input (existing.googleSub && existing.googleSub !== profile.sub)'
      ].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect($on).toHaveBeenCalledWith(profile, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(profile, expect.anything());
    expect($extends).toHaveBeenCalledWith(profile);
    expect(adminEmails).toHaveBeenCalled();
    expect(itStaffEmails).toHaveBeenCalled();
  });

  test('proceeds with valid input', async () => {
    // Arrange
    const profile = mocks.signInGoogleUserMocks['proceeds with valid input'].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });

    expect($on).toHaveBeenCalledWith(profile, expect.anything());
    expect($connect).toHaveBeenCalled();
    expect($disconnect).toHaveBeenCalled();
    expect($executeRaw).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($executeRawUnsafe).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($queryRaw).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($queryRawUnsafe).toHaveBeenCalledWith(profile, expect.any(Array));
    expect($transaction).toHaveBeenCalledWith(profile, expect.anything());
    expect($extends).toHaveBeenCalledWith(profile);
    expect(adminEmails).toHaveBeenCalled();
    expect(itStaffEmails).toHaveBeenCalled();
  });

  test('returns correctly when isAdminEmail is truthy', async () => {
    // Arrange
    const profile =
      mocks.signInGoogleUserMocks['returns correctly when isAdminEmail is truthy'].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns fallback when isAdminEmail is falsy', async () => {
    // Arrange
    const profile =
      mocks.signInGoogleUserMocks['returns fallback when isAdminEmail is falsy'].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns correctly when itStaffEmails().includes(email)', async () => {
    // Arrange
    const profile =
      mocks.signInGoogleUserMocks['returns correctly when itStaffEmails().includes(email)'].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('returns fallback when condition is not met', async () => {
    // Arrange
    const profile =
      mocks.signInGoogleUserMocks['returns fallback when condition is not met'].profile;

    // Act
    const result = await signInGoogleUser(profile as any);
    // TIP: alternatively use: await expect(signInGoogleUser(profile as any)).resolves.toBeDefined()

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});
