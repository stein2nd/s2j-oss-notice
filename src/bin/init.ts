import { copyFile, access } from "node:fs/promises";
import { constants } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Command } from "commander";

import {
  isInitPresetName,
  resolveOnotTemplatePath,
  INIT_PRESET_NAMES,
} from "../init/onot-template.js";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

export async function runInitCommand(argv: string[]): Promise<number> {
  const program = new Command();
  program
    .option("--preset <name>", `host preset (${INIT_PRESET_NAMES.join(" | ")})`)
    .option("-f, --force", "overwrite existing onot.yaml")
    .option("-o, --output <path>", "output path", "onot.yaml")
    .option("--cwd <dir>", "host directory", process.cwd());

  program.parse(argv, { from: "user" });
  const opts = program.opts<{
    preset?: string;
    force?: boolean;
    output?: string;
    cwd?: string;
  }>();

  const presetRaw = opts.preset?.trim();
  if (presetRaw && !isInitPresetName(presetRaw)) {
    console.error(
      `error: unknown preset "${presetRaw}" (expected: ${INIT_PRESET_NAMES.join(" | ")})`,
    );
    return 1;
  }

  const hostRoot = resolve(opts.cwd ?? process.cwd());
  const dest = resolve(hostRoot, opts.output ?? "onot.yaml");

  const template = await resolveOnotTemplatePath(
    packageRoot,
    presetRaw as (typeof INIT_PRESET_NAMES)[number] | undefined,
  );
  if (!template) {
    console.error(`error: onot.yaml template not found for preset ${presetRaw ?? "(default)"}`);
    return 2;
  }

  let exists = true;
  try {
    await access(dest, constants.F_OK);
  } catch {
    exists = false;
  }

  if (exists && !opts.force) {
    console.warn(`warn: ${dest} already exists (use --force to overwrite)`);
    return 0;
  }

  await copyFile(template, dest);
  console.log(`wrote ${dest}`);
  if (presetRaw) {
    console.log(
      `Template: ${presetRaw} (synced with s2j-acknowledgements presets; full pipeline: s2j-acknowledgements init --preset ${presetRaw})`,
    );
  } else {
    console.log(
      "For preset-specific comments: s2j-oss-notice init --preset macos-app | ios-app | wordpress | dir",
    );
    console.log(
      "For full Ack host setup (ack.config.json, Syft): s2j-acknowledgements init --preset <name>",
    );
  }
  return 0;
}
