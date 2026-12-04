import { describe, expect, it } from "vitest";
import { safeNext } from "./safe-next";

describe("safeNext", () => {
  it("keeps same-origin paths with query strings", () => {
    expect(safeNext("/requests")).toBe("/requests");
    expect(safeNext("/requests?status=OPEN&page=2")).toBe("/requests?status=OPEN&page=2");
  });

  it("falls back to the home page for empty values", () => {
    expect(safeNext(undefined)).toBe("/portal");
    expect(safeNext(null)).toBe("/portal");
    expect(safeNext("")).toBe("/portal");
  });

  it("rejects absolute and protocol-relative URLs", () => {
    expect(safeNext("https://evil.example")).toBe("/portal");
    expect(safeNext("//evil.example")).toBe("/portal");
    expect(safeNext("/\\evil.example")).toBe("/portal");
    expect(safeNext("javascript:alert(1)")).toBe("/portal");
  });

  it("rejects header-injection characters", () => {
    expect(safeNext("/ok\r\nSet-Cookie: x=1")).toBe("/portal");
  });
});
