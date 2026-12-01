// Auto-generated mock data for src/lib/approval.ts
// @cotester-version: 2
// Do not edit — regenerated on each source change.

export const requiresManagerApprovalMocks = {
  'handles primary role': { type: 'admin', details: {} as any },
  'handles default role': { type: 'user', details: {} as any },
  'handles truthy condition': { type: 'admin', details: {} as any },
  'handles falsy condition': { type: 'admin', details: {} as any },
  'handles case "HARDWARE"': { type: 'admin', details: {} as any },
  'handles default/unmatched case (cases: "HARDWARE", "AWS_SERVER", "DATABASE", ...)': {
    type: 'user',
    details: {} as any,
  },
  'handles type = "HARDWARE"': { type: 'HARDWARE', details: {} as any },
  'handles type = "SOFTWARE"': { type: 'SOFTWARE', details: {} as any },
  'handles type = "ACCESS_ACCOUNT"': { type: 'ACCESS_ACCOUNT', details: {} as any },
  'handles type = "CONSULTATION"': { type: 'CONSULTATION', details: {} as any },
  'handles type = "NETWORK_WORKPLACE"': { type: 'NETWORK_WORKPLACE', details: {} as any },
};
