import { describe, expect, it } from "vitest";
import {
  IDLE_GRACE_MINUTES,
  IDLE_WARNING_SECONDS,
  TOUCH_EVERY_SECONDS,
  clientIp,
  deviceLabel,
  idleWarningAfterSeconds,
  sessionEnd,
  shouldTouch,
} from "./session-rules";

const now = new Date("2026-12-03T10:00:00.000Z");
const ago = (minutes: number) => new Date(now.getTime() - minutes * 60_000);
const ahead = (minutes: number) => new Date(now.getTime() + minutes * 60_000);
const live = { expiresAt: ahead(60), revokedAt: null, lastSeenAt: ago(1) };

describe("sessionEnd", () => {
  it("lets a session be used while it is not revoked, not expired and not idle", () => {
    expect(sessionEnd(live, now, 10)).toBeNull();
  });

  it("ends a revoked session whatever else is true of it", () => {
    expect(sessionEnd({ ...live, revokedAt: ago(5) }, now, 10)).toBe("revoked");
    expect(sessionEnd({ ...live, revokedAt: ago(5), expiresAt: ago(1) }, now, 10)).toBe("revoked");
  });

  it("ends a session at the moment it expires", () => {
    expect(sessionEnd({ ...live, expiresAt: now }, now, 10)).toBe("expired");
    expect(sessionEnd({ ...live, expiresAt: ahead(0.01) }, now, 10)).toBeNull();
  });

  it("ends an idle session only after the policy's time plus the grace, so the browser's own logout comes first", () => {
    expect(IDLE_GRACE_MINUTES).toBe(2);
    expect(sessionEnd({ ...live, lastSeenAt: ago(10) }, now, 10)).toBeNull();
    expect(sessionEnd({ ...live, lastSeenAt: ago(12) }, now, 10)).toBeNull();
    expect(sessionEnd({ ...live, lastSeenAt: ago(12.1) }, now, 10)).toBe("idle");
  });

  it("never ends a session for being idle when the policy turns that off", () => {
    expect(sessionEnd({ ...live, lastSeenAt: ago(600) }, now, 0)).toBeNull();
  });

  it("follows the policy's idle time, not a fixed one", () => {
    expect(sessionEnd({ ...live, lastSeenAt: ago(20) }, now, 30)).toBeNull();
    expect(sessionEnd({ ...live, lastSeenAt: ago(33) }, now, 30)).toBe("idle");
  });
});

describe("shouldTouch and idleWarningAfterSeconds", () => {
  it("writes the last-seen time at most once a minute", () => {
    expect(TOUCH_EVERY_SECONDS).toBe(60);
    expect(shouldTouch(ago(0.5), now)).toBe(false);
    expect(shouldTouch(ago(1), now)).toBe(true);
  });

  it("warns one minute before the idle time ends: after nine minutes for the standard's ten", () => {
    expect(IDLE_WARNING_SECONDS).toBe(60);
    expect(idleWarningAfterSeconds(10)).toBe(540);
    expect(idleWarningAfterSeconds(2)).toBe(60);
    expect(idleWarningAfterSeconds(0)).toBe(0);
  });
});

describe("deviceLabel", () => {
  it("names the browser and the system, not the whole user agent", () => {
    expect(deviceLabel("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")).toBe("Chrome · Windows");
    expect(deviceLabel("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0")).toBe("Edge · Windows");
    expect(deviceLabel("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Safari/605.1.15")).toBe("Safari · macOS");
    expect(deviceLabel("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")).toBe("Safari · iOS");
    expect(deviceLabel("Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36")).toBe("Chrome · Android");
    expect(deviceLabel("Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0")).toBe("Firefox · Linux");
  });

  it("says so when it cannot tell", () => {
    expect(deviceLabel(null)).toBe("Unknown device");
    expect(deviceLabel("")).toBe("Unknown device");
    expect(deviceLabel("curl/8.5.0")).toBe("Unknown device");
  });
});

describe("clientIp", () => {
  it("takes the first address of X-Forwarded-For, else X-Real-IP, else nothing", () => {
    expect(clientIp("10.0.4.36, 172.16.0.1", "192.168.1.1")).toBe("10.0.4.36");
    expect(clientIp(null, " 192.168.1.1 ")).toBe("192.168.1.1");
    expect(clientIp(null, null)).toBeNull();
    expect(clientIp("", "")).toBeNull();
  });

  it("never stores more than a short address", () => {
    expect(clientIp("x".repeat(500), null)).toHaveLength(64);
  });
});
