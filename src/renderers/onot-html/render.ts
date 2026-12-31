import { TOOL_VERSION } from "../../compat/tool-version.js";
import { getNoticeLocale, t } from "../../l10n/format-msg.js";
import type { ExtractedLicense, NoticeDocument } from "../../types/notice.js";
import { buildLicenseBlocks, componentsRows } from "../onot-shared/licenses.js";
import { copyrightNoticeLine, offerOfSourceParagraphs } from "../onot-shared/offer-of-source.js";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderOnotHtml(doc: NoticeDocument, extracted: ExtractedLicense[]): string {
  const { blocks } = buildLicenseBlocks(doc.packages, extracted);
  const rows = componentsRows(doc)
    .map(
      (pkg) =>
        `<tr><td>${escapeHtml(pkg.name)}</td><td>${escapeHtml(pkg.version)}</td><td>${escapeHtml(pkg.licenseSpdx ?? "(unknown)")}</td><td>${escapeHtml(pkg.copyright ?? "")}</td></tr>`,
    )
    .join("\n");

  const licenseSections = blocks
    .map((block) => {
      const body = escapeHtml(block.text ?? "(License text not available offline.)");
      return `<h3>${escapeHtml(block.heading)} (<code>${escapeHtml(block.licenseId)}</code>)</h3>
<p>Used by: ${escapeHtml(block.usedBy.join(", "))}</p>
<pre>${body}</pre>`;
    })
    .join("\n");

  const copyrightLine = copyrightNoticeLine(doc.company);

  return `<!DOCTYPE html>
<html lang="${escapeHtml(getNoticeLocale())}">
<head>
<meta charset="utf-8">
<title>${escapeHtml(doc.title)}</title>
</head>
<body>
<h1>${escapeHtml(doc.title)}</h1>
<p>${escapeHtml(t("notice.intro"))}</p>
${copyrightLine ? `<p>${escapeHtml(copyrightLine)}</p>` : ""}
<h2>Components</h2>
<table>
<thead><tr><th>Name</th><th>Version</th><th>License</th><th>Copyright</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
<h2>Licenses</h2>
${licenseSections || "<p><em>No license entries were generated.</em></p>"}
<h2 id="offer">${escapeHtml(t("notice.heading.offer"))}</h2>
${offerOfSourceParagraphs(doc.company)
  .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
  .join("\n")}
<p class="generator">${escapeHtml(t("notice.generator", "s2j-oss-notice", TOOL_VERSION))}</p>
</body>
</html>
`;
}
