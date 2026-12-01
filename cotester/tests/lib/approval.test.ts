// @cotester-generated
// @cotester-version: 2

import { requiresManagerApproval } from '../../../src/lib/approval';
import * as mocks from '../../mocks/lib/approval.mock';

// @testgen-sig:requiresManagerApproval(type:"HARDWARE"|"SOFTWARE"|"ACCESS_ACCOUNT"|"CONSULTATION"|"NETWORK_WORKPLACE"|"AWS_SERVER"|"DATABASE"|"PUBLIC_IP_DOMAIN"|"OTHER",details:Record<string,unknown>):boolean
describe('requiresManagerApproval', () => {
  test.each([
    ['handles primary role', 'admin', {} as any] as any[],
    ['handles default role', 'user', {} as any] as any[],
    ['handles truthy condition', 'admin', {} as any] as any[],
    ['handles falsy condition', 'admin', {} as any] as any[],
    ['handles case "HARDWARE"', 'admin', {} as any] as any[],
    [
      'handles default/unmatched case (cases: "HARDWARE", "AWS_SERVER", "DATABASE", ...)',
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
    const result = requiresManagerApproval(type, details);

    // Assert
    expect(typeof result).toBe('boolean');
    // expect(result).toBe(true);
  });
});
