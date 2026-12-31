# ADR-007: Notice Markdown ボイラープレートの translation-ready 化

**状態:** 採用 (フェーズ A/B 実装済み)  
**日付:** 2026-12-31  
**起草:** [docs/archive/009-notice-markdown-boilerplate-i18n.md](../archive/009-notice-markdown-boilerplate-i18n.md) (全文・ msgid 表)

## 背景 `{@007-notice-markdown-i18n:s-h001}`

* L1の `OSS_Notice_*.md` は英文ボイラープレートがハードコードされている。S2J では WP Help Tab / About Window が **生成 Markdown をそのまま表示**し、UI 文言だけホストが翻訳する ([WP Help Tab `localization_spec`](https://github.com/stein2nd/s2j-wp-help-tab/blob/main/docs/localization_spec.md))。
* 将来の `locale` 生成と、TypeScript / WordPress `_x()` / Swift `tr()` で **同じ論理キー** (`notice.*`) を共有するため、gettext 方式 `%1$s` でボイラープレートだけを分離する。
* **製品表示名** (`OSS Notice for %1$s` の `%1$s`) は姉妹 [Acknowledgements ADR-007](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/decisions/007-notice-product-name-resolution.md) が優先順の正本。**本 ADR はテンプレートと定型句** を扱う (番号はリポごとに独立)。

## 決定 `{@007-notice-markdown-i18n:s-h002}`

| 項目 | 内容 |
| --- | --- |
| **translation-ready** | ボイラープレートを論理キー + 英文テンプレート (`%1$s`…) に分離。表・ライセンス全文・第三者 Copyright は **引数として訳さない**。 |
| **カタログ (フェーズ A)** | **`src/l10n/notice.en.json` のみ** (フェーズ B で `notice.ja.json` 等) |
| **公開 API** | **`t(key, ...args)`** ([`src/l10n/format-msg.ts`](../../src/l10n/format-msg.ts))。`formatMsg` は内部のみ。 |
| **onot L3 (フェーズ A)** | デフォルト `en` 展開後、[`normalizeNoticeMarkdown`](../../src/compat/normalize-notice-md.ts) **適用直後**に現行ゴールデンと **一致** ([onot-parity.md](../onot-parity.md))。`locale` 切替は **拡張**。 |
| **クロスプラットフォーム** | 論理キー `notice.*` を正本 ID。WP は `_x(英文, 'notice.*', Text Domain)`、Swift は `tr("notice.*")` (archive §4)。 |
| **翻訳者コメント** | JSON 任意 `comment` → フェーズ B で `.pot` `#.` / WP `translators:` (archive §4.5) |

### フェーズ A スコープ (実装の Done 定義) `{@007-notice-markdown-i18n:s-h002a}`

| 区分 | 範囲 |
| --- | --- |
| **必須** | L1 [`onot-markdown`](../../src/renderers/onot-markdown/render.ts) + [`onot-shared`](../../src/renderers/onot-shared/offer-of-source.ts) (offer/footer)。表ヘッダーは **4× `t()`** で組み立て。 |
| **タイトル** | [`build-notice.ts`](../../src/core/build-notice.ts) のみ `t("notice.title", productName)`。`render` は `doc.title` をそのまま使用。 |
| **推奨** | HTML/PDF が shared と同じ `t()` で intro / Offer / generator |
| **対象外** | L0 [`acknowledgements-markdown`](../../src/renderers/acknowledgements-markdown/render.ts)、Text レンダラ (ハードコード維持)、非 `en` カタログ |

### フェーズ B (本 ADR では実装しない) `{@007-notice-markdown-i18n:s-h002b}`

| 項目 | 方針 |
| --- | --- |
| **ロケール** | 推奨: 姉妹 `ack.config` の `pipeline.noticeLocale` (正式名は Acknowledgements ADR) → 子プロセス `generate`。上書き: `onot.yaml` `locale:` / `--locale` → デフォルト `en` ([pipeline-integration.md](../pipeline-integration.md)) |
| **成果物** | `notice.<locale>.json`、`.pot` export、WP / About 向け手順 |

## 成果物・参照 `{@007-notice-markdown-i18n:s-h003}`

| 文書 | 役割 |
| --- | --- |
| [archive/009](../archive/009-notice-markdown-boilerplate-i18n.md) | msgid 一覧、受け入れ条件、プラットフォーム例 |
| [onot-parity.md](../onot-parity.md) | ボイラープレートとゴールデン |
| [architecture.md](../architecture.md) | `src/l10n/`、レンダラー |
| [pipeline-integration.md](../pipeline-integration.md) | Acknowledgements との locale 伝播 (フェーズ B) |

## 後続 `{@007-notice-markdown-i18n:s-h004}`

* [status.md](../status.md): ADR-007フェーズ A 実装チェック。
* [CHANGELOG.md](../../CHANGELOG.md): 実装完了時に **Added**。
