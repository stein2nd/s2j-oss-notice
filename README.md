# S2J OSS Notice

[![License: GPL v3](https://img.shields.io/badge/License-GPL%20v3-blue.svg)](https://www.gnu.org/)
[![Vite](https://img.shields.io/badge/vite-8.4-blue.svg)](https://vite.dev)
[![Rolldown](https://img.shields.io/badge/rolldown-1.4-blue.svg)](https://rolldown.rs/)
[![Node.js](https://img.shields.io/badge/Node.js-22+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

## Description

<!-- 
S2J OSS Notice is a TypeScript **Notice engine** that generates OSS notices and acknowledgments from SPDX/CycloneDX SBOMs (onot-compatible **Ack backend**) or lockfiles (**direct lockfile input**). It is designed to serve as a replacement for [onot](https://github.com/sktelecom/onot) when using `pipeline.engine: "oss-notice"` in [@s2j/acknowledgements](https://github.com/stein2nd/s2j-acknowledgements), and it works even on hosts that only use lockfiles it works even without [Syft](https://github.com/anchore/syft) or Python.
 -->

S2J OSS Notice は、SPDX / CycloneDX SBOM (onot 互換の **Ack backend**) または lockfile (**lockfile 直通**) から OSS Notice、謝辞を生成する TypeScript **Notice エンジン** です。[@s2j/acknowledgements](https://github.com/stein2nd/s2j-acknowledgements) の `pipeline.engine: "oss-notice"` で [onot](https://github.com/sktelecom/onot) の差し替え先として設計され、lockfile のみのホストでは [Syft](https://github.com/anchore/syft) / Python なしでも動作します。

<!-- 
For the correspondence between replacement level abbreviations (L0–L3) and their names, see [onot-parity.md](docs/onot-parity.md).
 -->

置き換えレベルの略称 (L0– L3) と名称の対応は [onot-parity.md](docs/onot-parity.md) を参照してください。

<!-- 
[S2J Acknowledgments](https://github.com/stein2nd/s2j-acknowledgements) When combined with (**v0.2.0+** recommended, `pipeline.engine: "oss-notice"` by default, **no Python venv required**), the workflow is Syft → Feluda → Notice → `ACKNOWLEDGEMENTS.md`. On its own, it is intended for [direct access to the lockfile](docs/l0-standalone.md).
 -->

[S2J Acknowledgements](https://github.com/stein2nd/s2j-acknowledgements) (**v0.2.0+** 推奨、`pipeline.engine: "oss-notice"` デフォルト、**Python venv 不要**) と組み合わせると Syft → Feluda → Notice → `ACKNOWLEDGEMENTS.md`。単体では [lockfile 直通](docs/l0-standalone.md) 向けです。

## Features

<!-- 
* **CLI**: `init` / `doctor` / `generate` — The Ack backend uses an onot-style argv; direct access to the lockfile is via `--out-file` ([cli.md](docs/cli.md))
* **`init`**: Lightweight `onot.yaml` template. `--preset macos-app | ios-app | wordpress | dir` uses **synchronized templates** with sister Ack ([ADR-006](docs/decisions/006-onot-yaml-config-and-presets.md) C1). Full-host is Ack `init --preset`
* **`doctor`**: Node, bundled license catalog, optional `-i`, **`onot.yaml` / `company:`** (onot v1.2.x). Syft / `ack.config.json` uses **Ack `doctor`** as the authoritative source ([ADR-004](docs/decisions/004-doctor-and-init-scope.md))
* **`generate`**: Reflects the `company:` value from `--config onot.yaml` in the Notice body (copyright lines, Offer of Source, etc.)
* **Ack backend**: SPDX JSON / CycloneDX → `OSS_Notice_*.md`, bundled license catalog (offline)
* **Direct lockfile support**: `composer.lock`, npm / pnpm / yarn lock → Merge multiple locks; `--resolve-license-text` optional
* **ONOT compatibility**: Key flags, exit code, HTML / Text / PDF (`docs/onot-parity.md`)
* **API**: `generateNotice()` (`@s2j/oss-notice`)
* **Quality**: Vitest, `test:doctor` (ONOT-DOC-001…010), `npm run lint` (ESLint + `tsc6` + Prettier), `lint:docs`
 -->

* **CLI**: `init` / `doctor` / `generate` — Ack backend は onot 型 argv、lockfile 直通は `--out-file` ([cli.md](docs/cli.md))
* **`init`**: 薄型 `onot.yaml` テンプレート。`--preset macos-app | ios-app | wordpress | dir` は姉妹 Ack と **同期テンプレート** ([ADR-006](docs/decisions/006-onot-yaml-config-and-presets.md) C1)。フルホストは Ack `init --preset`
* **`doctor`**: Node、bundled ライセンスカタログ、任意 `-i`、**`onot.yaml` / `company:`** (onot v1.2.x)。Syft / `ack.config.json` は **Ack `doctor`** が正本 ([ADR-004](docs/decisions/004-doctor-and-init-scope.md))
* **`generate`**: `--config onot.yaml` の `company:` を Notice 本文 (著作権行、Offer of Source 等) に反映
* **Ack backend**: SPDX JSON / CycloneDX → `OSS_Notice_*.md`、bundled ライセンスカタログ (オフライン)
* **lockfile 直通**: `composer.lock`、npm / pnpm / yarn lock → 複数 lock マージ、`--resolve-license-text` 任意
* **onot 互換**: 主要フラグ、exit code、HTML / Text / PDF (`docs/onot-parity.md`)
* **API**: `generateNotice()` (`@s2j/oss-notice`)
* **品質**: Vitest、`test:doctor` (ONOT-DOC-001…010)、`npm run lint`(ESLint + `tsc6` + Prettier)、`lint:docs`

## License

<!-- 
This project is licensed under the GPL v3.0 or later. For details, please refer to the [LICENSE](LICENSE) file.
 -->

本プロジェクトは GPL v3.0以降ライセンスの下で提供されています。詳細は [LICENSE](LICENSE) ファイルを参照してください。

## Support and Contact

<!-- 
For support, feature requests, or bug reports, please visit the [GitHub Issues](https://github.com/stein2nd/s2j-oss-notice/issues) page.
 -->

サポート、機能リクエスト、またはバグ報告については、[GitHub Issues](https://github.com/stein2nd/s2j-oss-notice/issues) ページをご覧ください。

---

## Installation

### Requirements

<!-- 
* Node.js v22+
* **Ack backend**: SPDX or CycloneDX SBOM (mostly Ack + Syft upstream); optional `onot.yaml`
* **Direct lockfile**: lockfile only (no Syft or Python venv required)
* Host OS: Any environment where Node runs (CI assumes Linux or macOS)
 -->

* Node.js v22+
* **Ack backend**: SPDX または CycloneDX SBOM (多くは Ack + Syft 上流)、任意で `onot.yaml`
* **lockfile 直通**: lockfile のみ (Syft / Python venv 不要)
* ホスト OS: Node が動く環境 (CI は Linux / macOS を想定)

### npm

<!-- 
Install it as a devDependency in the host project.
 -->

ホストプロジェクトで devDependency としてインストールします。

```zsh
npm install -D @s2j/oss-notice
```

## Usage

### Quick start

<!-- 
**Direct access to lockfile (lockfile only):**
 -->

**lockfile 直通 (lockfile のみ):**

```zsh
npm install -D @s2j/oss-notice
npx s2j-oss-notice doctor
npx s2j-oss-notice generate \
  -i ./composer.lock \
  -f md \
  --out-file ./ACKNOWLEDGEMENTS.md
```

<!-- 
**Acknowledgments for the backend (SBOM only; streamlined onboarding):**
 -->

**Acknowledgements backend (SBOM のみ・薄型オンボーディング):**

```zsh
npx s2j-oss-notice init --preset macos-app   # ios-app | wordpress | dir ("dir" is a shared template)
# Or run `npx s2j-oss-notice init`             # Default = Same as "Ack presets/shared"
npx s2j-oss-notice doctor                    # Optional: onot.yaml / catalog (Automatically verified if ./onot.yaml exists)
npx s2j-oss-notice generate \
  -i ./sbom.spdx.json \
  -f md \
  -o ./build/oss-notice/onot-notice \
  --config ./onot.yaml
```

<!-- 
**Full Pipeline (Recommended):** `ack.config.json` and Syft are on the Acknowledgements side.
 -->

**フルパイプライン (推奨):** `ack.config.json` と Syft は Acknowledgements 側です。

```zsh
npm install -D @s2j/acknowledgements@^0.2.0 @s2j/oss-notice
npx s2j-acknowledgements init --preset macos-app
npx s2j-acknowledgements doctor
npx @s2j/oss-notice doctor                   # Optional: Notice Catalog / onot.yaml
npx s2j-acknowledgements generate --config ack.config.json
```

<!-- 
Details: [pipeline-integration.md](docs/pipeline-integration.md), [l0-standalone.md](docs/l0-standalone.md).
 -->

詳細: [pipeline-integration.md](docs/pipeline-integration.md)、[l0-standalone.md](docs/l0-standalone.md)。

### Host `package.json` scripts

```json
{
  "scripts": {
    "notice:doctor": "s2j-oss-notice doctor",
    "notice:acknowledgements": "s2j-oss-notice generate -i composer.lock -f md --out-file ACKNOWLEDGEMENTS.md"
  },
  "devDependencies": {
    "@s2j/acknowledgements": "^0.2.0",
    "@s2j/oss-notice": "^0.0.2"
  }
}
```

### Integration with S2J Acknowledgements

<!-- 
| Layer | Role |
| --- | --- |
| `@s2j/acknowledgements` | Syft / Feluda / `ack.config.json`, `init --preset`, `doctor` (pipeline) |
| `@s2j/oss-notice` | Notice `generate` child process, **optional** lightweight `init` / `doctor` (catalog, `onot.yaml`) |
 -->

| 層 | 役割 |
| --- | --- |
| `@s2j/acknowledgements` | Syft / Feluda / `ack.config.json`、`init --preset`、`doctor`(パイプライン) |
| `@s2j/oss-notice` | Notice `generate` 子プロセス、**任意** の薄型 `init` / `doctor`(カタログ・`onot.yaml`) |

```json
{
  "pipeline": {
    "engine": "oss-notice",
    "onotConfig": "onot.yaml"
  }
}
```

<!-- 
See the related documents [pipeline.md](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/pipeline.md) and [ADR-001](docs/decisions/001-pipeline-engine.md).
 -->

姉妹 [pipeline.md](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/pipeline.md) と [ADR-001](docs/decisions/001-pipeline-engine.md) を参照してください。

## Generation Pipeline

<!-- 
The **`ACKNOWLEDGEMENTS.md`** file, which is included in the distribution via the host's **CI / Build**, generally follows this workflow in the Acknowledgements backend (L1).
 -->

ホストの **CI / ビルド** で配布物に含める **`ACKNOWLEDGEMENTS.md`** は、Acknowledgements backend (L1) ではおおむね次の流れです。

<!-- 
1. [S2J Acknowledgements](https://github.com/stein2nd/s2j-acknowledgements) uses **`ack.config.json`** to scan dependencies with **Syft** and generate an SBOM (e.g., `sbom.spdx.json`).
2. Similarly, S2J Acknowledgements optionally runs **Feluda** according to the host policy (optional).
3. When S2J Acknowledgements has `pipeline.engine: “oss-notice”`, it launches **this package**, `s2j-oss-notice generate`, as a child process, which outputs **`OSS_Notice_*.md`** (formatted Notice) from the SBOM and `onot.yaml`. — This is **the responsibility of `@s2j/oss-notice`**. 
4. S2J Acknowledgements copies the Notice output to the host-specified **`ACKNOWLEDGEMENTS.md`** (or similar) to complete the pipeline.
 -->

1. [S2J Acknowledgements](https://github.com/stein2nd/s2j-acknowledgements) が **`ack.config.json`** に従い、**Syft** で依存をスキャンして SBOM (`sbom.spdx.json` 等) を用意する。
2. 同じく S2J Acknowledgements が、ホスト方針に応じて **Feluda** を任意で実行する (省略可)。
3. S2J Acknowledgements が `pipeline.engine: "oss-notice"` のとき **本パッケージ** `s2j-oss-notice generate` を子プロセスとして起動し、SBOM と `onot.yaml` から **`OSS_Notice_*.md`** (Notice 整形) を出力する — ここが **`@s2j/oss-notice` の責務** です。
4. S2J Acknowledgements が Notice 成果物を、ホストが指定した **`ACKNOWLEDGEMENTS.md`** (など) にコピーしてパイプラインを完了する。

<!-- 
The official documentation for the orchestration of Stages 1, 2, and 4, as well as `init`, `doctor`, and `generate`, can be found in **Sister S2J Acknowledgments** ([pipeline.md](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/pipeline.md)). For information on connections within this repository, see [pipeline-integration.md](docs/pipeline-integration.md), and for internal data flows, see [architecture.md](docs/architecture.md).
 -->

段1・2・4と `init` / `doctor` / `generate` のオーケストレーションの正本は **姉妹 S2J Acknowledgements** です ([pipeline.md](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/pipeline.md))。本リポジトリ側の接続は [pipeline-integration.md](docs/pipeline-integration.md)、内部データ流は [architecture.md](docs/architecture.md) を参照してください。

<!-- 
**The UI display for About / License / Acknowledgments** is handled by separate libraries ([S2J WP Help Tab](https://github.com/stein2nd/s2j-wp-help-tab) and [S2J About Window](https://github.com/stein2nd/s2j-about-window)). This CLI executes **the generation chain only** and does not handle the Help tab in the admin interface or the About button.
 -->

**About / License / Acknowledgements の UI 表示** は別ライブラリ ([S2J WP Help Tab](https://github.com/stein2nd/s2j-wp-help-tab)、[S2J About Window](https://github.com/stein2nd/s2j-about-window)) が担当します。本 CLI は **生成チェーンのみ** を実行し、管理画面ヘルプタブや About ボタンは扱いません。

<!-- 
**Acknowledgements backend (L1, recommended):** When `pipeline.engine: "oss-notice"`, Acknowledgements passes the SBOM to `s2j-oss-notice generate` and aggregates the output into the host's `ACKNOWLEDGEMENTS.md` file.
 -->

**Acknowledgements backend (L1、推奨):** `pipeline.engine: "oss-notice"` 時、Acknowledgements が SBOM を渡して `s2j-oss-notice generate` を起動し、出力をホストの `ACKNOWLEDGEMENTS.md` に集約します。

```mermaid
flowchart LR
  subgraph hostCI["Host CI / Build"]
    syft["Syft (S2J fork)"]
    feluda["Feluda (optional)"]
    notice["S2J OSS Notice"]
    ackgen["S2J Acknowledgements"]
    artifact["ACKNOWLEDGEMENTS.md"]
    syft --> feluda --> notice --> ackgen --> artifact
  end
  subgraph display["Display only (not this package)"]
    artifact --> wp["S2J WP Help Tab — Admin Panel Help Tab"]
    artifact --> about["S2J About Window — About / License / Ack Button"]
  end
```

<!-- 
**Direct access to lockfile (L0):** You can generate the acknowledgments Markdown file directly from lockfile using only `s2j-oss-notice generate --out-file …`, without Syft or Acknowledgements ([l0-standalone.md](docs/l0-standalone.md)).
 -->

**lockfile 直通 (L0):** Syft / Acknowledgements なしで lockfile から `s2j-oss-notice generate --out-file …` のみで謝辞 Markdown を出せます ([l0-standalone.md](docs/l0-standalone.md))。

```mermaid
flowchart LR
  lock["composer.lock / package-lock.json / …"]
  notice["S2J OSS Notice"]
  out["ACKNOWLEDGEMENTS.md"]
  lock --> notice --> out
  out --> displayL0["WP Help Tab / About Window, etc. (Display Only)"]
```

<!-- 
The full text of the license (such as the official English version of the GPL) is not included in the generation pipeline. The host displays the repository’s `LICENSE` file in a separate tab or via a separate button (the WP Help Tab uses `PlainFile`, and the About Window uses `licenseResourceName`).
 -->

License 全文 (GPL 英文正本など) は生成パイプラインの対象外です。リポジトリの `LICENSE` をホストが別タブ・別ボタンで載せます (WP Help Tab は `PlainFile`、About Window は `licenseResourceName`)。

<!-- 
| Level | Tool | Notes |
| --- | --- | --- |
| 1 | [Syft (S2J fork)](https://github.com/stein2nd/syft/tree/s2j/gpl-appendix-copyright-marker) | SBOM / Dependency Scan (L1) |
| 2 | [Feluda](https://github.com/anistark/feluda) | **Optional** (May be omitted based on host policy) |
| 3 | **S2J OSS Notice** (This package) | SPDX / CycloneDX → Notice Markdown, etc. |
| 4 | [S2J Acknowledgements](https://github.com/stein2nd/s2j-acknowledgements) | `ACKNOWLEDGEMENTS.md` output (L1) |
| — | [S2J WP Help Tab](https://github.com/stein2nd/s2j-wp-help-tab) | Add About / License / Acknowledgements to the **Help tab** in the WordPress admin panel |
| — | [S2J About Window](https://github.com/stein2nd/s2j-about-window) | Swift **About / License / Acknowledgments** Sheet |
 -->

| 段 | ツール | 備考 |
| --- | --- | --- |
| 1 | [Syft (S2J fork)](https://github.com/stein2nd/syft/tree/s2j/gpl-appendix-copyright-marker) | SBOM / 依存スキャン (L1) |
| 2 | [Feluda](https://github.com/anistark/feluda) | **任意** (ホスト方針で省略可) |
| 3 | **S2J OSS Notice** (本パッケージ) | SPDX / CycloneDX → Notice Markdown 等 |
| 4 | [S2J Acknowledgements](https://github.com/stein2nd/s2j-acknowledgements) | `ACKNOWLEDGEMENTS.md` 出力 (L1) |
| — | [S2J WP Help Tab](https://github.com/stein2nd/s2j-wp-help-tab) | WordPress 管理画面の **ヘルプタブ** に About / License / Acknowledgements を追加 |
| — | [S2J About Window](https://github.com/stein2nd/s2j-about-window) | Swift **About / License / Acknowledgements** シート |

## CLI Reference

<!-- 
The exit codes for each subcommand are documented in the respective sections of [docs/cli.md](docs/cli.md).
 -->

サブコマンドごとの exit code は [docs/cli.md](docs/cli.md) の各節が正本です。

<!-- 
| Command | Description |
| --- | --- |
| `init` | `onot.yaml` template. `--preset <name>` (Ack sync), `-o` / `--force` / `--cwd` |
| `doctor` | Node, catalog, optional `-i`, **`onot.yaml`** (`--config` or `./onot.yaml`) |
| `generate` | SBOM: `-o <dir>` + `--config`. Lockfile: `--out-file` + optional `--config` |
| `help` / `--version` | Usage, version |
 -->

| コマンド | 説明 |
| --- | --- |
| `init` | `onot.yaml` テンプレート。`--preset <name>`(Ack 同期)、`-o` / `--force` / `--cwd` |
| `doctor` | Node、カタログ、任意 `-i`、**`onot.yaml`**(`--config` または `./onot.yaml`) |
| `generate` | SBOM: `-o <dir>` + `--config`。lockfile: `--out-file` + 任意 `--config` |
| `help` / `--version` | 使用法、バージョン |

## Documentation

<!-- 
| Document | Content |
| --- | --- |
| [docs/specs.md](docs/specs.md) | Specification Index (Official Version) |
| [docs/cli.md](docs/cli.md) | Subcommands, Exit Codes |
| [docs/api.md](docs/api.md) | TypeScript API |
| [docs/l0-standalone.md](docs/l0-standalone.md) | Standalone host with direct lockfile access (G4) |
| [docs/pipeline-integration.md](docs/pipeline-integration.md) | Ack `pipeline.engine` |
| [docs/onot-parity.md](docs/onot-parity.md) | Replacement Levels (Ack backend / onot CLI compatibility / I/O parity / direct lockfile access) |
| [docs/status.md](docs/status.md) | Implementation Progress, Checklist |
| [docs/architecture.md](docs/architecture.md) | Pipeline, Data Model |
| [docs/decisions/](docs/decisions/) | ADR (e.g., [006](docs/decisions/006-onot-yaml-config-and-presets.md) `onot.yaml` / preset) |
 -->

| 文書 | 内容 |
| --- | --- |
| [docs/specs.md](docs/specs.md) | 仕様索引 (正本) |
| [docs/cli.md](docs/cli.md) | サブコマンド、exit code |
| [docs/api.md](docs/api.md) | TypeScript API |
| [docs/l0-standalone.md](docs/l0-standalone.md) | lockfile 直通の単体ホスト (G4) |
| [docs/pipeline-integration.md](docs/pipeline-integration.md) | Ack `pipeline.engine` |
| [docs/onot-parity.md](docs/onot-parity.md) | 置き換えレベル (Ack backend / onot CLI 互換 / 入出力パリティ / lockfile 直通) |
| [docs/status.md](docs/status.md) | 実装進捗、チェックリスト |
| [docs/architecture.md](docs/architecture.md) | パイプライン、データモデル |
| [docs/decisions/](docs/decisions/) | ADR (例: [006](docs/decisions/006-onot-yaml-config-and-presets.md) `onot.yaml` / preset) |

## Testing

<!-- 
| Type | Command | Notes |
| --- | --- | --- |
| Unit & Integration | `npm test` | Vitest (SPDX Golden, direct access to lockfile, Ack smoke test) |
| Doctor Fixtures | `npm run test:doctor` | ONOT-DOC-001…010 |
| Lint | `npm run lint` | ESLint + `tsc6` + Prettier |
| Documentation | `npm run lint:docs` | `@s2j/docs-linter` |
 -->

| 種別 | コマンド | 備考 |
| --- | --- | --- |
| ユニット・統合 | `npm test` | Vitest (SPDX ゴールデン、lockfile 直通、Ack スモーク) |
| Doctor フィクスチャ | `npm run test:doctor` | ONOT-DOC-001…010 |
| Lint | `npm run lint` | ESLint + `tsc6` + Prettier |
| ドキュメント | `npm run lint:docs` | `@s2j/docs-linter` |

## Development

### Project Structure

<!-- 
* `src/` — CLI (`bin/`), adapters, core, renderers, API
* `config/` — `onot.yaml.example`, `presets/` (included with `init` / `sync:presets`)
* `test/` — fixtures, golden tests, and Ack integration read tests
* `scripts/` — `test-doctor.sh`, `sync-ack-onot-presets.mjs` (`npm run sync:presets`), license synchronization
* `docs/` — Markdown specifications
 -->

* `src/` — CLI (`bin/`)、アダプタ、コア、レンダラー、API
* `config/` — `onot.yaml.example`、`presets/` (`init` / `sync:presets` 同梱)
* `test/` — fixtures、ゴールデン、Ack 連携読み取りテスト
* `scripts/` — `test-doctor.sh`、`sync-ack-onot-presets.mjs`(`npm run sync:presets`)、license 同期
* `docs/` — 仕様 Markdown

### Setting Up Development Environment

<!-- 
1. Clone the repository:
 -->
1. リポジトリをクローンします。

   ```zsh
   git clone https://github.com/stein2nd/s2j-oss-notice.git
   cd s2j-oss-notice
   ```

<!-- 
2. Install the dependencies and run the quality gate.
 -->
2. 依存関係をインストールし、品質ゲートを実行します。

   ```zsh
   npm install
   npm run lint
   # If you've already cloned the s2j-acknowledgements repository to ../, sync the preset templates:
   npm run sync:presets
   npm test
   npm run test:doctor
   ```

### Building and Testing

```zsh
npm run build          # Vite → dist/bin/cli.js + dist/index.js
npm run format:check   # Prettier
npm run lint:docs      # Markdown (@s2j/docs-linter)
npm run pack:check     # npm pack --dry-run
```

<!-- 
Release Terminology (v1.0.0 = Ack backend, v2.0.0 = direct lockfile standalone): [CHANGELOG.md](CHANGELOG.md), [ADR-005](docs/decisions/005-npm-release-l0-standalone.md).
 -->

リリース語彙 (v1.0.0 = Ack backend、v2.0.0 = lockfile 直通単体): [CHANGELOG.md](CHANGELOG.md)、[ADR-005](docs/decisions/005-npm-release-l0-standalone.md)。

## Contributing

<!-- 
We welcome your contributions. Please follow these steps:
 -->

貢献をお待ちしています。以下の手順に従ってください。

<!-- 
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m ‘Add some amazing feature’`).
4. Push to the feature branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.
 -->

1. リポジトリをフォークしてください。
2. 機能ブランチを作成してください (`git checkout -b feature/amazing-feature`)。
3. 変更をコミットしてください (`git commit -m 'Add some amazing feature'`)。
4. 機能ブランチにプッシュしてください (`git push origin feature/amazing-feature`)。
5. Pull Request を開いてください。

<!-- 
*For detailed information, please refer to the [docs/specs.md](docs/specs.md) file.*
 -->

*詳細な仕様については、[docs/specs.md](docs/specs.md) を参照してください。*

### Development Guidelines

<!-- 
* We recommend running `npm run lint` / `npm test` / `npm run test:doctor` / `npm run format:check` / `npm run lint:docs` before committing.
* For specification changes, update the master branch in `docs/` and [decisions/](docs/decisions/), and run `npm run docs:heading-tags` if necessary.
 -->

* コミット前に `npm run lint` / `npm test` / `npm run test:doctor` / `npm run format:check` / `npm run lint:docs` を推奨します。
* 仕様変更は `docs/` の正本と [decisions/](docs/decisions/) を更新し、必要なら `npm run docs:heading-tags` を実行してください。

## Contributors & Developers

<!-- 
**S2J OSS Notice** is open-source software. The following individuals have contributed to this plugin:
 -->

**S2J OSS Notice** はオープンソース・ソフトウェアです。以下の皆様がこのツールに貢献しています。

<!-- 
* **Developer**: Koutarou ISHIKAWA
 -->

* **開発者**: Koutarou ISHIKAWA

## Acknowledgments

<!-- 
* Compatibility and Comparison Standards: [onot](https://github.com/sktelecom/onot)
* Primary Integration Target: [@s2j/acknowledgements](https://github.com/stein2nd/s2j-acknowledgements)
* Reference for CLI and Documentation Structure: [S2J Docs Linter](https://github.com/stein2nd/docs-linter)
* Display Integration: [S2J About Window](https://github.com/stein2nd/s2j-about-window), [S2J WP Help Tab](https://github.com/stein2nd/s2j-wp-help-tab)
 -->

* 互換・比較基準: [onot](https://github.com/sktelecom/onot)
* 第一統合先: [@s2j/acknowledgements](https://github.com/stein2nd/s2j-acknowledgements)
* CLI、ドキュメント構成の参考: [S2J Docs Linter](https://github.com/stein2nd/docs-linter)
* 表示連携: [S2J About Window](https://github.com/stein2nd/s2j-about-window)、[S2J WP Help Tab](https://github.com/stein2nd/s2j-wp-help-tab)
