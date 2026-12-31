# S2J OSS Notice — 実装状況

| 項目 | 内容 |
| --- | --- |
| 最終更新 | 2026-12-31 |
| 仕様版 (正本) | [specs.md](specs.md) → **1.0.0-spec** |
| npm パッケージ | `@s2j/oss-notice` **0.1.1** ([package.json](../package.json)) |
| onot 比較ピン | [test/onot-version.txt](../test/onot-version.txt) → **1.2.0** |

---

## 概要 `{@status:s-h001}`

本ドキュメントは **現時点の実装スナップショット** を一ヵ所で確認するための索引です。CLI 契約の全文やデータモデルの定義は持ちません。

## 目的 `{@status:s-h002}`

* 置き換えレベル (L0– L3) 別の完了度と、**今フォーカスすべき未了** を短時間で把握する。
* **100% 完了条件チェックリスト** で P0 / P1を `[x]` / `[ ]` として追跡する。
* 仕様書・コードを開く前の「どこまでできているか」の入口にする。

## 非目的 `{@status:s-h003}`

* onot 全機能の再実装 (Electron / sidecar UI は [domain.md](domain.md) の非目的)。
* Acknowledgements パイプライン本体のタスク管理 (姉妹 [`s2j-acknowledgements`](https://github.com/stein2nd/s2j-acknowledgements) の Backlog)。
* npm **v1.0.0** リリース手順の細目 ([CHANGELOG.md](../CHANGELOG.md) と tag を参照)。

## 正本との関係 `{@status:s-h004}`

| トピック | 正本 |
| --- | --- |
| 置き換えレベル L0– L3 | [onot-parity.md](onot-parity.md) |
| CLI / exit code | [cli.md](cli.md) |
| 優先度 P0– P2 | [priorities.md](priorities.md) |
| Acknowledgements `pipeline.engine` | [pipeline-integration.md](pipeline-integration.md) |
| `onot.yaml` / preset / Epic C/D | [decisions/006-onot-yaml-config-and-presets.md](decisions/006-onot-yaml-config-and-presets.md)、[issues/006-phase-c.md](issues/006-phase-c.md) |
| Notice ボイラープレート i18n | [decisions/007-notice-markdown-i18n.md](decisions/007-notice-markdown-i18n.md)、[archive/009](archive/009-notice-markdown-boilerplate-i18n.md) |
| アーキテクチャー・ライセンス全文方針 | [architecture.md](architecture.md) |
| API | [api.md](api.md) |

**運用:** マイルストーン完了やレベル到達のたびに本ファイルの **最終更新** と下表を更新し、細部は上記正本と同期する。

**完了条件列:** カテゴリーごとの100% 到達用チェックリスト。`[x]` = 満たし済み、`[ ]` = 未。実装％は当該§の `[x]` 数 ÷ 全項目数 ([§ゲート外](#status-gates) を除く)。

## 機能一覧 `{@status:s-features}`

| 機能名 | 実装済み/未実装 | 実装％ | 完了条件 (100%) |
| --- | --- | --- | --- |
| 仕様 (`docs/`) | 実装済み | 100 | [§仕様・ドキュメント](#status-spec-docs) (7/7) |
| **L1** Acknowledgements backend (P0) | 実装済み | 100 | [§L1](#status-s-status-l1) (14/14) |
| **L2** onot CLI 互換 (P1) | 実装済み | 100 | [§L2](#status-l2) (8/8) |
| **L3** 入出力パリティ (P2) | 実装済み | 100 | [§L3](#status-l3) (7/7) |
| **L0** lockfile 直通 (P1) | 実装済み | 100 | [§L0](#status-l0) (8/8) |
| TypeScript API | 実装済み | 100 | [§API](#status-api) (4/4) |
| テスト・ローカル品質 | 実装済み | 100 | [§品質](#status-quality) (9/9) |
| Acknowledgements パイプライン統合 | 実装済み | 100 | [§Acknowledgements 連携](#status-s-status-ack) (5/5) |
| CLI `doctor` (スタンドアローン) | 実装済み | 100 | [§doctor](#status-doctor) (2/2) |
| **ADR-007** Notice i18n ([decisions/007](decisions/007-notice-markdown-i18n.md)) | 完了 (A+B) | 100 | [§ADR-007](#status-s-adr007-i18n) |

**L1完了定義 (npm v1.0.0想定):** **L1チェックリストは100%**。**Acknowledgements 連携** は姉妹側で実装済み (姉妹リポジトリへのマージ PR のみ任意)。

**プロダクトゴール (L3):** チェックリスト **82項目中82項目** = **100%** (下記 [§100% チェックリスト](#status-s100) の機械集計。`npm run docs:status-checklist` / `test/status-checklist.test.ts` で検証)。

**ホスト実運用 (参考):** [S2J Cozy Brew](https://github.com/stein2nd/s2j-cozy-brew) で `preset: macos-app` + `pipeline.engine: oss-notice` + `onot.yaml`: **2026-12-10** に Notice 出力を onot 版と意味的同等と確認 ([§Acknowledgements 連携](#status-s-status-ack))。**WordPress (2026-12-25):** Local Sites 上の [S2J Inquiry Destination](https://github.com/stein2nd/s2j-inquiry-destination) で Acknowledgements `wordpress` 経由の `build/ACKNOWLEDGEMENTS.md` (英文 OSS Notice 冒頭、Components、`s2j/wp-help-tab` Copyright 列) — [Acknowledgements test-results](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/test-results.md) `Inquiry-Destination-wordpress`。**2026-12-26:** 当該 Markdown を [S2J WP Help Tab](https://github.com/stein2nd/s2j-wp-help-tab) ヘルプタブで表示 (Notice 本文ロケール化は対象外。[wp-help-tab localization_spec](https://github.com/stein2nd/s2j-wp-help-tab/blob/main/docs/localization_spec.md))。

**横断 (ADR-006Epic):** フェーズ A – C 完了 (2026-12-07)。フェーズ D は [§Epic トラッキング](#status-s-status-adr006-epic)(100% 分母外)。

## 100% 完了条件チェックリスト `{@status:s100}`

[S2J CozyBrew `docs/status.md`](https://github.com/stein2nd/s2j-cozy-brew/blob/main/docs/status.md) 同型。ローカル検証は `npm test` / `npm run lint` / `npm run lint:docs` / `npm run build` を正本とする。

### 仕様・ドキュメント `{@status:s-status-spec-docs}`

* [x] [specs.md](specs.md) 索引 (1.0.0-spec)
* [x] [status.md](status.md) 実装状況の入口と本チェックリスト
* [x] `docs/` 分割正本 ([domain](domain.md) / [architecture](architecture.md) / [cli](cli.md) 等)
* [x] [decisions/](decisions/) ADR (pipeline / output / 正本 / **007Notice i18n**)
* [x] [docs_mod/SPEC.md](../docs_mod/SPEC.md) — 正本は `docs/` に移行済み (スタブ)
* [x] [docs_mod/README.md](../docs_mod/README.md) — 番号規則・昇格フロー
* [x] GitHub 向け `npm run lint:docs` ([package.json](../package.json))
* [x] `scripts/apply-heading-tags.py` と `npm run docs:heading-tags` ([specs.md](specs.md) 移行チェックリスト、見出し追加時に実行)

### L1: Acknowledgements backend (P0) `{@status:s-status-l1}`

正本: [onot-parity.md](onot-parity.md)、[pipeline-integration.md](pipeline-integration.md)、[cli.md](cli.md)

* [x] SPDX JSON アダプタ (`src/adapters/spdx/`)
* [x] `onot.yaml` 読み取り (`company:` 等)
* [x] `company:` を Notice 本文に反映 (ADR-006A)
* [x] `init --preset` + C1同梱テンプレート (ADR-006C、[cli.md](cli.md) § `init`)
* [x] `generate -i sbom -f md -o <dir> --config onot.yaml`
* [x] `OSS_Notice_*.md` ファイル名 ([renderers/onot-markdown/](../src/renderers/onot-markdown/))
* [x] `onot-markdown` レンダラー + fixture テスト
* [x] SBOM 内 `hasExtractedLicensingInfos` の利用
* [x] SPDX `licenseDeclared` fallback (`licenseConcluded` が `NOASSERTION` 等)
* [x] SPDX `DESCRIBES` → 見出し製品名 (Acknowledgements `host-sbom` SBOM)
* [x] Markdown `_Generated:` / Offer of Source (onot 文言 + 節末 Copyright)
* [x] オフライン license 全文 (onot `licenses.json` 同梱、`npm run licenses:sync`)
* [x] ゴールデン onot diff (`test/golden-slice.test.ts`、正規化比較、CI)
* [x] Acknowledgements パイプライン argv スモーク (`test/ack-pipeline-smoke.test.ts`)

### L2: onot CLI 互換 (P1) `{@status:s-status-l2}`

正本: [cli.md](cli.md)、[onot-parity.md](onot-parity.md)

* [x] 繰り返し `-f` / `--output-dir` (`-o`)
* [x] `-f html` / `-f text` (`txt`)
* [x] exit code **0** – **4** 意味 ([cli.md](cli.md))
* [x] `--json` / `-q` / `warning:` / `wrote {path}`
* [x] `--strict` (終了コード **3**)
* [x] `--stdout` (テキスト単一形式)
* [x] 未知形式 exit **2**
* [x] 契約テスト (`src/compat/onot-cli.contract.test.ts`)

### L3: 入出力パリティ (P2) `{@status:s-status-l3}`

正本: [onot-parity.md](onot-parity.md)、[priorities.md](priorities.md)

* [x] CycloneDX **JSON** 入力
* [x] CycloneDX **XML** 入力 (XXE 安全、`src/adapters/cyclonedx/xml-guard.ts`)
* [x] `-f pdf` 出力 (複数ページ、Components/Licenses/フッター、`src/renderers/onot-pdf/`)
* [x] `--online` (spdx.org から license 全文取得)
* [x] SPDX 方言・入力拡張 (JSON/YAML/Tag-Value sniff、`load-spdx.ts`； RDF/XML は明示エラー)
* [x] onot 規模の bundled license カタログ (L1と共有)
* [x] PDF レイアウト onot 同等 (テキスト/HTML 同型セクション + Offer of Source / ページ番号)

### L0: lockfile 直通 (P1) `{@status:s-status-l0}`

正本: [cli.md](cli.md) ネイティブ `generate`、ADR-002

* [x] `composer.lock` アダプタ
* [x] `package-lock.json` アダプタ
* [x] `--out-file` (単一ファイル、`-o` 不可)
* [x] `--include-dev` (デフォルト false)
* [x] `acknowledgements-markdown` レンダラー
* [x] `pnpm-lock.yaml` / `yarn.lock` (`src/adapters/pnpm/` / `yarn/`)
* [x] `--resolve-license-text` (bundled カタログで全文、`--online` 可)
* [x] 複数 lock マージ (`-i` 反復、`load-lockfiles.ts`)

### TypeScript API `{@status:s-status-api}`

正本: [api.md](api.md)

* [x] `generateNotice()` (`src/index.ts`)
* [x] `warnings[]` / `written[]` / `product`
* [x] L1経路のプログラム利用 (vitest 経由)
* [x] API ドキュメントと L2/L3オプションの完全同期 (`offline` / `formats` / L0 `inputs` 等、[api.md](api.md))

### テスト・ローカル品質 `{@status:s-status-quality}`

* [x] Vitest 単体・統合 (`npm test`)
* [x] ESLint + typecheck (`npm run lint`)
* [x] Vite + `tsc` ビルド (`npm run build`)
* [x] `npm run lint:docs`
* [x] `npm run test:doctor` (`scripts/test-doctor.sh`、CI と同内容 + CLI スモーク)
* [x] GitHub Actions (test / lint / docs / build) (`.github/workflows/ci.yml`)
* [x] onot ゴールデン diff を CI で実行 (`npm test` 内)
* [x] Acknowledgements プリセットバイト parity (`test/preset-onot-parity.test.ts`、CI `ACK_REPO`)
* [x] ONOT-DOC-010: プリセット `init` スモーク (`npm run test:doctor`)

### Acknowledgements パイプライン統合 `{@status:s-status-ack}`

正本: [decisions/001-pipeline-engine.md](decisions/001-pipeline-engine.md)、[pipeline-integration.md](pipeline-integration.md)

* [x] ADR-001 `engine: "oss-notice"`
* [x] 本リポジトリの統合仕様 ([pipeline-integration.md](pipeline-integration.md))
* [x] [`s2j-acknowledgements` `pipeline.md`](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/pipeline.md) 更新 (`engine` 節・`oss-notice` コマンド形)
* [x] Acknowledgements 側 `pipeline.engine: "oss-notice"` 実装と E2E (`notice-generate.ts`、姉妹 `notice-engine.test.ts`)
* [x] ホスト実運用: Cozy Brew `macos-app` + `oss-notice` (製品名、GPL Licenses、`_Generated:`、Offer / `company:`、**@0.0.5**、2026-12-10)
* [x] ホスト実運用: Inquiry Destination `wordpress` + `oss-notice` (2026-12-25、Acknowledgements unreleased + fork Syft、テストベッド Local Sites)

### CLI `doctor` (スタンドアローン) `{@status:s-status-doctor}`

正本: [cli.md](cli.md) — Acknowledgements `doctor` が engine 確認の正本

* [x] `s2j-oss-notice doctor` (Node v22+、bundled カタログ、`-i` 形式判定、`src/bin/doctor.ts`)
* [x] `onot.yaml` / `company:` 検証 (ADR-006B、`inspectOnotConfig`)

### ADR-007: Notice ボイラープレート i18n `{@status:s-adr007-i18n}`

正本: [decisions/007-notice-markdown-i18n.md](decisions/007-notice-markdown-i18n.md)、[archive/009](archive/009-notice-markdown-boilerplate-i18n.md)

#### 仕様 (昇格完了) `{@status:s-adr007-phase0}`

* [x] ADR-007採用 + [archive/009](archive/009-notice-markdown-boilerplate-i18n.md) (2026-12-31)
* [x] 正本追随 ([onot-parity.md](onot-parity.md)、[architecture.md](architecture.md)、[pipeline-integration.md](pipeline-integration.md)、[specs.md](specs.md)、[api.md](api.md))
* [x] [onot-parity.md](onot-parity.md) § ボイラープレート (`notice.*` / デフォルト `en`)

#### フェーズ A — 必須 (実装) `{@status:s-adr007-phase-a}`

* [x] `src/l10n/notice.en.json` ([archive/009](archive/009-notice-markdown-boilerplate-i18n.md) 第6節 msgid 一覧)
* [x] `src/l10n/format-msg.ts`: 公開 `t()`、内部 `formatMsg`、ユニットテスト (`%1$s` / 引数不足)
* [x] [`build-notice.ts`](../src/core/build-notice.ts): `t("notice.title", productName)` のみ (`render` は `doc.title`)
* [x] [`offer-of-source.ts`](../src/renderers/onot-shared/offer-of-source.ts) / [`footer.ts`](../src/renderers/onot-shared/footer.ts): `t()`
* [x] [`onot-markdown/render.ts`](../src/renderers/onot-markdown/render.ts): intro、見出し、表ヘッダー **4× `t()`**、licenses ラベル
* [x] ゴールデン: `normalizeNoticeMarkdown` 後、現行と一致 ([`test/golden-slice.test.ts`](../test/golden-slice.test.ts))
* [x] `npm test` / `npm run test:doctor` green (フェーズ A マージ時)

#### フェーズ A — 推奨 (任意) `{@status:s-adr007-phase-a-opt}`

* [x] [`onot-html/render.ts`](../src/renderers/onot-html/render.ts): intro / Offer / generator を `t()` 共有
* [x] [`onot-pdf/render.ts`](../src/renderers/onot-pdf/render.ts): 同上

#### フェーズ B — locale `{@status:s-adr007-phase-b}`

* [x] `notice.<locale>.json` (例: [`notice.ja.json`](../src/l10n/notice.ja.json))
* [x] `generate --locale` または `onot.yaml` `locale:`
* [x] Acknowledgements `pipeline.noticeLocale` 伝播 ([config-schema](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/config-schema.md)、姉妹 `oss-notice.ts`)
* [x] `.pot` export 手順 ([`docs/l10n.md`](l10n.md)、`npm run l10n:export-pot`)

**対象外 (フェーズ A でチェックしない):** L0 [`acknowledgements-markdown`](../src/renderers/acknowledgements-markdown/render.ts)、[`onot-text`](../src/renderers/onot-text/render.ts) ハードコード維持 ([ADR-007](decisions/007-notice-markdown-i18n.md) § フェーズ A)。

## ADR-006Epic トラッキング (分母外) `{@status:s-status-adr006-epic}`

正本: [issues/006-phase-c.md](issues/006-phase-c.md)、[ADR-006](decisions/006-onot-yaml-config-and-presets.md)

| 項目 | 状態 |
| --- | --- |
| フェーズ A/B/C (oss-notice) | 完了 |
| 姉妹 Acknowledgements #2 (preset コメント、`presets.md` C1段落) | 完了 (2026-12-07) |
| `sync:presets` + parity / `test:doctor` | CI + ローカル検証済 |
| Cozy Brew `macos-app` パイプライン | **ホストで確認済** (2026-12-10、npm **0.0.5**) |
| フェーズ D `android-app` | 待機 (Acknowledgements preset 先行) |

## ゲート外・任意 `{@status:s-status-gates}`

**100% 分母外** (未完了でも L1スコープの優先順位は [priorities.md](priorities.md) の P0を維持)。

| # | 内容 | 備考 |
| --- | --- | --- |
| G1 | onot Electron / desktop UI | [onot-parity.md](onot-parity.md) 非対象 |
| G2 | `init` で `onot.yaml` 生成 | ✅ 薄型 `init` + `--preset` (ADR-006C1)、Acknowledgements `init` がフル正本 |
| G3 | Excel SBOM ingest | onot にあるが S2J ホスト典型外 |
| G4 | npm **v2.0.0** 以降の L0単体製品化 | ✅ [ADR-005](decisions/005-npm-release-l0-standalone.md)、[l0-standalone.md](l0-standalone.md) (tag は v1.0.0後) |
| G5 | 本 CLI `doctor` と Acknowledgements `doctor` の重複回避 | ✅ [ADR-004](decisions/004-doctor-and-init-scope.md)、`doctor` スコープ分離 |

**補足:** [§機能スナップショット](#status-s-h006) は運用目線の短文。機械集計は [§100% チェックリスト](#status-s100) を参照。

---

## 全体スナップショット (レベル別) `{@status:s-h005}`

[onot-parity.md](onot-parity.md) と同期 (2026-12-10時点)。

| レベル | 完了率 (チェックリスト) | ひと言 |
| --- | --- | --- |
| L1: Acknowledgements backend | 100% (14/14) | SPDX → Notice、Declared fallback / DESCRIBES 見出し、ゴールデン diff |
| L2: CLI | 100% (8/8) | argv / exit / 警告は onot 契約テスト済み |
| L3: 入出力 | 100% (7/7) | CDX XML、SPDX 方言、PDF 構造化完了 |
| L0: lockfile | 100% (8/8) | pnpm / yarn、ライセンス全文、複数 lock マージ |
| 姉妹 Acknowledgements | 100% (5/5) | `engine: oss-notice` + **Cozy Brew macos-app** 実運用確認 |

**プロダクトゴール (L3全体):** チェックリスト **100%** ([§機能一覧](#status-s-features) 参照)

---

## 機能スナップショット `{@status:s-h006}`

| 領域 | 状態 | メモ |
| --- | --- | --- |
| SPDX JSON → Notice | ✅ | `slice.spdx.json` + ゴールデン diff |
| CycloneDX JSON | ✅ | `example.cdx.json` |
| CycloneDX XML | ✅ | XXE ガード + テスト |
| lockfile (Composer / npm / pnpm / yarn) | ✅ | L0、`--out-file`、マージ |
| `-f md` / `html` / `text` / `pdf` | ✅ | 複数ページ PDF、onot 構造 |
| `--online` (SPDX.org) | ✅ | bundled は MIT / Apache-2.0最小 |
| `--json` / `--strict` / `warning:` | ✅ | L2 |
| `generateNotice` API | ✅ | [api.md](api.md) と L0– L3同期 |
| onot ゴールデン diff | ✅ | `test/golden-slice.test.ts` |
| `pipeline.engine: "oss-notice"` | ✅ | 姉妹 `notice-generate.ts` |
| `doctor` | ✅ | スタンドアローン + `onot.yaml` 検証 |
| `init --preset` | ✅ | C1同梱、Acknowledgements バイト parity |
| `company:` → Notice 本文 | ✅ | ADR-006A |
| L1macos-app ホスト | ✅ | Cozy Brew、`ack.config.json` preset + `onot.yaml` |
| L1wordpress ホスト (参考) | ✅ | Inquiry Destination、generate (2026-12-25) + WP Help Tab 表示 (2026-12-26) |
| SPDX `host-sbom` → 製品名 | ✅ | `DESCRIBES` / v0.0.5 (Cozy Brew で検証) |

---

## 進行中の focus (短期) `{@status:s-h007}`

優先は上から検討。[priorities.md](priorities.md) と [onot-parity.md](onot-parity.md) に追随。

| # | initiative | 状態 |
| --- | --- | --- |
| 1 | フェーズ D `android-app` | 待機 (Acknowledgements preset 後、[ADR-006](decisions/006-onot-yaml-config-and-presets.md) § D) |
| 2 | onot ゴールデン diff + CI | 完了 |
| 3 | `@s2j/acknowledgements` `engine: "oss-notice"` | 完了 |
| 4 | `test:doctor` (010含む) / CI `ACK_REPO` | 完了 |
| 5 | Cozy Brew `macos-app` + `oss-notice` 実運用 | 完了 (2026-12-10) |
| 6 | Inquiry Destination `wordpress` + `oss-notice` (Acknowledgements → ヘルプ表示) | 完了 (2026-12-25: generate、2026-12-26: [wp-help-tab](https://github.com/stein2nd/s2j-wp-help-tab) 手動 Pass) |

---

## 直近までに完了したもの (参考) `{@status:s-h008}`

詳細は Git 履歴および [CHANGELOG.md](../CHANGELOG.md) を参照。

* **仕様1.0.0-spec** — `docs/` 正本分割、ADR-001–003
* **L1: 骨格** — SPDX アダプタ、`onot-markdown`、CLI `-o` / `--config`
* **L0: 拡張** — Composer / npm lock、`acknowledgements-markdown`
* **L2** — 複数 `-f`、`html` / `text`、exit code、契約テスト
* **L3 (第一段)** — CycloneDX JSON、`--online`、`-f pdf` 最小
* **ADR-006 (0.0.2)** — `company:` 本文反映、`doctor` `onot.yaml`、`init --preset` + C1、テンプレート解決の厳格化 ([CHANGELOG.md](../CHANGELOG.md))
* **v0.0.5** — **L1** Notice パリティ + Cozy Brew `macos-app` 実運用確認 ([CHANGELOG.md](../CHANGELOG.md))
* **v0.0.6** — 開発依存の更新 ([CHANGELOG.md](../CHANGELOG.md))
* **v0.0.7** — `package-lock` バージョン同期スクリプト、チェックリスト **66/66** ([CHANGELOG.md](../CHANGELOG.md))
* **v0.0.8** — README **Generation Pipeline**、WP Help Tab 実運用メモ ([CHANGELOG.md](../CHANGELOG.md))
* **v0.1.0** — Notice ボイラープレート i18n (ADR-007)、ロケール、`l10n/gettext` ([CHANGELOG.md](../CHANGELOG.md))
* **v0.1.1** — [status.md](status.md) textlint (CI `test:doctor`) ([CHANGELOG.md](../CHANGELOG.md))

---

## 関連リンク `{@status:s-h009}`

* [specs.md](specs.md) — 仕様書一覧
* [onot-parity.md](onot-parity.md) — 置き換えレベルと検証
* [pipeline-integration.md](pipeline-integration.md) — Acknowledgements 連携
* [issues/006-phase-c.md](issues/006-phase-c.md) — ADR-006 (Epic トラッキング)
* [README.md](../README.md) — クイックスタート
