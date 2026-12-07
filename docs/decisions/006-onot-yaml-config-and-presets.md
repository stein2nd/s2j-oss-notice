# ADR-006: `onot.yaml` の generate 反映・`doctor` 検証、preset テンプレート

**状態:** 採用 (フェーズ分割)  
**日付:** 2026-12-07

## 背景 `{@006-onot-yaml-config-and-presets:s-h001}`

* L1では `--config onot.yaml` を読むが、初期実装では `company:` を **型として読むだけ** で Notice 本文にほぼ反映していなかった。
* ホストの `onot.yaml` は Ack `init --preset` で preset 別コメント付きテンプレートがコピーされる一方、`@s2j/oss-notice init` は当初 **単一ファイル** のみ (G2 / [ADR-004](./004-doctor-and-init-scope.md))。
* [姉妹 Ack v0.2.0](https://github.com/stein2nd/s2j-acknowledgements) 以降、`pipeline.engine: oss-notice` がデフォルト推奨で **`init` は venv スキップ** 可能。

## 決定 `{@006-onot-yaml-config-and-presets:s-h002}`

| フェーズ | 内容 | 状態 |
| --- | --- | --- |
| **A** | `generate` が `company:` を **Notice 本文**(著作権行、Offer of Source の URL / 連絡先、タイトル fallback) に反映 | **実装済** |
| **B** | `doctor` が **`onot.yaml` を検証**(`--config`、未指定時は `./onot.yaml` があれば自動) — onot v1.2.x の `company:` 必須、レガシー top-level を FAIL | **実装済** |
| **C** | `init --preset` + **C1** 同期 (`npm run sync:presets`)。**Ack `init` は二重実装しない** | **実装済** ([Issue #1](https://github.com/stein2nd/s2j-oss-notice/issues/1)) |
| **D** | Ack 未実装 preset (**`android-app`**) は Backlog 先行。WordPress は現行 **`wordpress`** のみ (テーマ / プラグイン分岐は後日) | **待機** (着手チェックリストは [§フェーズ D](#006-onot-yaml-config-and-presets-s-h002f)) |

## フェーズ C: C1テンプレート正本 `{@006-onot-yaml-config-and-presets:s-h002b}`

| 層 | 正本 |
| --- | --- |
| 機械正本 | 姉妹 `presets/**/onot.yaml.example` |
| 本パッケージ | `config/presets/<preset>/onot.yaml.example` + `config/onot.yaml.example` |
| 同期 | `npm run sync:presets` → **コミット**。**`prepack` 自動同期はしない** |
| 契約テスト | 姉妹 clone 時 **バイト完全一致** (`test/preset-onot-parity.test.ts`) |
| C2 (共有 npm) | preset が5種超、または第3リポが同一テンプレートを要するまで **見送り** |

**`sync` 対象:** `macos-app`、`ios-app`、`wordpress`、`shared`。`config/presets/dir/` は **作らない** (`--preset dir` は `shared` を使用)。

**デフォルト `init` (preset なし):** `config/onot.yaml.example` は **`shared` の複製** (`sync` で更新)。

### preset 用語 (CLI と同期ディレクトリ) `{@006-onot-yaml-config-and-presets:s-h002c}`

| 用語 | 意味 |
| --- | --- |
| **CLI preset ID** (4) | `macos-app` \| `ios-app` \| `wordpress` \| `dir` (`INIT_PRESET_NAMES`) |
| **同期対象ディレクトリ** (4) | `presets/macos-app` … `wordpress` + `presets/shared`(`config/presets/dir/` は **作らない**) |
| **`--preset dir`** | Ack と同様、`shared/onot.yaml.example` をコピー元とする **ID のエイリアス** |
| **デフォルト `init`** | `config/onot.yaml.example` = **`shared` のバイト複製** |

「4プリセット + shared」は **物理4フォルダー + `shared` ファイル** を指し、CLI の第5ID ではない。

### テンプレート解決 (実装) `{@006-onot-yaml-config-and-presets:s-h002d}`

| `--preset` | 読むパス |
| --- | --- |
| (なし) | `config/onot.yaml.example` のみ |
| `dir` | `config/presets/shared/onot.yaml.example` のみ |
| `macos-app` / `ios-app` / `wordpress` | `config/presets/<id>/onot.yaml.example` のみ (**`shared` へはフォールバックしない**) |

専用ファイル欠落時は exit **2** (テンプレート不在)。同期漏れを `shared` 由来の内容に黙って差し替えない。

### Epic フェーズ C 締め、CI `{@006-onot-yaml-config-and-presets:s-h002e}`

| 項目 | 内容 |
| --- | --- |
| トラッキング正本 | [issues/006-phase-c.md](../issues/006-phase-c.md)(GitHub [Epic #2](https://github.com/stein2nd/s2j-oss-notice/issues/2) はミラー) |
| フェーズ C メンテ | 姉妹 `presets/**` 変更時は `npm run sync:presets` → `config/presets/` **コミット** (Ack #2 / Epic #2は2026-12-07クローズ済) |
| 契約テスト | `test/preset-onot-parity.test.ts`(姉妹 **バイト完全一致**)。CI は `ACK_REPO` で姉妹 checkout ([`.github/workflows/ci.yml`](../../.github/workflows/ci.yml)) |
| Epic とフェーズ D | **C 完了で Epic を閉じ**、フェーズ D (`android-app`) は ADR 本節 + [pipeline-integration.md](../pipeline-integration.md) で追跡 (別 Issue 化可) |

## `company:` と見出し `{@006-onot-yaml-config-and-presets:s-h003}`

| 入力 | `OSS Notice for …` の名前 |
| --- | --- |
| SBOM `documentName` | **優先** (onot / ゴールデンと同順) |
| `company.organization` | SBOM 名が空のときの fallback |
| Ack `noticeProductName` | **Ack オーケストレーション** (将来 CLI 渡し)。本 ADR の YAML キーには含めない |

## preset と YAML の役割 `{@006-onot-yaml-config-and-presets:s-h004}`

| レイヤ | 入手経路 |
| --- | --- |
| Syft / Feluda / Xcode / `engine` | **`ack.config.json`** — `s2j-acknowledgements init --preset` |
| `onot.yaml` テンプレート (preset 別コメント) | **Ack `init --preset`** または **`s2j-oss-notice init --preset`** (C1で **同一ファイル**) |
| preset なしの最短 `init` | **`s2j-oss-notice init`** → `onot.yaml.example` (= `shared`) |
| Notice **カタログ** 診断 | **`s2j-oss-notice doctor`** (bundled、`-i`)。パイプラインは Ack `doctor` |

### Ack `init` と本 CLI `init` の差 `{@006-onot-yaml-config-and-presets:s-h004b}`

Ack 済みホストで `s2j-oss-notice init --force` は preset コメントを壊すため **避けます**。

| 挙動 | Ack `init` | `s2j-oss-notice init` |
| --- | --- | --- |
| 既存 `onot.yaml` | **上書きをしない** | 警告してスキップ (`--force` で上書きする) |

## 姉妹 Ack v0.2.0 `{@006-onot-yaml-config-and-presets:s-h005}`

* `init` + `engine: oss-notice` → **venv / pip onot スキップ**。
* `doctor` → **Python onot 行なし** (Notice カタログは本 CLI `doctor` に)。
* 詳細: 姉妹 `docs/install.md`、`docs/decisions/001-venv-and-init.md` 改訂節。

## 理由 `{@006-onot-yaml-config-and-presets:s-h006}`

* [onot-parity.md](../onot-parity.md) の「設定 `onot.yaml` 読み取り互換 (L1)」を **本文まで** 満たす。
* G2「Ack `init` を二重実装しない」と矛盾しないよう、フェーズ C は **テンプレート同期** に限定し、venv / Syft は触らない。

## フェーズ D: `android-app` 着手チェックリスト `{@006-onot-yaml-config-and-presets:s-h002f}`

**前提:** 姉妹が `presets/android-app/onot.yaml.example` と `init --preset android-app` をマージ済み。**oss-notice 単独で先行追加しない。**

Ack マージ後、本パッケージは次を機械的に更新する:

1. `scripts/sync-ack-onot-presets.mjs` の `PRESET_DIRS` に `android-app`
2. `src/init/onot-template.ts` の `INIT_PRESET_NAMES` に `android-app`
3. `test/preset-onot-parity.test.ts` の `presets` 配列に `android-app`
4. [cli.md](../cli.md) § `init`、`README`、`CHANGELOG`、本 ADR のフェーズ表
5. `init.test.ts`: 未知 preset のネガティブは `foo` 等、`android-app` のポジティブを追加
6. `ack.config.json` / `defaults.json` は **Ack 正本** — 本 CLI は **onot.yaml.example のみ** 同期 (G2)

**C2 (共有 npm):** CLI ID が5種 (`android-app` 含む) になっても、第3リポまたは6種目 preset までは **見送り継続**。

## 関連 `{@006-onot-yaml-config-and-presets:s-h007}`

* トラッキング: [issues/006-phase-c.md](../issues/006-phase-c.md)
* 昇格済みスナップショット: [archive/007-init-preset-phase-c.md](../archive/007-init-preset-phase-c.md)、[archive/008-epic-adr006-phase-cd.md](../archive/008-epic-adr006-phase-cd.md)([archive/README.md](../archive/README.md))