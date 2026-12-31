import { readFile } from "node:fs/promises";

import { parse as parseYaml } from "yaml";

export type OnotCompanyConfig = {
  organization?: string;
  copyright_holder?: string;
  copyright_year?: number;
  contact_email?: string;
  source_download_url?: string;
};

export type OnotConfig = {
  company?: OnotCompanyConfig;
  /** Notice boilerplate locale (ADR-007 phase B). Default `en` when omitted. */
  locale?: string;
};

export type OnotConfigInspectRow = {
  name: string;
  status: "OK" | "FAIL";
  detail?: string;
};

const LEGACY_TOP_LEVEL_KEYS = [
  "organization",
  "copyright_holder",
  "copyright_year",
  "contact_email",
  "source_download_url",
] as const;

export function inspectOnotConfig(parsed: unknown): OnotConfigInspectRow[] {
  const rows: OnotConfigInspectRow[] = [];

  if (!parsed || typeof parsed !== "object") {
    rows.push({
      name: "onot.yaml structure",
      status: "FAIL",
      detail: "root must be a mapping",
    });
    return rows;
  }

  const record = parsed as Record<string, unknown>;
  const legacy = LEGACY_TOP_LEVEL_KEYS.filter((key) => record[key] !== undefined);
  if (legacy.length > 0 && record.company === undefined) {
    rows.push({
      name: "onot.yaml company",
      status: "FAIL",
      detail: `onot 1.2.x expects company: nesting (found top-level: ${legacy.join(", ")})`,
    });
    return rows;
  }

  if (record.company === undefined) {
    rows.push({
      name: "onot.yaml company",
      status: "FAIL",
      detail: "missing company: (onot 1.2.x)",
    });
    return rows;
  }

  if (!record.company || typeof record.company !== "object") {
    rows.push({
      name: "onot.yaml company",
      status: "FAIL",
      detail: "company must be a mapping",
    });
    return rows;
  }

  const company = record.company as OnotCompanyConfig;
  rows.push({
    name: "onot.yaml company",
    status: "OK",
    detail: "onot 1.2.x nesting present",
  });

  const org = company.organization?.trim();
  rows.push({
    name: "onot.yaml company.organization",
    status: org ? "OK" : "OK",
    detail: org ? org : "empty (customize before release)",
  });

  return rows;
}

export async function loadOnotConfig(path: string | undefined): Promise<OnotConfig | null> {
  if (!path) {
    return null;
  }

  let text: string;
  try {
    text = await readFile(path, "utf8");
  } catch {
    throw new OnotConfigError(`config could not be read: ${path}`, 4);
  }

  let parsed: unknown;
  try {
    parsed = parseYaml(text);
  } catch {
    throw new OnotConfigError("invalid configuration YAML", 4);
  }

  if (!parsed || typeof parsed !== "object") {
    throw new OnotConfigError("invalid configuration structure", 4);
  }

  return parsed as OnotConfig;
}

export class OnotConfigError extends Error {
  readonly exitCode: number;

  constructor(message: string, exitCode = 4) {
    super(message);
    this.name = "OnotConfigError";
    this.exitCode = exitCode;
  }
}
