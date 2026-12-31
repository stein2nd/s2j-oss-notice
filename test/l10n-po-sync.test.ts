import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// @ts-expect-error — .mjs helper
import { parsePoCatalog } from "../scripts/po-catalog.mjs";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const en = JSON.parse(readFileSync(join(root, "src/l10n/notice.en.json"), "utf8")) as Record<
  string,
  string
>;

describe("l10n gettext po", () => {
  it("ja.po covers notice.en.json with matching msgid", () => {
    const poText = readFileSync(join(root, "l10n/gettext/ja.po"), "utf8");
    const entries = parsePoCatalog(poText) as Array<{
      context: string;
      msgid: string;
      msgstr: string;
      fuzzy: boolean;
    }>;
    const byKey = new Map(entries.map((e) => [e.context, e]));

    for (const key of Object.keys(en).sort()) {
      const row = byKey.get(key);
      expect(row, key).toBeDefined();
      expect(row!.msgid).toBe(en[key]);
      expect(row!.msgstr.length).toBeGreaterThan(0);
      expect(row!.fuzzy).toBe(false);
    }
  });
});
