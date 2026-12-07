import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const presets = ["macos-app", "ios-app", "wordpress", "shared"] as const;

function resolveAckRoot(): string | null {
  const env = process.env.ACK_REPO?.trim();
  if (env && existsSync(join(env, "presets"))) {
    return env;
  }
  for (const rel of ["../s2j-acknowledgements", "_ack/s2j-acknowledgements"]) {
    const candidate = join(root, rel);
    if (existsSync(join(candidate, "presets"))) {
      return candidate;
    }
  }
  return null;
}

const ackRoot = resolveAckRoot();

describe("Ack preset onot.yaml parity (C1)", () => {
  it.skipIf(!ackRoot)("bundled config/presets matches Ack examples (byte-identical)", async () => {
    for (const name of presets) {
      const ackPath = join(ackRoot!, "presets", name, "onot.yaml.example");
      const localPath = join(root, "config", "presets", name, "onot.yaml.example");
      expect(existsSync(localPath), localPath).toBe(true);
      const ack = await readFile(ackPath, "utf8");
      const local = await readFile(localPath, "utf8");
      expect(local).toBe(ack);
    }

    const shared = await readFile(
      join(root, "config", "presets", "shared", "onot.yaml.example"),
      "utf8",
    );
    const defaultExample = await readFile(join(root, "config", "onot.yaml.example"), "utf8");
    expect(defaultExample).toBe(shared);
  });
});
