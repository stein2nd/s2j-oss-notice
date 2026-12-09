import { describe, expect, it } from "vitest";

import { parseSpdxDocument } from "../adapters/spdx/parse-spdx-json.js";
import { renderOnotMarkdown } from "../renderers/onot-markdown/render.js";
import { buildNoticeDocument } from "./build-notice.js";

describe("buildNoticeDocument + config", () => {
  it("uses company metadata in Offer of Source", async () => {
    const raw = {
      SPDXID: "SPDXRef-DOCUMENT",
      spdxVersion: "SPDX-2.3",
      name: "Demo",
      packages: [],
    };
    const spdx = parseSpdxDocument(raw);
    const config = {
      company: {
        organization: "S2J",
        copyright_holder: "S2J",
        copyright_year: 2026,
        contact_email: "oss@example.com",
        source_download_url: "https://example.com/src",
      },
    };
    const notice = buildNoticeDocument(spdx, config);
    const { content } = renderOnotMarkdown(notice, []);
    expect(content).toContain("Copyright © 2026 S2J");
    expect(content).toContain("https://example.com/src");
    expect(content).toContain("oss@example.com");
    expect(content).toContain("Copyright 2026 S2J");
    expect(content).toMatch(/_Generated: \d{4}-\d{2}-\d{2}_/);
  });
});
