import type { SbomParseResult } from "../adapters/sbom-types.js";
import type { OnotConfig } from "../adapters/onot-config.js";
import type { NoticeDocument } from "../types/notice.js";
import { normalizePackages } from "./normalizer.js";

export function buildNoticeDocument(
  spdx: SbomParseResult,
  config: OnotConfig | null,
): NoticeDocument {
  const fromSbom = spdx.documentName?.trim();
  const fromConfig = config?.company?.organization?.trim();
  const productName = fromSbom || fromConfig || "this product";
  const title = `OSS Notice for ${productName}`;
  const generatedAt = new Date().toISOString();

  return {
    title,
    generatedAt,
    packages: normalizePackages(spdx.packages),
    warnings: [...spdx.warnings],
    company: config?.company ?? null,
  };
}
