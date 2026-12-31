import noticeEn from "./notice.en.json" with { type: "json" };
import noticeJa from "./notice.ja.json" with { type: "json" };

type CatalogEntry = string | { message: string; comment?: string };

type NoticeCatalog = Record<string, CatalogEntry>;

const catalogs: Record<string, NoticeCatalog> = {
  en: noticeEn,
  ja: noticeJa,
};

export const DEFAULT_NOTICE_LOCALE = "en";

export const NOTICE_LOCALES = Object.freeze(Object.keys(catalogs).sort());

const PLACEHOLDER_RE = /%(\d+)\$s/g;

let activeLocale = DEFAULT_NOTICE_LOCALE;

export class NoticeLocaleError extends Error {
  readonly exitCode = 2;

  constructor(message: string) {
    super(message);
    this.name = "NoticeLocaleError";
  }
}

export function getNoticeLocale(): string {
  return activeLocale;
}

export function setNoticeLocale(locale: string): void {
  activeLocale = assertNoticeLocaleSupported(locale);
}

export function withNoticeLocale<T>(locale: string, fn: () => T): T {
  const previous = activeLocale;
  setNoticeLocale(locale);
  try {
    return fn();
  } finally {
    activeLocale = previous;
  }
}

export async function withNoticeLocaleAsync<T>(locale: string, fn: () => Promise<T>): Promise<T> {
  const previous = activeLocale;
  setNoticeLocale(locale);
  try {
    return await fn();
  } finally {
    activeLocale = previous;
  }
}

export function assertNoticeLocaleSupported(locale: string): string {
  const normalized = locale.trim().toLowerCase();
  if (!normalized) {
    throw new NoticeLocaleError("locale must not be empty");
  }
  if (!catalogs[normalized]) {
    throw new NoticeLocaleError(
      `unsupported notice locale: ${locale} (supported: ${NOTICE_LOCALES.join(", ")})`,
    );
  }
  return normalized;
}

function catalogMessage(catalog: NoticeCatalog, key: string): string {
  const entry = catalog[key];
  if (entry === undefined) {
    throw new Error(`unknown message key: ${key}`);
  }
  return typeof entry === "string" ? entry : entry.message;
}

function requiredArgCount(template: string): number {
  let max = 0;
  for (const match of template.matchAll(PLACEHOLDER_RE)) {
    const index = Number(match[1]);
    if (index > max) {
      max = index;
    }
  }
  return max;
}

export function formatMsg(locale: string, key: string, args: readonly string[]): string {
  const catalog = catalogs[locale];
  if (!catalog) {
    throw new NoticeLocaleError(`unknown locale: ${locale}`);
  }

  const template = catalogMessage(catalog, key);
  const needed = requiredArgCount(template);
  if (args.length < needed) {
    throw new Error(`missing arguments for ${key}: need ${needed}, got ${args.length}`);
  }

  const formatted = template.replace(PLACEHOLDER_RE, (_, indexRaw: string) => {
    const index = Number(indexRaw) - 1;
    if (index < 0 || index >= args.length) {
      throw new Error(`missing argument %${indexRaw}$s for ${key}`);
    }
    return args[index] ?? "";
  });

  return formatted.replace(/%%/g, "%");
}

export function t(key: string, ...args: string[]): string {
  return formatMsg(activeLocale, key, args);
}
