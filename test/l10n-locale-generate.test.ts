import { mkdtemp, readFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { runGenerate } from "../src/core/generate.js";

const fixtureDir = join(fileURLToPath(new URL(".", import.meta.url)), "fixtures");

describe("notice locale (ADR-007 phase B)", () => {
  it("renders Japanese boilerplate with --locale ja", async () => {
    const outDir = await mkdtemp(join(tmpdir(), "s2j-l10n-ja-"));
    const result = await runGenerate({
      input: join(fixtureDir, "slice-minimal.spdx.json"),
      formats: ["md"],
      outputDir: outDir,
      locale: "ja",
      offline: true,
      quiet: true,
    });

    const path = result.written?.[0]?.path;
    expect(path).toBeDefined();
    const content = await readFile(path!, "utf8");
    expect(content).toContain("## コンポーネント");
    expect(content).toContain("向け OSS 告知");
    expect(content).not.toContain("## Components");
  });

  it("rejects unknown locale", async () => {
    const outDir = await mkdtemp(join(tmpdir(), "s2j-l10n-bad-"));
    await expect(
      runGenerate({
        input: join(fixtureDir, "slice-minimal.spdx.json"),
        formats: ["md"],
        outputDir: outDir,
        locale: "fr",
        offline: true,
      }),
    ).rejects.toThrow(/unsupported notice locale/);
  });
});
