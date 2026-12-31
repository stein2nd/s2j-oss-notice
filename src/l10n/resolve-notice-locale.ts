import type { OnotConfig } from "../adapters/onot-config.js";
import { assertNoticeLocaleSupported, DEFAULT_NOTICE_LOCALE } from "./format-msg.js";

/**
 * CLI `--locale` wins over `onot.yaml` `locale:`. Default `en`.
 * Acknowledgements should pass `pipeline.noticeLocale` as `--locale` on the child process.
 */
export function resolveNoticeLocale(options: {
  locale?: string | null;
  config?: OnotConfig | null;
}): string {
  const fromCli = options.locale?.trim();
  if (fromCli) {
    return assertNoticeLocaleSupported(fromCli);
  }
  const fromConfig = options.config?.locale?.trim();
  if (fromConfig) {
    return assertNoticeLocaleSupported(fromConfig);
  }
  return DEFAULT_NOTICE_LOCALE;
}
