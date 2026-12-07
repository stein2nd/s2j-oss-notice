import { access } from "node:fs/promises";
import { constants } from "node:fs";
import { join } from "node:path";

export const INIT_PRESET_NAMES = ["macos-app", "ios-app", "wordpress", "dir"] as const;
export type InitPresetName = (typeof INIT_PRESET_NAMES)[number];

export function isInitPresetName(value: string): value is InitPresetName {
  return (INIT_PRESET_NAMES as readonly string[]).includes(value);
}

export function defaultOnotTemplatePath(packageRoot: string): string {
  return join(packageRoot, "config", "onot.yaml.example");
}

export function onotTemplateCandidates(packageRoot: string, preset: InitPresetName): string[] {
  if (preset === "dir") {
    return [join(packageRoot, "config", "presets", "shared", "onot.yaml.example")];
  }
  return [join(packageRoot, "config", "presets", preset, "onot.yaml.example")];
}

export async function resolveOnotTemplatePath(
  packageRoot: string,
  preset: InitPresetName | undefined,
): Promise<string | null> {
  const candidates = preset
    ? onotTemplateCandidates(packageRoot, preset)
    : [defaultOnotTemplatePath(packageRoot)];

  for (const path of candidates) {
    try {
      await access(path, constants.R_OK);
      return path;
    } catch {
      // try next
    }
  }
  return null;
}
