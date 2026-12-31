# ADR-004: `init` と `doctor` のスコープ (G2 / G5)

**状態:** 採用  
**日付:** 2026-11-25

## 決定 `{@004-doctor-and-init-scope:s-h001}`

| ゲート | 本パッケージ | 姉妹 `@s2j/acknowledgements` |
| --- | --- | --- |
| **G2** `onot.yaml` 生成 | **`init`**: 薄型テンプレートコピー。デフォルト `config/onot.yaml.example`、`--preset` は Acknowledgements 同期 C1 ([ADR-006](./006-onot-yaml-config-and-presets.md)) | **`init` 正本**: preset、`ack.config.json`。**Acknowledgements v0.2.0+** + `engine: oss-notice` なら **venv スキップ** |
| **G5** `doctor` 重複回避 | **Notice エンジン単体**: Node、bundled カタログ、任意 `-i` | **パイプライン正本**: Syft、Feluda、`pipeline.engine`、Acknowledgements 設定 |

## `init` (G2) `{@004-doctor-and-init-scope:s-h002}`

```bash
s2j-oss-notice init
s2j-oss-notice init --preset macos-app   # ios-app | wordpress | dir
s2j-oss-notice init --force -o ./onot.yaml
```

| オプション | 説明 |
| --- | --- |
| `--preset <name>` | CLI preset ID4種 ([ADR-006](./006-onot-yaml-config-and-presets.md) C1、`config/presets/`) |
| `-o` / `--output` | 出力パス (デフォルト `onot.yaml`) |
| `--cwd` | ホストディレクトリ |
| `-f` / `--force` | 既存ファイルを上書き (Acknowledgements 済みホストでは **非推奨**) |

* 本 CLI: 既存ファイルは **警告してスキップ** (`--force` で置換)。Acknowledgements `init`: 未存在時のみコピーし、既存 `onot.yaml` は **変更しない**。
* **設けないもの:** `ack.config.json`、Python venv、`onot` pip インストール ([architecture.md](../architecture.md))。
* 契約・解決規則の正本: [cli.md](../cli.md) § `init`、[ADR-006](./006-onot-yaml-config-and-presets.md) § テンプレート解決。

## `doctor` (G5) `{@004-doctor-and-init-scope:s-h003}`

`ack.config.json` があるディレクトリでは、本 CLI `doctor` は **パイプライン診断しない** 旨を明示します。

| チェック | `s2j-oss-notice doctor` | `s2j-acknowledgements doctor` |
| --- | --- | --- |
| Node.js | はい | はい |
| bundled `licenses.json` | はい | いいえ |
| 任意 `-i` 形式 sniff | はい | いいえ |
| **`onot.yaml` / `company:`** (1.2.x) | はい ([ADR-006](./006-onot-yaml-config-and-presets.md) フェーズ B) | いいえ |
| Syft / Feluda / venv / onot pip | **いいえ** | はい (`oss-notice` 時は onot 行なし) |
| `engine: oss-notice` バイナリ | **いいえ** | はい |

## 理由 `{@004-doctor-and-init-scope:s-h004}`

* スタンドアローン利用 (SBOM のみ、lockfile L0) と Acknowledgements オーケストレーションを同じ CLI に詰め込まない。
* G2は Acknowledgements `init` の下位互換ではなく、**onot.yaml だけ欲しい** ホスト向けの最小経路。
