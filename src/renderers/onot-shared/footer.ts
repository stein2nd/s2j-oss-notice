import type { OnotCompanyConfig } from "../../adapters/onot-config.js";
import { TOOL_VERSION } from "../../compat/tool-version.js";
import { t } from "../../l10n/format-msg.js";
import { offerOfSourceParagraphs } from "./offer-of-source.js";

export function onotFooterLines(company?: OnotCompanyConfig | null): string[] {
  return [
    t("notice.heading.offer"),
    "-".repeat(40),
    ...offerOfSourceParagraphs(company),
    "",
    t("notice.generator", "s2j-oss-notice", TOOL_VERSION),
    "",
  ];
}
