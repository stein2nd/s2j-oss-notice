# ADR-006フェーズ C/D — Issue トラッキング

[ADR-006](../decisions/006-onot-yaml-config-and-presets.md) のフェーズ C (`init --preset`) とフェーズ D (`android-app` 待ち) 用の文案・登録先です。

| # | リポジトリ | タイトル | GitHub |
| --- | --- | --- | --- |
| 1 | `s2j-oss-notice` | `feat(init): ADR-006 フェーズ C — init --preset と Ack preset onot.yaml 同期` | https://github.com/stein2nd/s2j-oss-notice/issues/1 |
| 2 | `s2j-acknowledgements` | `chore(presets): onot.yaml.example を oss-notice init --preset 同期の正本にする` | https://github.com/stein2nd/s2j-acknowledgements/issues/2 |
| 3 | `s2j-oss-notice` | Epic: ADR-006フェーズ C/D — onot.yaml preset テンプレと Android 待ち行列 | https://github.com/stein2nd/s2j-oss-notice/issues/2 |

**推奨マージ順:** Issue **2** (Ack コメント整備) → Issue **1** (oss-notice `prepack` 複製 + CLI) → Epic をクローズ。

---

## Issue **1**: `stein2nd/s2j-oss-notice`

### 本文

## 背景

[ADR-006](../decisions/006-onot-yaml-config-and-presets.md) フェーズ A/B は完了済みです。

* `generate --config` が `company:` を Notice 本文に反映
* `doctor` が `onot.yaml` (onot v1.2.x `company:`) を検証

フェーズ **C** は「**Ack `init` を二重実装しない**」前提で、`s2j-oss-notice init --preset …` から **Ack と同じ `onot.yaml` ひな型** を配布します。

参照: [ADR-004](../decisions/004-doctor-and-init-scope.md) (G2)、[pipeline-integration.md](../pipeline-integration.md)、姉妹 [presets.md](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/presets.md) § パッケージレイアウト。

## 問題

* `s2j-oss-notice init` は `config/onot.yaml.example` **一種のみ** (preset 別コメントなし)。
* Ack `init --preset macos-app|ios-app|…` は `presets/<name>/onot.yaml.example` または `presets/shared/onot.yaml.example` をコピーする **正本**。
* ホストが「YAML だけ足したい」「Ack をたたかない」とき、preset 別コメント付き例が oss-notice から取れない (`init --force` は Ack 済み YAML を **上書き** する)。

## スコープ (やること)

### CLI

* `s2j-oss-notice init --preset <name>` (候補は姉妹とそろえる)
  * `macos-app` → `presets/macos-app/onot.yaml.example` 相当
  * `ios-app` → `presets/ios-app/onot.yaml.example` 相当
  * `wordpress` → `presets/wordpress/onot.yaml.example` 相当
  * `dir` → `presets/shared/onot.yaml.example` 相当 (Ack と同じフォールバック規則)
* 既存: `-o` / `--force` / `--cwd` は維持。
* `--preset` 未指定時は現状どおり **汎用** `config/onot.yaml.example` (後方互換)。

### テンプレ正本 (要決定)

| 案 | 概要 | 推奨 |
| --- | --- | --- |
| **C1: ビルド時コピー同期** | 姉妹 `presets/**/onot.yaml.example` を `prepack` / CI で `config/presets/` に複製 | **推奨** |
| **C2: npm 共有パッケージ** | `@s2j/onot-yaml-templates` 等 | preset 増加時に検討 |
| **C3** | 手動の二重管理 (本 repo に手コピー) | **非推奨** |

採用案は **ADR-006に追記** します。

### 契約テスト

* 複製後の各 file が姉妹 preset 例と **バイト一致** (改行のみ許容可)。
* `init --preset macos-app` スモーク。
* `npm run test:doctor` に **ONOT-DOC-010** を追加。

### ドキュメント

* [cli.md](../cli.md) § `init`
* [ADR-006](../decisions/006-onot-yaml-config-and-presets.md) フェーズ C を実装済に更新
* README: Ack `init` との使い分け

## スコープ外

* `ack.config.json` / Syft / venv / Feluda (Ack `init` 正本)
* **`android-app`** (姉妹 Backlog、フェーズ D まで oss-notice 単独追加しない)
* Notice カタログ診断の Ack 統合 (ADR-004)

## 依存

* 姉妹: `s2j-acknowledgements` Issue **2** (本ファイルの Issue 表)

## 受け入れ条件

* [ ] `init --preset` が4preset で動作し、姉妹 `init` がコピーする file と内容が一致
* [ ] 汎用 `init` (preset なし) は従来どおり
* [ ] 契約テスト + `test:doctor` 通過
* [ ] ADR-006に採用案と正本パスを記載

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

[S2J OSS Notice ADR-006](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/decisions/006-onot-yaml-config-and-presets.md) フェーズ C で、姉妹 `@s2j/oss-notice` が `init --preset` から **本リポジトリの `presets/**/onot.yaml.example` と同期したテンプレ** を配布する予定です。

正本は [presets.md](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/presets.md) § パッケージレイアウト のとおり、`init` が未存在時のみ `onot.yaml` にコピーします。

## やること

1. **コメントの S2J / oss-notice 整合** (onot 必須と誤読しない)
   * 例: `presets/macos-app/onot.yaml.example` の `sktelecom/onot` のみ → `@s2j/oss-notice` / `engine: oss-notice` を併記
   * `onot v1.2.x` の `company:` 説明は維持

2. **preset ID の安定化** (`macos-app` | `ios-app` | `wordpress` | `dir` — `dir` は `shared` フォールバック)

3. **`android-app`** は本 issue では追加しない (Backlog 先行)

4. **同期契約** を presets.md または ADR に1段落 (oss-notice `prepack` 複製)

## 受け入れ条件

* [ ] 4プリセット + shared の example がホスト・ラベルのコメントを持つ
* [ ] example が `sktelecom/onot` リンクのみに依存しない
* [ ] パス変更時は CHANGELOG に破壊的変更として記載

## 連携

* 実装: `s2j-oss-notice` Issue **1** (本ファイルの Issue 表)

---

## Issue **3**: Epic (`s2j-oss-notice`)

### 本文

* [ ] Ack: preset コメント・正本パス整備 (Issue2)
* [ ] oss-notice: `init --preset` + 同期契約テスト (Issue **1**)
* [ ] [ADR-006](../decisions/006-onot-yaml-config-and-presets.md) フェーズ C を「実装済」に更新
* [ ] フェーズ D: `android-app` は Ack preset 実装後にのみ oss-notice に `--preset android-app` を追加

トラッキング正本: [docs/issues/006-phase-c.md](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/issues/006-phase-c.md)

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
  --title "Epic: ADR-006 フェーズ C/D — onot.yaml preset テンプレと android 待ち行列" \
  --label "enhancement" \
  --body-file docs/issues/.bodies/006-phase-c-epic.md
```