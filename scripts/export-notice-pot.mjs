#!/usr/bin/env node
/**
 * Export src/l10n/notice.en.json to gettext .pot (msgctxt = logical key).
 * Usage: node scripts/export-notice-pot.mjs [output path]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { poEscape } from "./po-catalog.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = join(root, "src/l10n/notice.en.json");
const defaultOut = join(root, "l10n/gettext/notice.pot");
const outPath = resolve(process.argv[2] ?? defaultOut);
mkdirSync(dirname(outPath), { recursive: true });

const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));
const keys = Object.keys(catalog).sort();

const lines = [
  "# S2J OSS Notice boilerplate (notice.*). Generated from notice.en.json",
  "#, fuzzy",
  'msgid ""',
  'msgstr ""',
  '"Content-Type: text/plain; charset=UTF-8\\n"',
  "",
];

for (const key of keys) {
  const entry = catalog[key];
  const message = typeof entry === "string" ? entry : entry.message;
  const comment = typeof entry === "object" && entry.comment ? entry.comment : undefined;
  if (comment) {
    lines.push(`#. ${comment}`);
  }
  lines.push(`msgctxt "${key}"`);
  lines.push(`msgid ${poEscape(message)}`);
  lines.push('msgstr ""');
  lines.push("");
}

writeFileSync(outPath, `${lines.join("\n")}\n`, "utf8");
console.log(`wrote ${outPath} (${keys.length} entries)`);
