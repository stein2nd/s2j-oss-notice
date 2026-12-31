# [アーカイブ] 007— `init --preset` (ADR-006フェーズ C)

> **正本:** [ADR-006](../decisions/006-onot-yaml-config-and-presets.md)、[cli.md](../cli.md) § `init`。  
> **状態:** フェーズ C 実装済 (2026-12-07)。Issue [#1](https://github.com/stein2nd/s2j-oss-notice/issues/1) クローズ。

## 目的

Acknowledgements `init --preset` と同内容の `onot.yaml` テンプレートを、`s2j-oss-notice init --preset` から配布する (G2薄型 `init`、[ADR-004](../decisions/004-doctor-and-init-scope.md))。

## 採用: C1 (手動/sync コミット)

| 項目 | 決定 |
| --- | --- |
| 機械正本 | 姉妹 `s2j-acknowledgements/presets/**/onot.yaml.example` |
| npm 配布 | `config/presets/<preset>/onot.yaml.example`、`config/onot.yaml.example` (= `shared` 複製) |
| 同期 | `npm run sync:presets` — **`prepack` 自動同期はしない** |
| C2共有パッケージ | preset が5種超、または第3リポが同一テンプレートを要するまで **見送り** |

`sync` は `macos-app` / `ios-app` / `wordpress` / `shared` のみ。**`dir` 用ディレクトリは作らない** (`--preset dir` は `shared` を参照)。

## 契約テスト

姉妹 repo がある環境では **バイト完全一致** (`preset-onot-parity.test.ts`)。改行正規化は行わない。

## Acknowledgements `init` との差

| | Acknowledgements `init` | `s2j-oss-notice init` |
| --- | --- | --- |
| 既存 `onot.yaml` | **コピーしない** (冪等) | 警告してスキップ (`--force` で上書き) |

Acknowledgements 済みホストで `init --force` すると preset コメントが消えるため **非推奨**。