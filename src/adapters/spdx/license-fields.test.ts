import { describe, expect, it } from "vitest";

import { formatSpdxCopyrightText, pickSpdxPackageLicense } from "./license-fields.js";

describe("pickSpdxPackageLicense", () => {
  it("falls back to licenseDeclared when concluded is NOASSERTION", () => {
    expect(
      pickSpdxPackageLicense({
        licenseConcluded: "NOASSERTION",
        licenseDeclared: "GPL-3.0-or-later",
      }),
    ).toBe("GPL-3.0-or-later");
  });

  it("prefers licenseConcluded when present", () => {
    expect(
      pickSpdxPackageLicense({
        licenseConcluded: "MIT",
        licenseDeclared: "Apache-2.0",
      }),
    ).toBe("MIT");
  });
});

describe("formatSpdxCopyrightText", () => {
  it("treats NOASSERTION as absent", () => {
    expect(formatSpdxCopyrightText("NOASSERTION")).toBeNull();
    expect(formatSpdxCopyrightText("Copyright Example")).toBe("Copyright Example");
  });
});
