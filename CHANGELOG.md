# S2J OSS Notice — CHANGELOG

形式は [Keep a Changelog](https://keepachangelog.com/) に近付けます。公開版は [GitHub Releases](https://github.com/stein2nd/s2j-oss-notice/releases) と同期します。

## [unreleased]

## [0.1.1] 2026-12-31

### Fixed

* [status.md](docs/status.md): v0.1.0マイルストーン文言の textlint (`test:doctor` / CI、npm-publish ワークフロー)

## [0.1.0] 2026-12-31

### Added

* **ADR-007 (Notice ボイラープレート i18n):** `src/l10n/` (`notice.en.json` / `notice.ja.json`、公開 `t()`)。**L1** Markdown、[`onot-shared`](src/renderers/onot-shared/offer-of-source.ts)、HTML/PDF の定型句を論理キー `notice.*` 化。**デフォルト `en` は** `normalizeNoticeMarkdown` 後ゴールデンと一致
* **ロケール:** `generate --locale`、[`onot.yaml`](src/adapters/onot-config.ts) `locale:` (CLI 優先)。姉妹 Acknowledgements は `pipeline.noticeLocale` を子プロセス `--locale` に渡す想定 ([`pipeline-integration.md`](docs/pipeline-integration.md))
* **gettext (翻訳作業用):** ランタイム正本は JSON。[`l10n/gettext/`](l10n/gettext/) に `notice.pot` / `ja.po`。`npm run l10n:export-pot` / `l10n:sync-json` / `l10n:bootstrap-po` ([`docs/l10n.md`](docs/l10n.md))。`*.mo` は Git 無視

### Docs

* [ADR-007](docs/decisions/007-notice-markdown-i18n.md) 採用・[archive/009](docs/archive/009-notice-markdown-boilerplate-i18n.md) 昇格、[onot-parity.md](docs/onot-parity.md) / [architecture.md](docs/architecture.md) / [api.md](docs/api.md) / [cli.md](docs/cli.md) / [status.md](docs/status.md) 追随 (ADR-007§100% チェックリスト含む)
* [docs_mod/README.md](docs_mod/README.md): 009昇格済みスタブ (`docs_mod/` は維持)

## [0.0.8] 2026-12-26

### Chore

* [LICENSE](LICENSE) — GPL テンプレートのプログラム名・著作権行を具体化

### Docs

* [README.md](README.md): **Generation Pipeline**: Acknowledgements L1の4段 (Syft、Feluda、本 CLI Notice、Acknowledgements コピー)、L0短経路。**表示** は [S2J WP Help Tab](https://github.com/stein2nd/s2j-wp-help-tab) / [S2J About Window](https://github.com/stein2nd/s2j-about-window)、**生成** は本 CLI と Ack
* [status.md](docs/status.md): Inquiry Destination `wordpress` — `generate` (2026-12-25) と WP Help Tab 表示 (2026-12-26)、実運用表・マイルストーン #6を更新
* [status.md](docs/status.md): 索引 `npm パッケージ` **v0.0.8**、マイルストーン **v0.0.6** / **v0.0.7** / **v0.0.8** を追随

## [0.0.7] 2026-12-25

### Fixed

* [status.md](docs/status.md): Acknowledgements ホスト実運用項目 (+1) 後もプロダクトゴール **65/65** のままだった件 → **66/66** (`npm run docs:status-checklist`、`test/status-checklist.test.ts`)

### Chore

* `version:check:lock` / `version:sync:lock`: `package.json` ↔ `package-lock.json` ルートバージョン同期 ([scripts/sync-package-lock-version.mjs](scripts/sync-package-lock-version.mjs))
* `package-lock.json`: ルート `version` / `packages[""].version` を package.json に追随 (**0.0.6** 公開時の lock ルート版のずれを解消)

### Docs

* [status.md](docs/status.md): Inquiry Destination `wordpress` + `oss-notice` ホスト実運用 (2026-12-25、Notice 出力は変更なし・論点は Acknowledgements / fork Syft) ; プロダクトゴール **66/66** (`docs:status-checklist`)

## [0.0.6] 2026-12-16

### Changed

* 開発依存 — Vite **8.4.4**、ESLint **10.17**、Prettier **3.10.3**、`typescript-eslint` **8.76**、`@s2j/docs-linter` **1.0.40**、`@types/node` **26.6.12** (`package.json` / lockfile)

### Docs

* [status.md](docs/status.md) — L1 **14/14**、Acknowledgements 連携 **5/5**、プロダクトゴール **65/65**、Cozy Brew `macos-app` 実運用 (2026-12-10)
* [pipeline-integration.md](docs/pipeline-integration.md) / [onot-parity.md](docs/onot-parity.md) / [specs.md](docs/specs.md) — 上記ホスト確認と **0.0.5** 挙動に同期

### Chore

* `.gitignore` 拡張、共有 Cursor ルール [japanese-locale.mdc](.cursor/rules/japanese-locale.mdc)

## [0.0.5] 2026-12-09

### Fixed

* L1Notice — SPDX で `licenseConcluded: NOASSERTION` でも `licenseDeclared` を Components / Licenses に反映; `copyrightText` の `NOASSERTION` は表で空欄
* 見出し製品名 — `host-sbom` 等のプレースホルダ時は SPDX `DESCRIBES` パッケージ → `company.organization` ([`notice-product-name.ts`](src/core/notice-product-name.ts))
* Markdown — `_Generated: yyyy-mm-dd_`、Offer of Source を onot 同等の文言 + 節末 `Copyright {year} {holder}`

### Docs

* [ADR-006](docs/decisions/006-onot-yaml-config-and-presets.md) / [architecture.md](docs/architecture.md) / [onot-parity.md](docs/onot-parity.md) / [api.md](docs/api.md) — 上記に同期
* [status.md](docs/status.md) / [pipeline-integration.md](docs/pipeline-integration.md) / [specs.md](docs/specs.md) — Cozy Brew `macos-app` 実運用確認 (2026-12-10)

## [0.0.4] 2026-12-09

### Changed

* 開発依存 — Vite **8.4** (Rolldown ビルド)、Vitest、ESLint / Prettier / `typescript-eslint`、`@s2j/docs-linter` 等を更新 (`package.json` / lockfile)
* [README.md](README.md) — Vite / Rolldown バッジを追加

## [0.0.3] 2026-12-07

### Fixed

* CI — 姉妹 checkout (`_ack/s2j-acknowledgements`) を ESLint / Prettier 対象外にし、`tsconfigRootDir` を本パッケージ根に固定 (`eslint.config.js`、`.prettierignore`、`.gitignore`)

## [0.0.2] 2026-12-07

### Added

* [ADR-006](docs/decisions/006-onot-yaml-config-and-presets.md) フェーズ A/B — `company:` を Notice 本文 (md/html/text/pdf) に反映
* `generate --config` — lockfile (L0) でも `onot.yaml` を読み込み
* `doctor` — `--config` / `./onot.yaml` の `company:` 検証 (onot v1.2.x、`inspectOnotConfig`)
* `init --preset` (`macos-app` | `ios-app` | `wordpress` | `dir`) — C1同梱 `config/presets/**`、`npm run sync:presets` ([scripts/sync-ack-onot-presets.mjs](scripts/sync-ack-onot-presets.mjs))
* `test/preset-onot-parity.test.ts` — 姉妹 `presets/**` とバイト一致 (CI `ACK_REPO`、姉妹 checkout)
* 品質ゲート **ONOT-DOC-006**〜**010** (`scripts/test-doctor.sh`)

### Changed

* **`init` テンプレート解決** — `dir` のみ `shared`；`macos-app` / `ios-app` / `wordpress` は専用 file のみ (欠落時 exit **2**、[src/init/onot-template.ts](src/init/onot-template.ts))

### Fixed

* L0で `-f md` 指定時に format が二重化する不具合 (`src/bin/generate.ts`)
* `--config` 指定でも `company:` が本文に載らない不具合 (`buildNoticeDocument`)

### Docs

* ADR-004 / ADR-006 / [cli.md](docs/cli.md) / [architecture.md](docs/architecture.md) / [status.md](docs/status.md) (チェックリスト61/61) — 実装と同期
* [docs/archive/](docs/archive/) — 昇格済み草案007/008；[docs/issues/006-phase-c.md](docs/issues/006-phase-c.md) — フェーズ C 完了 (Epic [#2](https://github.com/stein2nd/s2j-oss-notice/issues/2)、Acknowledgements [#2](https://github.com/stein2nd/s2j-acknowledgements/issues/2) クローズ)
* [publish.md](docs/publish.md) — 同梱 `config/presets/`、リリース前 `sync:presets`

### Planned

* **v1.0.0** — **L1** Acknowledgements backend、`pipeline.engine: "oss-notice"`
* **v2.0.0** — **L0** 単体の semver 前面化 (v1公開後)

## [0.0.1] 2026-11-25

開発ベースライン。L0– L3、TypeScript API、`generate`、CI、`test:doctor` ONOT-DOC-001〜005、Acknowledgements 連携仕様・テスト。

[unreleased]: https://github.com/stein2nd/s2j-oss-notice/compare/v0.0.8...HEAD
[0.0.8]: https://github.com/stein2nd/s2j-oss-notice/releases/tag/v0.0.8
[0.0.7]: https://github.com/stein2nd/s2j-oss-notice/releases/tag/v0.0.7
[0.0.6]: https://github.com/stein2nd/s2j-oss-notice/releases/tag/v0.0.6
[0.0.5]: https://github.com/stein2nd/s2j-oss-notice/releases/tag/v0.0.5
[0.0.4]: https://github.com/stein2nd/s2j-oss-notice/releases/tag/v0.0.4
[0.0.3]: https://github.com/stein2nd/s2j-oss-notice/releases/tag/v0.0.3
[0.0.2]: https://github.com/stein2nd/s2j-oss-notice/releases/tag/v0.0.2
[0.0.1]: https://github.com/stein2nd/s2j-oss-notice/releases/tag/v0.0.1