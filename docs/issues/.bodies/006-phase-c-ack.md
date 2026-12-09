## 背景

[S2J OSS Notice ADR-006](https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/decisions/006-onot-yaml-config-and-presets.md) フェーズ C で、姉妹 `@s2j/oss-notice` が `init --preset` から **本リポジトリの `presets/**/onot.yaml.example` と同期したテンプレート** を配布します (oss-notice 側は C1 実装済)。

正本は [presets.md](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/presets.md) § パッケージレイアウト のとおり、`init` が未存在時のみ `onot.yaml` にコピーします。

## やること

1. **コメントの S2J / oss-notice 整合** (onot 必須と誤読しない)
   * 例: `presets/macos-app/onot.yaml.example` の `sktelecom/onot` のみ → `@s2j/oss-notice` / `engine: oss-notice` を併記
   * `onot v1.2.x` の `company:` 説明は維持

2. **preset ID の安定化** (`macos-app` | `ios-app` | `wordpress` | `dir` — `dir` は `shared` フォールバック)

3. **`android-app`** は本 issue では追加しない (Backlog 先行)

4. **同期契約** を presets.md に1段落 (姉妹正本 → oss-notice は `npm run sync:presets` + **手動コミット**、`prepack` 自動同期はしない)

## 受け入れ条件

* [ ] CLI 4 ID (`macos-app` | `ios-app` | `wordpress` | `dir`) 用 example + `presets/shared` がホスト向けコメントを持つ (`dir` は shared 由来)
* [ ] example が `sktelecom/onot` リンクのみに依存しない
* [ ] パス変更時は CHANGELOG に破壊的変更として記載

## 連携

* 実装: https://github.com/stein2nd/s2j-oss-notice/issues/1
* トラッキング: https://github.com/stein2nd/s2j-oss-notice/blob/main/docs/issues/006-phase-c.md