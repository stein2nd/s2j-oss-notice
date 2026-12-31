import type { OnotCompanyConfig } from "../../adapters/onot-config.js";
import { t } from "../../l10n/format-msg.js";

export function copyrightNoticeLine(company: OnotCompanyConfig | null | undefined): string | null {
  if (!company) {
    return null;
  }
  const holder = company.copyright_holder?.trim() || company.organization?.trim();
  const year = company.copyright_year;
  if (!holder || year === undefined || year === null) {
    return null;
  }
  return t("notice.copyright", String(year), holder);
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
  return t("notice.offer.copyright", String(year), holder);
}

export function offerOfSourceParagraphs(company: OnotCompanyConfig | null | undefined): string[] {
  const lines = [t("notice.offer.lead")];

  const url = company?.source_download_url?.trim();
  if (url) {
    lines.push(t("notice.offer.source_url", url));
  }

  const email = company?.contact_email?.trim();
  if (email) {
    lines.push(t("notice.offer.contact", email));
  }

  const offerCopyright = offerOfSourceCopyrightLine(company);
  if (offerCopyright) {
    lines.push(offerCopyright);
  }

  return lines;
}
