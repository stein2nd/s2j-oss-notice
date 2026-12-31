# S2J OSS Notice — Acknowledgements パイプライン統合

姉妹 [`@s2j/acknowledgements`](https://github.com/stein2nd/s2j-acknowledgements) との接続。**L1の完了定義** の一部。

## フロー `{@pipeline-integration:s-h001}`

```text
Syft (必須) → Feluda (任意) → Notice エンジン → 出力コピー
```

Notice エンジンは **`onot`** または **`oss-notice`** ([ADR-001](./decisions/001-pipeline-engine.md))。

## `ack.config.json` (想定) `{@pipeline-integration:s-h002}`

```json
{
  "pipeline": {
    "engine": "oss-notice",
    "onotConfig": "onot.yaml"
  }
}
```

**Notice ロケール (フェーズ B):** 生成時にどの翻訳カタログを使うかは **子プロセス `s2j-oss-notice`** の責務 ([ADR-007](./decisions/007-notice-markdown-i18n.md))。Acknowledgements からは **`pipeline.noticeLocale`** (正式名は姉妹 [config-schema](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/config-schema.md) / ADR で確定予定) を渡す想定。単体 `generate` は `onot.yaml` の `locale:` または `--locale`。フェーズ A は常に `en`。

| `engine` | 動作 |
| --- | --- |
| `onot` | `{venv}/bin/onot generate …` (現行) |
| `oss-notice` | `s2j-oss-notice generate …` (onot 互換 argv) |

移行期デフォルトはホスト側ポリシーです。S2J 最終形は **`oss-notice` をデフォルト** とします (姉妹 [**Acknowledgements v0.2.0**](https://github.com/stein2nd/s2j-acknowledgements) 以降、全 preset の `defaults.json` に `engine: oss-notice`、`init` で venv スキップ)。

**`android-app` preset** は姉妹側 **未実装 (Backlog)**。oss-notice だけ先行して preset を足さない ([ADR-006](./decisions/006-onot-yaml-config-and-presets.md) フェーズ D)。

**`onot.yaml` テンプレート (C1):** 機械正本は姉妹 `presets/**/onot.yaml.example`。本パッケージは `npm run sync:presets` + **Git コミット** (`prepack` 自動同期はしない)。CI は姉妹 checkout + `ACK_REPO` でバイト parity ([ADR-006](./decisions/006-onot-yaml-config-and-presets.md) § C1)。

## コマンド形 (L1) `{@pipeline-integration:s-h003}`

Acknowledgements が起動する想定 (onot 実装と同型):

```text
s2j-oss-notice generate -i {workDir}/sbom.spdx.json -f md --config {onotConfigPath} -o {workDir}/onot-notice
# ロケール (任意): --locale ja  または ack.config pipeline.noticeLocale
```

出力: `{workDir}/onot-notice/OSS_Notice_….md` → ホスト `output` (例: `ACKNOWLEDGEMENTS.md`)。

## 実行ファイル解決 `{@pipeline-integration:s-h004}`

1. `node_modules/.bin/s2j-oss-notice`
2. `PATH` 上の `s2j-oss-notice`

**`doctor`:** engine の有無・解決は **Acknowledgements `doctor` が正本**。本パッケージの `doctor` はスタンドアローン用。

## 姉妹リポジトリへの追従 `{@pipeline-integration:s-h005}`

[s2j-acknowledgements `pipeline.md`](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/pipeline.md) に **`pipeline.engine: "oss-notice"`** と実行ファイル解決を記載済み。実装は `src/application/notice-generate.ts` / `oss-notice.ts`。

E2E: 姉妹の `notice-engine.test.ts`、本リポジトリの `test/ack-engine-integration.test.ts` と `test/ack-pipeline-smoke.test.ts`。

## ホスト実運用 (参考) `{@pipeline-integration:s-h006}`

| ホスト | preset / engine | 確認 |
| --- | --- | --- |
| [S2J Cozy Brew](https://github.com/stein2nd/s2j-cozy-brew) | `macos-app`、`pipeline.engine: oss-notice`、`onot.yaml` | **2026-12-10** — `ACKNOWLEDGEMENTS.md` が onot 版と意味的同等 (製品名 `S2J Cozy Brew`、GPL Licenses、`_Generated:`、Offer / `company:`)。本 CLI **0.0.5** ([status.md](./status.md)) |

Swift 依存など SBOM に SPDX がない行は License 列が空または `(unknown)` のまま (onot と同系)。
