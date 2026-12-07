import type { OnotConfig } from "../adapters/onot-config.js";
import type { PackageRecord } from "../types/notice.js";
import type { NoticeDocument } from "../types/notice.js";
import { normalizePackages } from "./normalizer.js";

type LockfileParse = {
  packages: PackageRecord[];
  warnings: string[];
};

export function buildNoticeFromLockfile(
  parse: LockfileParse,
  config?: OnotConfig | null,
): NoticeDocument {
  const organization = config?.company?.organization?.trim();
  const title = organization ? `OSS Notice for ${organization}` : "Open Source Acknowledgements";

  return {
    title,
    generatedAt: new Date().toISOString(),
    packages: normalizePackages(parse.packages),
    warnings: [...parse.warnings],
    company: config?.company ?? null,
  };
}
