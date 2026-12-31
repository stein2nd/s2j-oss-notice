# S2J OSS Notice — CLI

正本。索引は [specs.md](./specs.md)。

## グローバル `{@cli:s-h001}`

| オプション | 説明 |
| --- | --- |
| `-h` / `--help` | ヘルプ |
| `-V` / `--version` | パッケージバージョン |

## サブコマンド `{@cli:s-h002}`

| コマンド | 説明 | 優先度 |
| --- | --- | --- |
| `help` | ヘルプ | 実装済 (スタブ) |
| `generate` | Notice 生成 | **P0 (L1)** |
| `init` | `onot.yaml` テンプレート (薄型、G2) | Acknowledgements `init` がフル正本 |
| `doctor` | スタンドアローン診断 (Node、bundled カタログ、任意 `-i`、**`onot.yaml` / `company:`**) | 実装済。**パイプライン診断は Acknowledgements `doctor` が正本** (G5 / ADR-004) |

## フォーマット表記 `{@cli:s-h003}`

| 層 | 正本 |
| --- | --- |
| CLI (onot 互換) | `md` / `html` / `text` / `pdf` (`-f md` は Acknowledgements 実装と同じ) |
| TypeScript API | `markdown` 等。**`markdown` は `md` のエイリアス** ([api.md](./api.md)) |

## onot 互換 `generate` (L1) `{@cli:s-h004}`

```bash
s2j-oss-notice generate \
  -i ./build/oss-notice/sbom.spdx.json \
  -f md \
  -o ./build/oss-notice/onot-notice \
  --config ./onot.yaml
```

| オプション | 必須 | 説明 |
| --- | --- | --- |
| `-i` / `--input` | yes | SBOM パス |
| `-f` / `--format` | no | デフォルト `md` |
| `-o` / `--output` | yes (L1) | **ディレクトリのみ** ([ADR-002](./decisions/002-output-flags.md)) |
| `--config` | no | `onot.yaml` (1.2.x `company:` → 本文の著作権行、Offer of Source、見出し fallback、[ADR-006](./decisions/006-onot-yaml-config-and-presets.md)) |
| `--locale` | no | ボイラープレートロケール (デフォルト `en`、`ja` 等)。`onot.yaml` `locale:` より優先 ([l10n.md](./l10n.md)) |
| `--online` | no | L3 |
| `--json` / `-q` | no | L2 (onot 同等) |

## S2J ネイティブ `generate` (L0) `{@cli:s-h005}`

`-o` ではなく **`--out-file`** で単一ファイルに書き込みます。

```bash
s2j-oss-notice generate \
  -i ./composer.lock \
  -f md \
  --out-file ./ACKNOWLEDGEMENTS.md
```

| オプション | 説明 |
| --- | --- |
| `-i` (反復可) | 単一 lock、または **複数 lock のマージ** |
| `--include-dev` | dev 依存を含める (デフォルト false) |
| `--resolve-license-text` | `## License texts` に bundled / `--online` 全文を付与 |

## `init` (薄型、G2) `{@cli:s-h006}`

```bash
s2j-oss-notice init
s2j-oss-notice init --preset macos-app
s2j-oss-notice init --force -o ./onot.yaml
```

| モード | テンプレート |
| --- | --- |
| デフォルト | `config/onot.yaml.example` (`shared` と同一、`sync:presets` で更新) |
| `--preset macos-app \| ios-app \| wordpress \| dir` | `config/presets/…` (Acknowledgements とバイト同期、[ADR-006](./decisions/006-onot-yaml-config-and-presets.md) C1) |
| `--preset dir` | `config/presets/shared/onot.yaml.example` のみ (`dir/` ディレクトリはない) |

`macos-app` / `ios-app` / `wordpress` は **専用ファイルのみ** (`shared` にフォールバックしない)。欠落時は exit **2**。

`ack.config.json` や venv は **作成しません**。フルパイプラインは **`s2j-acknowledgements init --preset …`** です。Acknowledgements 済みの `onot.yaml` があるホストで **`s2j-oss-notice init --force` は非推奨** (preset コメントが失われる)。本 CLI は既存時は警告してスキップする。

**Exit code (`init` のみ):** 下表。`generate` / `doctor` 固有の code は **各節** を正本とする。共通意味は末尾 [Exit code](#exit-code-l2以降-onot-整合) (L2)。

| code | 意味 |
| --- | --- |
| 0 | 書き込み、または既存ファイルをスキップ |
| 1 | 未知の `--preset` |
| 2 | テンプレートファイル不在 |

| オプション | 説明 |
| --- | --- |
| `--preset <name>` | `macos-app` \| `ios-app` \| `wordpress` \| `dir` |
| `-o` / `--output` | 出力パス (デフォルト `./onot.yaml`) |
| `--cwd <dir>` | ホスト作業ディレクトリ |
| `-f` / `--force` | 既存 `onot.yaml` を上書き |

## `doctor` (スタンドアローン、G5) `{@cli:s-h007}`

```bash
s2j-oss-notice doctor
s2j-oss-notice doctor -i ./sbom.spdx.json
s2j-oss-notice doctor --config ./onot.yaml
```

| チェック | 内容 |
| --- | --- |
| Node.js | `>=22` (package `engines`) |
| bundled カタログ | `licenses.json` から MIT 等を参照可能 |
| `onot.yaml` | `--config` またはホスト直下の `./onot.yaml` があれば自動。`company:` 必須 (1.2.x) |
| `-i` / `--input` | 読み取り可能かつ `detectInputKind` が `unknown` でない |

exit `0` = すべて OK、`1` = いずれか FAIL。
Syft / onot pip / Acknowledgements 設定は **検査しません** (姉妹 `doctor` が正本)。

## Exit code (L2以降 onot 整合) `{@cli:s-h008}`

サブコマンド固有の code (例: `init` の2 = テンプレート不在) は **各サブコマンド節** を正本とし、下表は共通の意味です。

**2は、用法エラーに使いません。** Acknowledgements は、子プロセス exit をそのまま伝播します。

| コード | 意味 |
| --- | --- |
| 0 | 成功 |
| 1 | その他の失敗 (**CLI 引数不足・用法エラーを含む**) |
| 2 | 入力の読み取り・パース失敗 |
| 3 | ライセンス解決失敗 |
| 4 | 設定不正 |
