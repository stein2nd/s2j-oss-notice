## 背景

[ADR-006](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/decisions/006-onot-yaml-config-and-presets.md) フェーズ A/B は完了済みです。

* `generate --config` が `company:` を Notice 本文に反映
* `doctor` が `onot.yaml` (onot v1.2.x `company:`) を検証

フェーズ **C** は「**Ack `init` を二重実装しない**」前提で、`s2j-oss-notice init --preset …` から **Ack と同じ `onot.yaml` ひな型** を配布します。

参照: [ADR-004](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/decisions/004-doctor-and-init-scope.md) (G2)、[pipeline-integration.md](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/pipeline-integration.md)、姉妹 [presets.md](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/presets.md) § パッケージレイアウト。

## 問題

* `s2j-oss-notice init` は `config/onot.yaml.example` **1種のみ** (preset 別コメントなし)。
* Ack `init --preset macos-app|ios-app|…` は `presets/<name>/onot.yaml.example` または `presets/shared/onot.yaml.example` をコピーする **正本**。
* ホストが「YAML だけ足したい」「Ack を叩かない」とき、preset 別コメント付き例が oss-notice から取れない (`init --force` は Ack 済み YAML を **上書き** する)。

## スコープ (やること)

### CLI

* `s2j-oss-notice init --preset <name>` (候補は姉妹と揃える)
  * `macos-app` / `ios-app` / `wordpress` / `dir` (`dir` は `shared` フォールバック)
* `-o` / `--force` / `--cwd` は維持。`--preset` 未指定は汎用 `config/onot.yaml.example`。

### テンプレ正本

推奨 **C1**: 姉妹 `presets/**/onot.yaml.example` を `prepack` / CI で `config/presets/` に複製。採用案を ADR-006に追記。

### 契約テスト

* 姉妹 preset 例とのバイト一致 (改行のみ許容可)
* `ONOT-DOC-010` (preset init スモーク)

## スコープ外

* `ack.config.json` / Syft / venv / Feluda
* **`android-app`** (フェーズ D、Ack 先行)
* Ack へのカタログ doctor 統合

## 依存

* Ack 側 preset 文言: https://github.com/stein2nd/s2j-acknowledgements/issues/2

トラッキング: [docs/issues/006-phase-c.md](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/issues/006-phase-c.md)

## 受け入れ条件

* [ ] `init --preset` 4 種 + 姉妹 `init` と内容一致
* [ ] 汎用 `init` 後方互換
* [ ] `test:doctor` 通過
* [ ] ADR-006フェーズ C 完了記載