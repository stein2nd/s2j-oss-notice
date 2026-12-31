import { describe, expect, it } from "vitest";

import { resolveNoticeLocale } from "./resolve-notice-locale.js";

describe("resolveNoticeLocale", () => {
  it("defaults to en", () => {
    expect(resolveNoticeLocale({})).toBe("en");
  });

  it("uses onot.yaml locale when CLI omitted", () => {
    expect(resolveNoticeLocale({ config: { locale: "ja" } })).toBe("ja");
  });

  it("prefers CLI over config", () => {
    expect(resolveNoticeLocale({ locale: "en", config: { locale: "ja" } })).toBe("en");
  });
});
