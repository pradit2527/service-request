import { describe, expect, it } from "vitest";
import { LANGS } from "./i18n";
import {
  ICON_PROBLEM_LABEL,
  MAX_ICON_BYTES,
  SERVICE_TYPE_COLORS,
  customIcon,
  fieldProblems,
  formatOptionLines,
  iconProblem,
  isServiceTypeKey,
  parseLocalized,
  parseOptionLines,
  parseStoredFields,
  serviceTypeIconUrl,
  suggestKey,
  type StoredField,
} from "./service-types";

describe("service type keys", () => {
  it("accepts short lowercase slugs only", () => {
    expect(isServiceTypeKey("vpn-access")).toBe(true);
    expect(isServiceTypeKey("a1")).toBe(true);
    expect(isServiceTypeKey("a")).toBe(false);
    expect(isServiceTypeKey("VPN")).toBe(false);
    expect(isServiceTypeKey("vpn--access")).toBe(false);
    expect(isServiceTypeKey("-vpn")).toBe(false);
    expect(isServiceTypeKey("x".repeat(41))).toBe(false);
  });

  it("suggests a key from the English name", () => {
    expect(suggestKey("VPN Access (remote)")).toBe("vpn-access-remote");
    expect(suggestKey("  Wi-Fi  guest ")).toBe("wi-fi-guest");
    expect(suggestKey("ขอ VPN")).toBe("vpn");
    expect(suggestKey("ขอสิทธิ์")).toBe("");
    expect(isServiceTypeKey(suggestKey("A very long service name that goes on and on and on forever"))).toBe(true);
  });
});

describe("icon limits", () => {
  it("allows the image types up to the size limit", () => {
    expect(iconProblem({ type: "image/png", size: 1000 })).toBeNull();
    expect(iconProblem({ type: "image/svg+xml", size: MAX_ICON_BYTES })).toBeNull();
    expect(iconProblem({ type: "image/gif", size: 10 })).toBe("type");
    expect(iconProblem({ type: "text/html", size: 10 })).toBe("type");
    expect(iconProblem({ type: "image/png", size: MAX_ICON_BYTES + 1 })).toBe("size");
  });

  it("has labels and colours in every language", () => {
    for (const lang of LANGS) {
      expect(ICON_PROBLEM_LABEL.type[lang]).not.toBe("");
      for (const colour of Object.values(SERVICE_TYPE_COLORS)) expect(colour.label[lang]).not.toBe("");
    }
  });
});

describe("stored fields", () => {
  const field = (over: Partial<StoredField>): StoredField => ({
    name: "f",
    kind: "text",
    label: { th: "ก", lo: "ກ", en: "A" },
    ...over,
  });

  it("reads a valid list and gives no fields for a broken one", () => {
    expect(parseStoredFields([field({ name: "a" })])).toHaveLength(1);
    expect(parseStoredFields([{ name: "Bad Name", kind: "text", label: { th: "x", lo: "x", en: "x" } }])).toEqual([]);
    expect(parseStoredFields("nonsense")).toEqual([]);
    expect(parseStoredFields(null)).toEqual([]);
  });

  it("finds duplicate names, empty or duplicate options and a reversed range", () => {
    const problems = fieldProblems([
      field({ name: "a" }),
      field({ name: "a" }),
      field({ name: "b", kind: "select", options: [] }),
      field({ name: "c", kind: "select", options: [{ value: "x", label: { th: "x", lo: "x", en: "x" } }, { value: "x", label: { th: "y", lo: "y", en: "y" } }] }),
      field({ name: "d", kind: "number", min: 10, max: 1 }),
      field({ name: "e", kind: "number", min: 1, max: 10 }),
    ]);
    expect(problems.map((p) => [p.index, p.field])).toEqual([
      [1, "name"],
      [2, "options"],
      [3, "options"],
      [4, "range"],
    ]);
  });

  it("turns option lines into options and back", () => {
    const options = parseOptionLines("yes | ใช่ | ແມ່ນ | Yes\n\nno|ไม่|ບໍ່|No\nmaybe");
    expect(options).toEqual([
      { value: "yes", label: { th: "ใช่", lo: "ແມ່ນ", en: "Yes" } },
      { value: "no", label: { th: "ไม่", lo: "ບໍ່", en: "No" } },
      { value: "maybe", label: { th: "maybe", lo: "maybe", en: "maybe" } },
    ]);
    expect(formatOptionLines(options).split("\n")).toHaveLength(3);
    expect(parseOptionLines(formatOptionLines(options))).toEqual(options);
  });
});

describe("badges", () => {
  const row = { id: "st1", key: "vpn", name: { th: "ขอ VPN", lo: "ຂໍ VPN", en: "VPN access" }, iconType: "image/png", color: "teal", updatedAt: new Date(1000) };

  it("reads the name per language and falls back to the key", () => {
    expect(parseLocalized(row.name).en).toBe("VPN access");
    expect(parseLocalized({ th: "" }, "vpn")).toEqual({ th: "vpn", lo: "vpn", en: "vpn" });
  });

  it("builds a cache-busted icon URL only when an icon was uploaded", () => {
    expect(serviceTypeIconUrl(row)).toBe("/api/service-types/st1/icon?v=1000");
    expect(serviceTypeIconUrl({ ...row, iconType: null })).toBeNull();
  });

  it("falls back to a coloured first letter", () => {
    expect(customIcon({ ...row, iconType: null }, "en")).toEqual({ iconUrl: null, color: "teal", letter: "V" });
    expect(customIcon({ ...row, iconType: null, color: "nope" }, "th").color).toBe("indigo");
    expect(customIcon({ ...row, iconType: null }, "th").letter).toBe("ข");
  });
});
