#!/usr/bin/env node
/**
 * Build l10n/gettext/<locale>.po from notice.en.json + notice.<locale>.json (bootstrap / round-trip).
 * Usage: node scripts/bootstrap-notice-po.mjs [locale]
 */
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { renderPoFromJson } from "./po-catalog.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const locale = (process.argv[2] ?? "ja").trim().toLowerCase();
const gettextDir = join(root, "l10n/gettext");
mkdirSync(gettextDir, { recursive: true });

const en = JSON.parse(readFileSync(join(root, "src/l10n/notice.en.json"), "utf8"));
const loc = JSON.parse(readFileSync(join(root, `src/l10n/notice.${locale}.json`), "utf8"));
const outPath = join(gettextDir, `${locale}.po`);

writeFileSync(outPath, renderPoFromJson(locale, en, loc), "utf8");
console.log(`wrote ${outPath}`);
