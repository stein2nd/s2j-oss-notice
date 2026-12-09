import type { ExtractedLicense, PackageRecord } from "../types/notice.js";

export type SbomParseResult = {
  documentName: string;
  /** SPDX DESCRIBES target package name (Ack `host-sbom` SBOMs). */
  describesPackageName: string | null;
  packages: PackageRecord[];
  extractedLicenses: ExtractedLicense[];
  warnings: string[];
};
