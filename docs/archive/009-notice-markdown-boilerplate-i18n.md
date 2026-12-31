# [アーカイブ] 009— Notice Markdown ボイラープレートの translation-ready 化 (gettext `%1$s`)

> **正本:** [ADR-007](../decisions/007-notice-markdown-i18n.md)、[onot-parity.md](../onot-parity.md) § ボイラープレート、[architecture.md](../architecture.md) § l10n。  
> **状態:** 仕様採用 (2026-12-31)。フェーズ A 実装は [status.md](../status.md) 追跡。起草元: [docs_mod/009-notice-markdown-boilerplate-i18n.md](../../docs_mod/009-notice-markdown-boilerplate-i18n.md) (リダイレクトスタブ)。

**日付:** 2026-12-27 (起草)、2026-12-31 (昇格)

**関連:** [S2J WP Help Tab `localization_spec`](https://github.com/stein2nd/s2j-wp-help-tab/blob/main/docs/localization_spec.md)、[S2J About Window `localization_spec`](https://github.com/stein2nd/s2j-about-window/blob/main/docs/localization_spec.md)、[ADR-006](../docs/decisions/006-onot-yaml-config-and-presets.md) (`company:`)、[onot-parity.md](../docs/onot-parity.md) § Markdown 構造

---

## 1. 目的 `{@009:s1}`

* **目的:** Acknowledgements 用 Markdown (`OSS_Notice_*.md` → 多くは `ACKNOWLEDGEMENTS.md`) の **英文定型句** を、gettext 方式の **論理キー + 英文テンプレート (`%1$s`)** で表現し、将来の `locale` 差し替えに備える。
* **フェーズ A スコープ (Done):**
  * **必須:** **L1** onot 形式 **Markdown** ([`onot-markdown/render.ts`](../src/renderers/onot-markdown/render.ts)) と、文案を共有する **`onot-shared`** ([`offer-of-source.ts`](../src/renderers/onot-shared/offer-of-source.ts)、[`footer.ts`](../src/renderers/onot-shared/footer.ts)) まで msgid 化。
  * **任意 (推奨):** HTML/PDF が **同じ `t()`** で intro / Offer / generator を参照 (全面レイアウト i18n ではない)。
  * **対象外:** **L0** lockfile 直出し ([`acknowledgements-markdown/render.ts`](../src/renderers/acknowledgements-markdown/render.ts))、**Text** レンダラ (フェーズ A は **英文ハードコード維持**)、日本語ほかロケールカタログの同梱。
* **フェーズ A 品質:** カタログは **`en` のみ** (`notice.en.json`)。**L1** Markdown は [`normalizeNoticeMarkdown`](../src/compat/normalize-notice-md.ts) **適用後**、現行ゴールデン ([`test/golden/slice_notice.md`](../test/golden/slice_notice.md)) と **一致** ([`test/golden-slice.test.ts`](../test/golden-slice.test.ts)、[onot-parity.md](../docs/onot-parity.md))。
* **非目的 (フェーズ A):** `ACKNOWLEDGEMENTS.md` のホスト手編集、表セル・ライセンス全文の機械翻訳、表示層での本文 `__()` / `tr()` (生成時展開が原則)。

## 2. Translation-ready の定義 `{@009:s2}`

| 用語 | 意味 |
| --- | --- |
| **論理キー (catalog key)** | `notice.intro` など (§4)。TypeScript / Swift / WordPress context で共通。 |
| **msgid (`en`)** | 上記キーに対応する **英文テンプレート** (`notice.en.json` の値)。`%1$s`、`%2$s`、… で **順序付き** 引数を受ける。 |
| **プレースホルダ引数** | 訳文に埋め込む **データ** (製品名、日付、`company.*`、URL、メール、パッケージ列挙、CLI 名、バージョン)。**msgid の一部として、固定英文に書かない**。 |
| **translation-ready** | ボイラープレートが `t(key)` 化され、可変部が `%n$s` 引数に分離されていること。**フェーズ A では出力ロケールは常に `en` 展開結果**。 |
| **装飾 (presentation)** | `##`、`_…_`、HTML タグ、表の `|` は **レンダラー責務**。`t () ` の戻りは **プレーン英文** (§6.0)。 |

S2J 表示層 (WP Help Tab / About Window) との関係:

* **生成ファイル:** フェーズ A は **単一ロケールの英文** のまま。管理者向け説明は **About / タブラベル** (ホスト責務)。
* **訳さない引数:** 表の name / version / license / copyright セル、ライセンス全文、SPDX、`(unknown)`、サードパーティー Copyright 文字列。

## 3. プレースホルダと API `{@009:s3}`

* **方式:** **gettext 順序付き** — `%1$s`、`%2$s`、`%3$s`、… (位置 `s` = 文字列)。
* **公開 API (フェーズ A):** `t(key, ...args: string[])` — [`src/l10n/format-msg.ts`](../src/l10n/format-msg.ts) から export。`key` は論理キー (`notice.intro`)。フェーズ A は locale 引数なし (内部デフォルト `'en'`)。
* **内部実装:** `formatMsg(locale, key, args)` は **同一モジュール内のみ**。カタログ lookup と `%n$s` の **1-origin** 置換を担う。
* **エスケープ:** テンプレートにリテラル `%` が必要なら `%%` (実装で定義)。フェーズ A の英文には不要想定。
* **検証:** `format-msg` のユニットテストで「引数不足」「欠番」で throw またはビルド時チェック。

**採用しない (本草案):** `{0}` 形式、ICU MessageFormat (フェーズ B 以降で再検討可)。

## 4. プラットフォーム別の翻訳関数 (英文テンプレートとの対応) `{@009:s4}`

S2J では **論理キー** (`notice.*`) と **英文テンプレート** (§6の `msgid (en)` 列、`notice.en.json` の値) を正本とし、各ホストの API だけが異なります。

| 概念 | 内容 |
| --- | --- |
| **論理キー** | `notice.intro` など。TypeScript のカタログキー、Swift の `tr("…")` 引数、WordPress gettext の **context** (`msgctxt`) に同じ文字列を使う。 |
| **英文テンプレート** | `notice.en.json` の値 (§6)。`%1$s` は **訳文内に残すプレースホルダ**、製品名、年、URL 等は **`t()` の引数** (§2)。classical gettext の `msgid` 文字列に相当するが、当リポでは **論理キーを正本 ID** とする (§4.5)。 |
| **Text Domain** | WordPress プラグイン/テーマごとの `__('…', 'my-plugin')` の第2引数。**`notice.*` とは別の名前空間** (タブラベル等のホスト UI 用)。 |

**表示パス:**

* **Acknowledgements 本文 (Markdown):** 通常は `s2j-oss-notice` が **生成時に locale 展開したファイル** を、WP Help Tab や About が **そのまま表示** する ([WP Help Tab `localization_spec`](https://github.com/stein2nd/s2j-wp-help-tab/blob/main/docs/localization_spec.md))。本文を表示時に `__()` / `tr()` しないのが原則。
* **下記の例** は、(1) **本 CLI レンダラー内** (TypeScript)、(2) **将来 `locale` 生成**、(3) **ホストが同じボイラープレートを PHP / Swift で再展開する** 場合の **対応付けの正本** として使う。

### 4.1. TypeScript (本ライブラリ) `{@009:s4-ts}`

カタログキーで引き、フェーズ A は常に `en` 展開します。API は **`t(key, ...args)`** に統一する想定です (内部で `%n$s` を置換)。

**引数なし (§6の `notice.intro` と同一原文):**

```ts
import { t } from "../l10n/format-msg.js";

const intro = t("notice.intro");
// → "This product includes open source software components listed below. ..."
```

**プレースホルダ2つ (`notice.copyright`):**

```ts
const line = t("notice.copyright", String(year), holder);
// → "Copyright © 2026 Example Inc. All rights reserved."
```

**見出し・フッター:**

```ts
const componentsHeading = t("notice.heading.components"); // → "Components"
const footer = t("notice.generator", "s2j-oss-notice", toolVersion);
// → "Generated by s2j-oss-notice 0.0.8."
```

見出し `#` や `_Generated: …_` の装飾は、レンダラー責務です。製品名付きタイトルは **`build-notice` のみ** で `t("notice.title", productName)` し、`# ${doc.title}` は展開済み `title` を使います (§8)。

### 4.2. WordPress プラグイン/テーマ `{@009:s4-wp}`

標準は **`__()`** (単純) または **`_x()`** (context 付き) です。ボイラープレートは **`_x(英文テンプレート, 'notice.*', Text Domain)`** とし、**context = 論理キー** にすると Swift `tr("notice.*")` とそろいます。

**引数なし:**

```php
$intro = _x(
  'This product includes open source software components listed below. The full license texts are reproduced in the Licenses section.',
  'notice.intro',
  's2j-example-plugin'
);
```

**プレースホルダ (gettext 順序付き `%1$s` / `%2$s`):**

```php
$copyright = sprintf(
  _x(
    'Copyright © %1$s %2$s. All rights reserved.',
    'notice.copyright',
    's2j-example-plugin'
  ),
  (string) $year,
  $holder
);
```

**タブラベルなどホスト専用 UI** (論理キー `notice.*` 以外、`Text Domain` のみ):

```php
$tab_label = __( 'Acknowledgements', 's2j-example-plugin' );
```

抽出用 `.pot` では次の形になります (下記は、概念例)。

```po
msgctxt "notice.intro"
msgid "This product includes open source software components listed below. ..."
msgstr ""
```

フェーズ B では `notice.en.json` から上記 `.pot` を **自動生成** する手順を `docs/` に置く想定です (§7)。

### 4.3. Swift (About Window 等) `{@009:s4-swift}`

[S2J About Window `localization_spec`](https://github.com/stein2nd/s2j-about-window/blob/main/docs/localization_spec.md) に合わせ、**メッセージ ID = 論理キー** (`notice.intro`) で String Catalog / 既存 `tr()` に登録します。

**引数なし:**

```swift
let intro = tr("notice.intro")
```

**プレースホルダ** (プロジェクトの `tr` が可変引数や `String(format:)` を委譲する場合のイメージ):

```swift
let copyright = tr("notice.copyright", String(year), holder)
// カタログ側の英語列: "Copyright © %1$s %2$s. All rights reserved."
// 日本語列では語順・句読点をロケールに合わせてよい (%1$s / %2$s の順序は維持)
```

**フッター:**

```swift
let footer = tr("notice.generator", "s2j-oss-notice", toolVersion)
```

Swift UI 用の `tr("ui.about.title")` など **About ウィンドウ固有キー** と、`notice.*` **ボイラープレートキー** は名前空間を分けます (本文 Markdown を実行時翻訳しない場合でも、将来の生成 locale や共有カタログ export で同じ ID を使う)。

### 4.4. 三者の対応表 (例) `{@009:s4-table}`

英文テンプレートの **一字一句** は §6 / `notice.en.json` を正とし、PHP / Swift ソースに長文を重複させる場合も **同じ文字列** にそろえます (重複を避けるなら JSON からコード生成)。

| 論理キー | TypeScript | WordPress | Swift |
| --- | --- | --- | --- |
| `notice.intro` | `t("notice.intro")` | `_x( '…intro英文…', 'notice.intro', $domain )` | `tr("notice.intro")` |
| `notice.copyright` | `t("notice.copyright", year, holder)` | `sprintf( _x( '…%1$s…%2$s…', 'notice.copyright', $domain ), … )` | `tr("notice.copyright", year, holder)` |
| `notice.generator` | `t("notice.generator", cli, ver)` | `sprintf( _x( 'Generated by %1$s %2$s.', 'notice.generator', $domain ), … )` | `tr("notice.generator", cli, ver)` |

### 4.5. 翻訳者向けコメント (WordPress「翻訳者への注意事項」相当) `{@009:s4-comment}`

**目的:** 製品名とボイラープレートの境界、プレースホルダの意味を翻訳者に伝える。フェーズ A は `en` のみでも、export 用にスキーマを決めておく。

| 層 | やり方 |
| --- | --- |
| **正本 `notice.en.json`** | 各キーに任意フィールド `comment` (文字列)。例: `notice.title` →「`%1$s` は [Acknowledgements ADR-007](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/decisions/007-notice-product-name-resolution.md) で解決する製品表示名。訳さない。」 |
| **WordPress** | ソースで `/* translators: %s = product display name. See notice.title. */` を `_x()` の直前に付ける。フェーズ B の `.pot` 生成時は JSON `comment` を `#. ` 行に写す。 |
| **Swift String Catalog** | 各キーの **Comment** 欄に同文を入れる (export または手動同期)。 |
| **`.pot` (フェーズ B)** | `msgctxt` + `#. comment` + `msgid` の並び。`msgid` は英文テンプレート (§6)。 |

ホスト UI (`__('Acknowledgements', domain)` 等) のコメントは **Text Domain 側** の責務です。`notice.*` のコメントは **oss-notice カタログ** に集約します。

## 5. ロケールと onot パリティ `{@009:s5}`

| 層 | 方針 |
| --- | --- |
| **L3 / ゴールデン (フェーズ A)** | **`en` 展開後**、[`normalizeNoticeMarkdown`](../src/compat/normalize-notice-md.ts) 適用直後に現行ゴールデンと **一致** (`_Generated:` / `Generated by` 行は従来どおり正規化)。 |
| **onot 互換** | onot 本体はボイラープレート i18n なし。**デフォルト `en` 出力は onot 英文構造と意味的同等**。`locale` は **拡張** (ADR 昇格時に明記)。 |
| **将来フェーズ B** | **どの翻訳リソースを使うか** = 生成ロケール。後述 §5.1。表データ・ライセンス全文はロケール非依存。 |

### 5.1. ロケール指定 (フェーズ B 想定・ベストプラクティス) `{@009:s5-locale}`

| 優先 | 設定場所 | 内容 |
| --- | --- | --- |
| **推奨** | 姉妹 [`ack.config.json`](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/config-schema.md) の `pipeline.noticeLocale` (名称は Acknowledgements 側 ADR で確定) | L1実行時に **1つの locale** を子プロセス `s2j-oss-notice generate` に渡す。ホストは **1本の `ACKNOWLEDGEMENTS.md`** をコピーするだけ。 |
| **上書き** | `onot.yaml` の `locale:` または CLI `--locale` | Acknowledgements 未使用の単体 `generate`、CI、デバッグ用。 |
| **優先順 (案)** | Acknowledgements `pipeline.noticeLocale` → `onot.yaml` `locale` → デフォルト `en` | 衝突時は ADR で固定 (Acknowledgements パイプラインが正ならホスト設定が上位)。 |

`notice.en.json` / `notice.ja.json` 等は **oss-notice パッケージ同梱** とします。Acknowledgements は **locale 文字列の伝播** が責務です。表示 (WP Help Tab / About) は引き続き **生成済み Markdown** を表示します。

## 6. msgid 一覧 (フェーズ A、英語正本) `{@009:s6}`

現行 L1実装 ([`onot-markdown/render.ts`](../src/renderers/onot-markdown/render.ts)、[`offer-of-source.ts`](../src/renderers/onot-shared/offer-of-source.ts)、[`footer.ts`](../src/renderers/onot-shared/footer.ts)) から抽出します。列 **msgid (`en`)** は `notice.en.json` の文字列値 (プレーン) です。**フェーズ A では正規化後ゴールデンと一致** すること。

### 6.0. 装飾と組み立て (semantic vs presentation) `{@009:s6-pres}`

| 項目 | `t()` が返す文面 | レンダラーが足すもの |
| --- | --- | --- |
| 表ヘッダー | `Name` / `Version` / `License` / `Copyright` (4キー、§6.3) | Markdown: `\| ${t(...)} \| …` の1行を **4回 `t()` で組み立て** |
| 生成行 | `_Generated: 2026-01-01_` (`notice.generated` の値 `_Generated: %1$s_`) | [`formatGeneratedLine`](../src/renderers/onot-markdown/render.ts) が日付を引数に `t("notice.generated", day)` (フェーズ A はゴールデン維持のため値に `_` を含めてよい) |
| ライセンス空 | `No license entries were generated.` (`notice.license.empty`) | Markdown: 前後 `_`、HTML: `<em>…</em>` |
| ライセンス見出し (MD) | 見出し文字列 + `licenseId` (2引数) | Markdown: `` `### ${h} (\`${id}\`)` `` を組み立て (末尾スペースなし。現行ゴールデンに合わせる) |

### 6.1. 文書ヘッダー

| キー (案) | msgid (`en`) | 引数 |
| --- | --- | --- |
| `notice.title` | `OSS Notice for %1$s` | `%1$s` **製品表示名** — L1では [`build-notice.ts`](../src/core/build-notice.ts) が `resolveNoticeProductName` で組み立て。Acknowledgements L1パイプラインでは SPDX `documentName` / [Acknowledgements ADR-007](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/decisions/007-notice-product-name-resolution.md) が **引数の優先順** の正本。**テンプレート文字列** は当リポ `notice.title`。 |
| `notice.title.lockfile_fallback` | `Open Source Acknowledgements` | なし — **L0** 用 ([`build-notice-lockfile.ts`](../src/core/build-notice-lockfile.ts))。**フェーズ A i18n 対象外** (§1)。 |
| `notice.generated` | `_Generated: %1$s_` | `%1$s` ISO 日付 (`yyyy-mm-dd`。パース不能時は引数をそのまま)。§6.0。 |
| `notice.intro` | `This product includes open source software components listed below. The full license texts are reproduced in the Licenses section.` | なし |

### 6.2. `company` 由来 (任意段落)

| キー (案) | msgid (`en`) | 引数 | 省略 |
| --- | --- | --- | --- |
| `notice.copyright` | `Copyright © %1$s %2$s. All rights reserved.` | `%1$s` year、`%2$s` holder | year / holder 欠落時は **段落ごと出さない** (現行 [`copyrightNoticeLine`](../src/renderers/onot-shared/offer-of-source.ts)) |

### 6.3. 見出し・表

| キー (案) | msgid (`en`) | 引数 |
| --- | --- | --- |
| `notice.heading.components` | `Components` | なし |
| `notice.heading.licenses` | `Licenses` | なし |
| `notice.heading.offer` | `Offer of Source Code` | なし |
| `notice.table.name` | `Name` | なし |
| `notice.table.version` | `Version` | なし |
| `notice.table.license` | `License` | なし |
| `notice.table.copyright` | `Copyright` | なし |

表 **行** は msgid 化しません。`licenseSpdx ?? "(unknown)"` などは現行どおりリテラルとします。

### 6.4. Licenses 節

| キー (案) | msgid (`en`) | 引数 |
| --- | --- | --- |
| `notice.license.used_by` | `Used by: %1$s` | `%1$s` カンマ区切りパッケージ列挙 (訳さない) |
| `notice.license.heading_md` | `%1$s` + `%2$s` (2引数。見出し / `licenseId`) | レンダラーが `` `### ${…} (\`${id}\`)` `` を組み立て (バッククオートは presentation) |
| `notice.license.heading_plain` | `%1$s (%2$s)` | Text / PDF 用。**フェーズ A は Text ハードコードのため未使用可** |
| `notice.license.empty` | `No license entries were generated.` | なし (装飾は §6.0) |
| `notice.license.text_missing` | `(License text not available offline.)` | なし (全文ブロック内) |

### 6.5. Offer of Source

現行は URL / メール の有無で **段落の出し分け** です。フェーズ A は **キー分割** (ユーザー合意: 欠落 `company` は段落省略、分岐は別キー) とします。

| キー (案) | msgid (`en`) | 引数 | 条件 |
| --- | --- | --- | --- |
| `notice.offer.lead` | `This product contains open source software. Where required by the applicable license, you may obtain the corresponding source code.` | なし | 常に (Offer 節を出すとき) |
| `notice.offer.source_url` | `Source code is available at %1$s.` | `%1$s` URL | `source_download_url` あり |
| `notice.offer.contact` | `For questions about open source compliance, contact %1$s.` | `%1$s` メール | `contact_email` あり |
| `notice.offer.copyright` | `Copyright %1$s %2$s` | year、holder | 現行 `offerOfSourceCopyrightLine` 相当、欠落時は出さない |

### 6.6. フッター

| キー (案) | msgid (`en`) | 引数 |
| --- | --- | --- |
| `notice.generator` | `Generated by %1$s %2$s.` | `%1$s` CLI 名 (`s2j-oss-notice`、`package.json` `bin` と一致)、`%2$s` バージョン (`TOOL_VERSION`) |

### 6.7. フェーズ A 対象外 (参考キー) `{@009:s6-defer}`

Text レンダラは **ハードコード維持** とします。将来 msgid 化する場合の候補 (§6に未登録でも可):

| 候補キー | 現行英文の用途 |
| --- | --- |
| `notice.intro.text` | 短い導入 (`…listed below.` のみ) |
| `notice.text.license_prefix` | 行頭 `License:` |
| `notice.text.copyright_prefix` | 行頭 `Copyright:` |

## 7. カタログ配置 (フェーズ A) `{@009:s7}`

| 項目 | 方針 |
| --- | --- |
| 正本 | **`src/l10n/notice.en.json` のみ** (論理キー → `{ "message": "…", "comment": "…" }` または文字列値。フェーズ A は文字列のみでも可) |
| ローダー | [`src/l10n/format-msg.ts`](../src/l10n/format-msg.ts) — **export `t()`**、内部 `formatMsg` |
| 同梱 | npm tarball に `notice.en.json` を含める (`package.json` `files` を要確認) |
| `.po` | **フェーズ A では作らない**。フェーズ B で JSON → `.pot` (§4.5) |

## 8. 実装タッチポイント `{@009:s8}`

**必須 (フェーズ A Done):**

* [`src/l10n/`](../src/l10n/): 新規 (`t`, `notice.en.json`, 内部 `formatMsg`)
* [`offer-of-source.ts`](../src/renderers/onot-shared/offer-of-source.ts)、[`footer.ts`](../src/renderers/onot-shared/footer.ts): `t()` 化
* [`onot-markdown/render.ts`](../src/renderers/onot-markdown/render.ts): intro、見出し、**表ヘッダー4× `t()`**、licenses ラベル
* [`build-notice.ts`](../src/core/build-notice.ts): **唯一**の `t("notice.title", productName)` (`doc.title` を設定)

**推奨 (任意):**

* [`onot-html/render.ts`](../src/renderers/onot-html/render.ts): shared と同じ `t()` で intro / Offer / generator (HTML エスケープはレンダラー)
* [`onot-pdf/render.ts`](../src/renderers/onot-pdf/render.ts): 同上

**触らない (フェーズ A):**

* [`acknowledgements-markdown/render.ts`](../src/renderers/acknowledgements-markdown/render.ts) (L0)
* [`onot-text/render.ts`](../src/renderers/onot-text/render.ts) (ハードコード維持)
* [`build-notice-lockfile.ts`](../src/core/build-notice-lockfile.ts) (L0タイトルのみ既存のまま)
* SPDX パーサー、ライセンスカタログ本文、表 **行** データ

## 9. 受け入れ条件 (フェーズ A) `{@009:s9}`

* [ ] `notice.en.json` + **`t()`** で、固定 SBOM + `onot.yaml` の L1Markdown が **`normalizeNoticeMarkdown` 適用後、昇格前ゴールデンと一致** (`test/golden-slice.test.ts`。テストロジック変更なし)。
* [ ] **`offer-of-source` / `footer`** が `t()` 経由で、フェーズ A 前と同じ英文を出力。
* [ ] `npm test` / `npm run test:doctor` が green。
* [ ] `src/l10n/format-msg` のユニットテスト: `%1$s` / `%2$s` 置換、引数不足で失敗。
* [ ] [ADR 007](../docs/decisions/) (昇格後) に L3・正規化ゴールデン、locale 拡張 (§5.1) を記載。
* [ ] [onot-parity.md](../docs/onot-parity.md) § 本文に「ボイラープレートは `t()` / デフォルト `en`」を1行追記 (昇格時)。

**フェーズ B (本草案では実装しない):** `notice.ja.json`、`pipeline.noticeLocale` (Ack)、`generate --locale`、`.pot` export。

## 10. リスク・未決 `{@009:s10}`

| 項目 | メモ |
| --- | --- |
| `pipeline.noticeLocale` 正式名 | Acknowledgements [config-schema](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/config-schema.md) + 姉妹 ADR で確定 (§5.1) |
| HTML / PDF | 推奨のみ。未追随でもフェーズ A 完了可 |
| `company` 分岐の増加 | 不具合時にキー設計を再検討 (ユーザー合意) |
| `notice.generated` プレーン化 | `formatGeneratedLine` を semantic/presentation 分割時にゴールデンで再確認 |

## 11. 昇格チェックリスト `{@009:s11}`

1. 本草案をレビュー (用語、msgid 表、S2J `localization_spec` との整合)。
2. フェーズ A 実装 + ゴールデン確認。
3. `docs/decisions/007-*.md` 作成、`docs/onot-parity.md` / `docs/architecture.md` 更新。
4. 本ファイルを `docs/archive/009-*.md` に移動 (アーカイブバナー付き)、`docs_mod/` から削除。
5. [CHANGELOG.md](../CHANGELOG.md) に **Added** (内部 l10n) / **Docs** (ADR) を記載。

## 12. 参照 `{@009:s12}`

| 文書 | 内容 |
| --- | --- |
| [pipeline-integration.md](../docs/pipeline-integration.md) | Acknowledgements から Notice 子プロセス |
| [README.md](../README.md) § Generation Pipeline | 生成と表示の切り分け |
| [onot-parity.md](../docs/onot-parity.md) | ゴールデン・正規化 |
| [Acknowledgements ADR-007](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/decisions/007-notice-product-name-resolution.md) | 見出し `%1$s` (製品表示名) の解決 |
| [Acknowledgements config-schema](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/config-schema.md) | 将来 `pipeline.noticeLocale` (§5.1) |
| [status.md](../docs/status.md) | 実装追跡 (昇格後にチェックリスト追加可) |