// Option lists shared by the request type definitions. Pure module.
// Kept apart from request-types.ts so the definition files can import it without an import cycle.

import { l, type Localized } from "@/lib/i18n";

export type SharedOption = { value: string; label: Localized };

export const ENVIRONMENT: readonly SharedOption[] = [
  { value: "dev", label: l("Development", "Development", "Development") },
  { value: "staging", label: l("Staging / UAT", "Staging / UAT", "Staging / UAT") },
  { value: "prod", label: l("Production", "Production", "Production") },
];

/** The company's own systems, for the "project / system" field of a cloud request. "other" opens a text box. */
export const PROJECTS: readonly SharedOption[] = [
  { value: "aps", label: l("APS", "APS", "APS") },
  { value: "cms", label: l("CMS", "CMS", "CMS") },
  { value: "cms-plus", label: l("CMS+", "CMS+", "CMS+") },
  { value: "magic-all", label: l("Magic All", "Magic All", "Magic All") },
  { value: "i-office-plus", label: l("I Office Plus", "I Office Plus", "I Office Plus") },
  { value: "agro-link", label: l("Agro Link", "Agro Link", "Agro Link") },
  { value: "superwork", label: l("Superwork", "Superwork", "Superwork") },
  { value: "dtop", label: l("Dtop", "Dtop", "Dtop") },
  { value: "mts", label: l("MTS", "MTS", "MTS") },
  { value: "other", label: l("อื่นๆ (พิมพ์ชื่อ)", "ອື່ນໆ (ພິມຊື່)", "Other (type the name)") },
];

export const YES_NO = (yes: Localized, no: Localized): readonly SharedOption[] => [
  { value: "yes", label: yes },
  { value: "no", label: no },
];
