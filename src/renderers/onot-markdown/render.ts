import { TOOL_VERSION } from "../../compat/tool-version.js";
import { t } from "../../l10n/format-msg.js";
import type { ExtractedLicense, NoticeDocument } from "../../types/notice.js";
import { buildLicenseBlocks, componentsRows } from "../onot-shared/licenses.js";
import { copyrightNoticeLine, offerOfSourceParagraphs } from "../onot-shared/offer-of-source.js";

function escapeTableCell(value: string): string {
  return value.replace(/\|/g, "\\|");
}

function formatGeneratedLine(generatedAt: string): string {
  const day = generatedAt.slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(day)) {
    return t("notice.generated", day);
  }
  const parsed = new Date(generatedAt);
  if (!Number.isNaN(parsed.getTime())) {
    return t("notice.generated", parsed.toISOString().slice(0, 10));
  }
  return t("notice.generated", generatedAt);
}

function componentsTable(doc: NoticeDocument): string {
  const lines = [
    `| ${t("notice.table.name")} | ${t("notice.table.version")} | ${t("notice.table.license")} | ${t("notice.table.copyright")} |`,
    "|---|---|---|---|",
    ...componentsRows(doc).map((pkg) => {
      const license = pkg.licenseSpdx ?? "(unknown)";
      const copyright = pkg.copyright?.trim() ?? "";
      return `| ${escapeTableCell(pkg.name)} | ${escapeTableCell(pkg.version)} | ${escapeTableCell(license)} | ${escapeTableCell(copyright)} |`;
    }),
  ];
  return lines.join("\n");
}

function licensesMarkdown(blocks: ReturnType<typeof buildLicenseBlocks>["blocks"]): string {
  const parts: string[] = [];
  for (const block of blocks) {
    const heading = t("notice.license.heading_md", block.heading, block.licenseId);
    parts.push(`### ${heading} (\`${block.licenseId}\`)`);
    parts.push(t("notice.license.used_by", block.usedBy.join(", ")));
    parts.push("");
    parts.push("```text");
    for (const line of (block.text ?? t("notice.license.text_missing")).split(/\n/)) {
      parts.push(line);
    }
    parts.push("```");
  }
  if (parts.length === 0) {
    return `_${t("notice.license.empty")}_`;
  }
  return parts.join("\n").trimEnd();
}

export type RenderMarkdownResult = {
  content: string;
  warnings: string[];
};

export function renderOnotMarkdown(
  doc: NoticeDocument,
  extractedLicenses: ExtractedLicense[],
): RenderMarkdownResult {
  const { blocks, warnings: licenseWarnings } = buildLicenseBlocks(doc.packages, extractedLicenses);

  const copyrightLine = copyrightNoticeLine(doc.company);
  const intro = [t("notice.intro")];
  if (copyrightLine) {
    intro.push("", copyrightLine);
  }

  const parts = [
    `# ${doc.title}`,
    "",
    formatGeneratedLine(doc.generatedAt),
    "",
    ...intro,
    "",
    `## ${t("notice.heading.components")}`,
    "",
    componentsTable(doc),
    "",
    `## ${t("notice.heading.licenses")}`,
    licensesMarkdown(blocks),
    "",
    `## ${t("notice.heading.offer")}`,
    "",
    ...offerOfSourceParagraphs(doc.company),
    "",
    t("notice.generator", "s2j-oss-notice", TOOL_VERSION),
    "",
  ];

  return {
    content: parts.join("\n"),
    warnings: [...doc.warnings, ...licenseWarnings],
  };
}
