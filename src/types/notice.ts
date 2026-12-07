export type PackageRecord = {
  name: string;
  version: string;
  ecosystem: "spdx" | "cyclonedx" | "composer" | "npm" | "unknown";
  licenseSpdx: string | null;
  licenseText: string | null;
  copyright: string | null;
  homepage: string | null;
  repository: string | null;
  description: string | null;
};

import type { OnotCompanyConfig } from "../adapters/onot-config.js";

export type NoticeDocument = {
  title: string;
  generatedAt: string;
  packages: PackageRecord[];
  warnings: string[];
  /** From `onot.yaml` `company:` (onot 1.2.x). Drives copyright line and Offer of Source. */
  company: OnotCompanyConfig | null;
};

export type ExtractedLicense = {
  licenseId: string;
  name: string;
  extractText: string;
};
