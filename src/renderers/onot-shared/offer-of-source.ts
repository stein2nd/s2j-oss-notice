import type { OnotCompanyConfig } from "../../adapters/onot-config.js";

export function copyrightNoticeLine(company: OnotCompanyConfig | null | undefined): string | null {
  if (!company) {
    return null;
  }
  const holder = company.copyright_holder?.trim() || company.organization?.trim();
  const year = company.copyright_year;
  if (!holder || year === undefined || year === null) {
    return null;
  }
  return `Copyright © ${year} ${holder}. All rights reserved.`;
}

export function offerOfSourceCopyrightLine(
  company: OnotCompanyConfig | null | undefined,
): string | null {
  if (!company) {
    return null;
  }
  const holder = company.copyright_holder?.trim() || company.organization?.trim();
  const year = company.copyright_year;
  if (!holder || year === undefined || year === null) {
    return null;
  }
  return `Copyright ${year} ${holder}`;
}

export function offerOfSourceParagraphs(company: OnotCompanyConfig | null | undefined): string[] {
  const lines = [
    "This product contains open source software. Where required by the applicable license, you may obtain the corresponding source code.",
  ];

  const url = company?.source_download_url?.trim();
  if (url) {
    lines.push(`Source code is available at ${url}.`);
  }

  const email = company?.contact_email?.trim();
  if (email) {
    lines.push(`For questions about open source compliance, contact ${email}.`);
  }

  const offerCopyright = offerOfSourceCopyrightLine(company);
  if (offerCopyright) {
    lines.push(offerCopyright);
  }

  return lines;
}
