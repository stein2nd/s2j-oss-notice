#!/usr/bin/env node
/**
 * Sync l10n/gettext/<locale>.po → src/l10n/notice.<locale>.json (msgstr only).
 * Usage: node scripts/sync-notice-po-to-json.mjs [locale]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { parsePoCatalog } from "./po-catalog.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const locale = (process.argv[2] ?? "ja").trim().toLowerCase();
if (!locale || locale === "en") {
  console.error("error: locale must be a non-en code (e.g. ja)");
  process.exit(1);
}

const enPath = join(root, "src/l10n/notice.en.json");
const poPath = join(root, "l10n/gettext", `${locale}.po`);
const outPath = join(root, "src/l10n", `notice.${locale}.json`);

const enCatalog = JSON.parse(readFileSync(enPath, "utf8"));
const poText = readFileSync(poPath, "utf8");
const entries = parsePoCatalog(poText);
const byContext = new Map(entries.map((e) => [e.context, e]));

const out = {};
const errors = [];

for (const key of Object.keys(enCatalog).sort()) {
  const expectedId = typeof enCatalog[key] === "string" ? enCatalog[key] : enCatalog[key].message;
  const row = byContext.get(key);
  if (!row) {
    errors.push(`missing msgctxt ${key} in ${poPath}`);
    continue;
  }
  if (row.fuzzy) {
    errors.push(`fuzzy entry not allowed: ${key}`);
  }
  if (row.msgid !== expectedId) {
    errors.push(`msgid mismatch for ${key} (po does not match notice.en.json)`);
  }
  if (!row.msgstr.trim()) {
    errors.push(`empty msgstr for ${key}`);
    continue;
  }
  out[key] = row.msgstr;
}

if (errors.length > 0) {
  for (const message of errors) {
    console.error(`error: ${message}`);
  }
  process.exit(1);
}

writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`, "utf8");
console.log(`wrote ${outPath} (${Object.keys(out).length} keys from ${poPath})`);
