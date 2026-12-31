import type { SbomParseResult } from "../adapters/sbom-types.js";
import type { OnotConfig } from "../adapters/onot-config.js";
import type { NoticeDocument } from "../types/notice.js";
import { t } from "../l10n/format-msg.js";
import { resolveNoticeProductName } from "./notice-product-name.js";
import { normalizePackages } from "./normalizer.js";

export function buildNoticeDocument(
  spdx: SbomParseResult,
  config: OnotConfig | null,
): NoticeDocument {
  const productName = resolveNoticeProductName(spdx, config);
  const title = t("notice.title", productName);
  const generatedAt = new Date().toISOString();

  return {
    title,
    generatedAt,
    packages: normalizePackages(spdx.packages),
    warnings: [...spdx.warnings],
    company: config?.company ?? null,
  };
}
