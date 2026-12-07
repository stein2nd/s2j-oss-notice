# ADR-006: `onot.yaml` の generate 反映・`doctor` 検証、preset テンプレ

**状態:** 採用 (フェーズ分割)  
**日付:** 2026-12-07

## 背景 `{@006-onot-yaml-config-and-presets:s-h001}`

* L1では `--config onot.yaml` を読むが、初期実装では `company:` を **型として読むだけ** で Notice 本文にほぼ反映していなかった。
* ホストの `onot.yaml` は Ack `init --preset` で **preset 別コメント付き例** がコピーされる一方、`@s2j/oss-notice init` は **単一テンプレ**(G2 / [ADR-004](./004-doctor-and-init-scope.md))。
* [姉妹 Ack v0.2.0](https://github.com/stein2nd/s2j-acknowledgements) 以降、`pipeline.engine: oss-notice` がデフォルト推奨で **`init` は venv スキップ** 可能。

## 決定 `{@006-onot-yaml-config-and-presets:s-h002}`

| フェーズ | 内容 | 状態 |
| --- | --- | --- |
| **A** | `generate` が `company:` を **Notice 本文**(著作権行、Offer of Source の URL / 連絡先、タイトル fallback) に反映 | **実装済** |
| **B** | `doctor` が **`onot.yaml` を検証**(`--config`、未指定時は `./onot.yaml` があれば自動) — onot v1.2.x の `company:` 必須、レガシー top-level を FAIL | **実装済** |
| **C** | `init --preset macos-app \| ios-app \| …` で Ack と **同期したテンプレ** を配布。**Ack `init` は二重に実装しない**。トラッキング: [issues/006-phase-c.md](../issues/006-phase-c.md) | **未着手** ([oss-notice #1](https://github.com/stein2nd/s2j-oss-notice/issues/1)、[Ack #2](https://github.com/stein2nd/s2j-acknowledgements/issues/2)) |
| **D** | Ack 未実装 preset (**`android-app`**、**`wordpress-plugin` 仮称**) は **Ack Backlog 先行**。oss-notice だけ先行しない | **待機** |

## `company:` と見出し `{@006-onot-yaml-config-and-presets:s-h003}`

| 入力 | `OSS Notice for …` の名前 |
| --- | --- |
| SBOM `documentName` | **優先** (onot / ゴールデンと同順) |
| `company.organization` | SBOM 名が空のときの fallback |
| Ack `noticeProductName` | **Ack オーケストレーション** (将来 CLI 渡し)。本 ADR の YAML キーには含めない |

## preset と YAML の役割 `{@006-onot-yaml-config-and-presets:s-h004}`

| レイヤ | preset の正本 |
| --- | --- |
| Syft / Feluda / Xcode / `engine` | **`ack.config.json`**(`s2j-acknowledgements init --preset`) |
| `onot.yaml` の **ホスト別コメント・例** | **当面 Ack preset コピー**；フェーズ C で `s2j-oss-notice init --preset` を **任意ショートカット** として追加 |
| Notice **カタログ** 診断 | **`s2j-oss-notice doctor`** (bundled カタログ、`-i`)。パイプラインは Ack `doctor` |

**運用注意:** Ack `init` 後に `s2j-oss-notice init --force` すると preset 用コメントを **上書き** する。

## 姉妹 Ack v0.2.0 `{@006-onot-yaml-config-and-presets:s-h005}`

* `init` + `engine: oss-notice` → **venv / pip onot スキップ**。
* `doctor` → **Python onot 行なし** (Notice カタログは本 CLI `doctor` に)。
* 詳細: 姉妹 `docs/install.md`、`docs/decisions/001-venv-and-init.md` 改訂節。

## 理由 `{@006-onot-yaml-config-and-presets:s-h006}`

* [onot-parity.md](../onot-parity.md) の「設定 `onot.yaml` 読み取り互換 (L1)」を **本文まで** 満たす。
* G2「Ack `init` を二重実装しない」と矛盾しないよう、フェーズ C は **テンプレ同期** に限定し、venv / Syft は触らない。