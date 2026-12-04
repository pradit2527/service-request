import { describe, expect, it } from "vitest";
import { canonicalHttpsHost, httpsRedirectTarget } from "./https-redirect";

describe("canonicalHttpsHost", () => {
  it("is the host of an https APP_URL", () => {
    expect(canonicalHttpsHost("https://srm.example.com")).toBe("srm.example.com");
    expect(canonicalHttpsHost("https://SRM.Example.com/")).toBe("srm.example.com");
  });

  it("is null for an http APP_URL (development), an unset one, and garbage", () => {
    expect(canonicalHttpsHost("http://localhost:3000")).toBeNull();
    expect(canonicalHttpsHost(undefined)).toBeNull();
    expect(canonicalHttpsHost("https://")).toBeNull();
  });
});

describe("httpsRedirectTarget", () => {
  const HOST = "srm.example.com";

  it("sends a plain-http visit on the app's host to https, keeping path and query", () => {
    expect(httpsRedirectTarget("http", HOST, HOST, "/login?next=%2Fportal")).toBe("https://srm.example.com/login?next=%2Fportal");
  });

  it("reads only the first value of a comma-joined header", () => {
    expect(httpsRedirectTarget("http, https", HOST, HOST, "/")).toBe("https://srm.example.com/");
    expect(httpsRedirectTarget("https, http", HOST, HOST, "/")).toBeNull();
  });

  it("leaves an https visit alone", () => {
    expect(httpsRedirectTarget("https", HOST, HOST, "/")).toBeNull();
    expect(httpsRedirectTarget("HTTPS", HOST, HOST, "/")).toBeNull();
  });

  it("leaves a visit on any other host alone, however it came in (the LAN address)", () => {
    expect(httpsRedirectTarget("http", "10.0.0.5:3000", HOST, "/login")).toBeNull();
    expect(httpsRedirectTarget("http", null, HOST, "/login")).toBeNull();
  });

  it("does nothing while the app has no https host (development)", () => {
    expect(httpsRedirectTarget("http", HOST, null, "/")).toBeNull();
  });
});
