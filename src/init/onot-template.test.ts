import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { resolveOnotTemplatePath } from "./onot-template.js";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

describe("resolveOnotTemplatePath", () => {
  it("resolves default template without preset", async () => {
    const path = await resolveOnotTemplatePath(packageRoot, undefined);
    expect(path).toBe(join(packageRoot, "config", "onot.yaml.example"));
  });

  it("resolves macos-app preset", async () => {
    const path = await resolveOnotTemplatePath(packageRoot, "macos-app");
    expect(path).toBe(join(packageRoot, "config", "presets", "macos-app", "onot.yaml.example"));
  });

  it("resolves dir via shared only", async () => {
    const path = await resolveOnotTemplatePath(packageRoot, "dir");
    expect(path).toBe(join(packageRoot, "config", "presets", "shared", "onot.yaml.example"));
  });

  it("does not fall back to shared for macos-app when dedicated file is missing", async () => {
    const emptyRoot = join(packageRoot, "test", "fixtures", "init-template-empty");
    const path = await resolveOnotTemplatePath(emptyRoot, "macos-app");
    expect(path).toBeNull();
  });
});
