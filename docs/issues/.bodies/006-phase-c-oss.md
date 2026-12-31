## 背景

[ADR-006](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/decisions/006-onot-yaml-config-and-presets.md) フェーズ A/B は完了済みです。

* `generate --config` が `company:` を Notice 本文に反映
* `doctor` が `onot.yaml` (onot v1.2.x `company:`) を検証

フェーズ **C** は「**Acknowledgements `init` を二重実装しない**」前提で、`s2j-oss-notice init --preset …` から **Acknowledgements と同じ `onot.yaml` テンプレート** を配布します (**完了**)。

参照: [ADR-004](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/decisions/004-doctor-and-init-scope.md) (G2)、[pipeline-integration.md](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/pipeline-integration.md)、姉妹 [presets.md](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/presets.md) § パッケージレイアウト。

## 問題

* `s2j-oss-notice init` は `config/onot.yaml.example` **1種のみ** (preset 別コメントなし)。
* Acknowledgements `init --preset macos-app|ios-app|…` は `presets/<name>/onot.yaml.example` または `presets/shared/onot.yaml.example` をコピーする **正本**。
* ホストが「YAML だけ足したい」「Acknowledgements を叩かない」とき、preset 別コメント付き例が oss-notice から取れない (`init --force` は Acknowledgements 済み YAML を **上書き** する)。

## スコープ (やること)

### CLI

* `s2j-oss-notice init --preset <name>` (候補は姉妹と揃える)
  * `macos-app` / `ios-app` / `wordpress` / `dir` (`dir` は `shared` フォールバック)
* `-o` / `--force` / `--cwd` は維持。`--preset` 未指定は汎用 `config/onot.yaml.example`。

### テンプレート正本 (採用 C1)

姉妹 `presets/**/onot.yaml.example` → `npm run sync:presets` → `config/presets/` + `config/onot.yaml.example` (= `shared`)。**手動コミット** (`prepack` 自動同期はしない)。CI は parity テストで検知。

### 契約テスト

* 姉妹 preset 例との **バイト完全一致** (改行正規化なし)
* `ONOT-DOC-010` (preset init スモーク)

## スコープ外

* `ack.config.json` / Syft / venv / Feluda
* **`android-app`** (フェーズ D、Acknowledgements 先行)
* Acknowledgements へのカタログ doctor 統合

## 依存

* Acknowledgements 側 preset 文言: https://github.com/stein2nd/s2j-acknowledgements/issues/2

トラッキング: [docs/issues/006-phase-c.md](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/issues/006-phase-c.md)

## 受け入れ条件

* [ ] `init --preset` 4 種 + 姉妹 `init` と内容一致
* [ ] 汎用 `init` 後方互換
* [ ] `test:doctor` 通過
* [ ] ADR-006フェーズ C 完了記載