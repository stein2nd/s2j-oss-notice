import type { SbomParseResult } from "../adapters/sbom-types.js";
import type { OnotConfig } from "../adapters/onot-config.js";

const PLACEHOLDER_DOCUMENT_NAMES = /^(host[-_]?sbom|unknown-product)$/i;

export function resolveNoticeProductName(
  sbom: Pick<SbomParseResult, "documentName" | "describesPackageName">,
  config: OnotConfig | null,
): string {
  const fromSbom = sbom.documentName?.trim();
  const fromDescribes = sbom.describesPackageName?.trim();
  const fromConfig = config?.company?.organization?.trim();

  if (fromSbom && !PLACEHOLDER_DOCUMENT_NAMES.test(fromSbom)) {
    return fromSbom;
  }
  if (fromDescribes) {
    return fromDescribes;
  }
  if (fromConfig) {
    return fromConfig;
  }
  if (fromSbom) {
    return fromSbom;
  }
  return "this product";
}
