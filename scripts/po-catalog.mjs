/**
 * Minimal gettext .po parser for notice.* catalogs (msgctxt + msgid + msgstr).
 */

export function poEscape(value) {
  return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n")}"`;
}

export function poUnescape(quoted) {
  return quoted.replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\\\/g, "\\");
}

/**
 * @param {string} text
 * @returns {Array<{ context: string, msgid: string, msgstr: string, fuzzy: boolean, obsolete: boolean }>}
 */
export function parsePoCatalog(text) {
  const entries = [];
  const blocks = text.split(/\n\n+/);

  for (const block of blocks) {
    const lines = block.split("\n");
    if (lines.every((line) => line.startsWith("#") || line.trim() === "")) {
      continue;
    }

    let fuzzy = false;
    let obsolete = false;
    let context = "";
    let msgid = "";
    let msgstr = "";
    let mode = null;

    for (const line of lines) {
      if (line.startsWith("#, ") && line.includes("fuzzy")) {
        fuzzy = true;
        continue;
      }
      if (line.startsWith("#~")) {
        obsolete = true;
        continue;
      }
      if (line.startsWith("#")) {
        continue;
      }

      const ctxt = line.match(/^msgctxt (.+)$/);
      if (ctxt) {
        context = readPoString(ctxt[1], "");
        mode = "ctxt";
        continue;
      }
      const id = line.match(/^msgid(?:_plural)? (.+)$/);
      if (id && mode !== "str") {
        msgid = readPoString(id[1], msgid);
        mode = "id";
        continue;
      }
      const str = line.match(/^msgstr(?:\[\d+])? (.+)$/);
      if (str) {
        msgstr = readPoString(str[1], msgstr);
        mode = "str";
        continue;
      }
      const cont = line.match(/^"(.*)"$/);
      if (cont && mode) {
        const piece = poUnescape(cont[1]);
        if (mode === "id") {
          msgid += piece;
        } else if (mode === "str") {
          msgstr += piece;
        } else if (mode === "ctxt") {
          context += piece;
        }
      }
    }

    if (!context || obsolete) {
      continue;
    }
    entries.push({ context, msgid, msgstr, fuzzy, obsolete });
  }

  return entries;
}

function readPoString(firstToken, previous) {
  if (firstToken === '""' && previous === "") {
    return "";
  }
  if (firstToken.startsWith('"') && firstToken.endsWith('"')) {
    return poUnescape(firstToken.slice(1, -1));
  }
  return previous;
}

/**
 * @param {string} locale e.g. ja
 * @param {Record<string, string>} enCatalog
 * @param {Record<string, string>} localeCatalog
 */
export function renderPoFromJson(locale, enCatalog, localeCatalog) {
  const keys = Object.keys(enCatalog).sort();
  const lines = [
    `# S2J OSS Notice — ${locale}.po (msgctxt = notice.*).`,
    `# Run: npm run l10n:export-pot && msgmerge -U l10n/gettext/${locale}.po l10n/gettext/notice.pot`,
    'msgid ""',
    'msgstr ""',
    '"Content-Type: text/plain; charset=UTF-8\\n"',
    "",
  ];

  for (const key of keys) {
    const msgid = enCatalog[key];
    const msgstr = localeCatalog[key];
    if (msgid === undefined) {
      continue;
    }
    lines.push(`msgctxt ${poEscape(key)}`);
    lines.push(`msgid ${poEscape(msgid)}`);
    lines.push(`msgstr ${poEscape(msgstr ?? "")}`);
    lines.push("");
  }

  return `${lines.join("\n")}\n`;
}
