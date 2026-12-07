#!/usr/bin/env node
/**
 * Copy onot.yaml.example from sibling s2j-acknowledgements into config/presets/.
 * Canonical source: stein2nd/s2j-acknowledgements presets/ (ADR-006 C1).
 */
import { copyFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const packageRoot = resolve(scriptDir, "..");
const defaultAckRoot = resolve(packageRoot, "../s2j-acknowledgements");
const ackRoot = process.env.ACK_REPO?.trim() ? resolve(process.env.ACK_REPO) : defaultAckRoot;

const PRESET_DIRS = ["macos-app", "ios-app", "wordpress", "shared"];

async function main() {
  if (!existsSync(join(ackRoot, "presets"))) {
    console.error(`error: Ack presets not found at ${ackRoot} (set ACK_REPO)`);
    process.exit(1);
  }

  for (const name of PRESET_DIRS) {
    const src = join(ackRoot, "presets", name, "onot.yaml.example");
    if (!existsSync(src)) {
      console.error(`error: missing ${src}`);
      process.exit(1);
    }
    const destDir = join(packageRoot, "config", "presets", name);
    const dest = join(destDir, "onot.yaml.example");
    await mkdir(destDir, { recursive: true });
    await copyFile(src, dest);
    console.log(`synced ${name} -> config/presets/${name}/onot.yaml.example`);
  }

  const sharedExample = join(packageRoot, "config", "presets", "shared", "onot.yaml.example");
  const defaultExample = join(packageRoot, "config", "onot.yaml.example");
  await copyFile(sharedExample, defaultExample);
  console.log("synced shared -> config/onot.yaml.example (default init template)");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
