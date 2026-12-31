# ADR-006フェーズ C/D — Issue トラッキング

[ADR-006](../decisions/006-onot-yaml-config-and-presets.md) のフェーズ C (`init --preset`) とフェーズ D (`android-app` 待ち) 用です。

| # | 状態 | GitHub |
| --- | --- | --- |
| 1: oss-notice `init --preset` | **完了** (C1、`sync:presets`、ONOT-DOC-010) | https://github.com/stein2nd/s2j-oss-notice/issues/1 |
| 2: Acknowledgements preset 文言 | **完了** | https://github.com/stein2nd/s2j-acknowledgements/issues/2 |
| 3: Epic | **フェーズ C 完了** (D は ADR / status 追跡) | https://github.com/stein2nd/s2j-oss-notice/issues/2 |

**同期:** `npm run sync:presets` + **手動コミット** (`prepack` 自動同期は **しない**)。**CI:** [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) が姉妹を checkout し `ACK_REPO` で `preset-onot-parity` を実行。

**受け入れ (Issue1):**

* [x] `init --preset` 4プリセット + Acknowledgements とバイト一致 (契約テスト)
* [x] デフォルト `init` → `onot.yaml.example` = `shared` 複製
* [x] `test:doctor` (010含む)
* [x] ADR-006 (C1記載)、README / cli.md
* [x] ホスト — Cozy Brew `macos-app` + `engine: oss-notice` (2026-12-10、v0.0.5)

---

## Issue **1**: `stein2nd/s2j-oss-notice`

### 本文

## 背景

[ADR-006](../decisions/006-onot-yaml-config-and-presets.md) フェーズ A/B は完了済みです。

* `generate --config` が `company:` を Notice 本文に反映
* `doctor` が `onot.yaml` (onot v1.2.x `company:`) を検証

フェーズ **C** は「**Acknowledgements `init` を二重実装しない**」前提で、`s2j-oss-notice init --preset …` から **Acknowledgements と同じ `onot.yaml` テンプレート** を配布します (**完了**)。

参照: [ADR-004](../decisions/004-doctor-and-init-scope.md) (G2)、[pipeline-integration.md](../pipeline-integration.md)、姉妹 [presets.md](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/presets.md) § パッケージレイアウト。

## 問題

* `s2j-oss-notice init` は `config/onot.yaml.example` **一種のみ** (preset 別コメントなし)。
* Acknowledgements `init --preset macos-app|ios-app|…` は `presets/<name>/onot.yaml.example` または `presets/shared/onot.yaml.example` をコピーする **正本**。
* ホストが「YAML だけ足したい」「Acknowledgements をたたかない」とき、preset 別コメント付き例が oss-notice から取れない (`init --force` は Acknowledgements 済み YAML を **上書き** する)。

## スコープ (やること)

### CLI

* `s2j-oss-notice init --preset <name>` (候補は姉妹とそろえる)
  * `macos-app` → `presets/macos-app/onot.yaml.example` 相当
  * `ios-app` → `presets/ios-app/onot.yaml.example` 相当
  * `wordpress` → `presets/wordpress/onot.yaml.example` 相当
  * `dir` → `presets/shared/onot.yaml.example` 相当 (Acknowledgements と同じフォールバック規則)
* 既存: `-o` / `--force` / `--cwd` は維持。
* `--preset` 未指定時は `config/onot.yaml.example` (**`shared` と同一**、`sync:presets` で更新)。

### テンプレート正本 (**採用 C1**)

姉妹 `presets/**` → `npm run sync:presets` → `config/presets/` + `onot.yaml.example`。`prepack` 自動同期は **しない**。

### 契約テスト

* 姉妹 clone 時 **バイト完全一致** (改行正規化なし)。
* `init --preset macos-app` スモーク。
* `npm run test:doctor` に **ONOT-DOC-010** を追加。

### ドキュメント

* [cli.md](../cli.md) § `init`
* [ADR-006](../decisions/006-onot-yaml-config-and-presets.md) フェーズ C を実装済に更新
* README: Acknowledgements `init` との使い分け

## スコープ外

* `ack.config.json` / Syft / venv / Feluda (Acknowledgements `init` 正本)
* **`android-app`** (姉妹 Backlog、フェーズ D まで oss-notice 単独追加しない)
* Notice カタログ診断の Acknowledgements 統合 (ADR-004)

## 依存

* 姉妹: `s2j-acknowledgements` Issue **2** (本ファイルの Issue 表)

## 受け入れ条件 (履歴)

* [x] 上記 (**2026-12-07完了**)

## 参考 (姉妹パス)

```text
presets/
├── macos-app/onot.yaml.example
├── ios-app/onot.yaml.example
├── wordpress/onot.yaml.example
├── dir/defaults.json
└── shared/onot.yaml.example
```

---

## Issue **2**: `stein2nd/s2j-acknowledgements`

### 本文

## 背景

[S2J OSS Notice ADR-006](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/decisions/006-onot-yaml-config-and-presets.md) フェーズ C で、姉妹 `@s2j/oss-notice` が `init --preset` から **本リポジトリの `presets/**/onot.yaml.example` と同期したテンプレート** を配布します。

正本は [presets.md](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/presets.md) § パッケージレイアウト のとおり、`init` が未存在時のみ `onot.yaml` にコピーします。

## やること

1. **コメントの S2J / oss-notice 整合** (onot 必須と誤読しない)
   * 例: `presets/macos-app/onot.yaml.example` の `sktelecom/onot` のみ → `@s2j/oss-notice` / `engine: oss-notice` を併記
   * `onot v1.2.x` の `company:` 説明は維持

2. **preset ID の安定化** (`macos-app` | `ios-app` | `wordpress` | `dir` — `dir` は `shared` フォールバック)

3. **`android-app`** は本 issue では追加しない (Backlog 先行)

4. **同期契約** を presets.md に1段落 (正本は姉妹 `presets/**` → oss-notice は `npm run sync:presets` + 手動コミット、`prepack` は使わない)

## 受け入れ条件

* [ ] CLI の4ID 用 example + `presets/shared` がホスト向けコメントを持つ (`dir` は shared 由来)
* [ ] example が `sktelecom/onot` リンクのみに依存しない
* [ ] パス変更時は CHANGELOG に破壊的変更として記載

## 連携

* 実装: `s2j-oss-notice` Issue **1** (本ファイルの Issue 表)

---

## Issue **3**: Epic (`s2j-oss-notice`)

### 本文

* [x] Ack: preset コメント、正本パス整備 (Issue **2**)
* [x] oss-notice: `init --preset` + 同期契約テスト (Issue **1**)
* [x] [ADR-006](../decisions/006-onot-yaml-config-and-presets.md) フェーズ C を「実装済」に更新
* [x] フェーズ C 締め: `npm run sync:presets` + parity / `test:doctor` 通過 (2026-12-07)
* [ ] フェーズ D: `android-app` は Acknowledgements preset 実装後にのみ oss-notice に `--preset android-app` を追加 ([ADR-006](../decisions/006-onot-yaml-config-and-presets.md) § D)

トラッキング正本: [docs/issues/006-phase-c.md](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/issues/006-phase-c.md)。履歴: [docs/archive/008](../archive/008-epic-adr006-phase-cd.md)。

**フェーズ C:** Epic #2クローズ (2026-12-07)。**フェーズ D** は本ファイルと [status.md](../status.md) で継続追跡。

---

## `gh issue create` (登録済み2026-12-07)

再登録するときは本文を [.bodies/](.bodies/) の file から渡します。

```bash
# Ack (先)
cd s2j-acknowledgements
gh issue create \
  --title "chore(presets): onot.yaml.example を oss-notice init --preset 同期の正本にする (ADR-006 フェーズ C)" \
  --label "documentation" \
  --body-file ../s2j-oss-notice/docs/issues/.bodies/006-phase-c-ack.md

# oss-notice
cd ../s2j-oss-notice
gh issue create \
  --title "feat(init): ADR-006 フェーズ C — init --preset と Ack preset onot.yaml 同期" \
  --label "enhancement" \
  --body-file docs/issues/.bodies/006-phase-c-oss.md

gh issue create \
  --title "Epic: ADR-006 フェーズ C/D — onot.yaml preset テンプレートと android 待ち行列" \
  --label "enhancement" \
  --body-file docs/issues/.bodies/006-phase-c-epic.md
```