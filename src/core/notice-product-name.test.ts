import { describe, expect, it } from "vitest";

import { resolveNoticeProductName } from "./notice-product-name.js";

describe("resolveNoticeProductName", () => {
  it("uses DESCRIBES package when document name is host-sbom", () => {
    expect(
      resolveNoticeProductName(
        {
          documentName: "host-sbom",
          describesPackageName: "S2J Cozy Brew",
        },
        null,
      ),
    ).toBe("S2J Cozy Brew");
  });

  it("keeps explicit SBOM document names", () => {
    expect(
      resolveNoticeProductName(
        {
          documentName: "SPDX-Tools-v2.0",
          describesPackageName: "Other",
        },
        null,
      ),
    ).toBe("SPDX-Tools-v2.0");
  });
});
