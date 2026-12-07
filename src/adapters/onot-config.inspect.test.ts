import { describe, expect, it } from "vitest";

import { inspectOnotConfig } from "./onot-config.js";

describe("inspectOnotConfig", () => {
  it("accepts onot 1.2.x company nesting", () => {
    const rows = inspectOnotConfig({
      company: { organization: "S2J", copyright_year: 2026 },
    });
    expect(rows.some((row) => row.name === "onot.yaml company" && row.status === "OK")).toBe(true);
  });

  it("rejects legacy top-level company fields", () => {
    const rows = inspectOnotConfig({ organization: "Legacy" });
    expect(rows.some((row) => row.status === "FAIL" && row.detail?.includes("company:"))).toBe(
      true,
    );
  });
});
