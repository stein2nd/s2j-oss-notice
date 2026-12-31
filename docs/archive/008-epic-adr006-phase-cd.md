# [アーカイブ] 008— Epic ADR-006フェーズ C/D

> **正本 (昇格済 2026-12-07):** [ADR-006](../decisions/006-onot-yaml-config-and-presets.md) (用語、テンプレート解決、Epic/CI、フェーズ D チェックリスト)、[issues/006-phase-c.md](../issues/006-phase-c.md)、[pipeline-integration.md](../pipeline-integration.md) § C1、[cli.md](../cli.md) § `init`。

# 008— Epic ADR-006フェーズ C/D (onot.yaml preset、Android 待ち)

**目的:** [GitHub Epic #2](https://github.com/stein2nd/s2j-oss-notice/issues/2) と [docs/issues/006-phase-c.md](../issues/006-phase-c.md) を実装・同期の正本としてそろえる。昇格先はトラッキング更新 + (必要なら) ADR-006フェーズ D 節の追記。

**関連正本:** [ADR-006](../decisions/006-onot-yaml-config-and-presets.md)、[archive/007](./007-init-preset-phase-c.md)(フェーズ C 完了スナップショット)。

---

## 1. 現状スナップショット (2026-12-07時点)

| 項目 | 状態 |
| --- | --- |
| oss-notice フェーズ A/B | 実装済 |
| oss-notice フェーズ C (`init --preset`、C1同梱、`sync:presets`) | **ローカル実装済** ([Issue #1](https://github.com/stein2nd/s2j-oss-notice/issues/1) クローズ想定) |
| ADR-006表のフェーズ C | **実装済** (ワークスペース ADR) |
| Acknowledgements [Issue #2](https://github.com/stein2nd/s2j-acknowledgements/issues/2) (preset コメント・同期契約の段落) | **未完了** (Epic クローズのブロッカー) |
| フェーズ D (`android-app`) | **待機** — Acknowledgements preset 先行 |

```mermaid
flowchart LR
  Ack2[Acknowledgements Issue 2\nコメント・presets.md]
  Sync[npm run sync:presets\n手動コミット]
  Oss1[oss-notice Issue 1\ninit --preset C1]
  Epic[Epic 2 クローズ]
  D[フェーズ D android-app]

  Ack2 --> Sync
  Sync --> Oss1
  Oss1 --> Epic
  D -.->|Acknowledgements preset 後| Oss1
```

**Epic クローズとフェーズ D:** Epic 本文の D チェックは **長期バックログ** として残し、C 完了時点では「C 系チェックのみ満たして Epic を閉じ、D は ADR-006 + pipeline-integration + 新規 Issue で追跡」とする案を **推奨**(下記 §5)。

---

## 2. `docs_mod/` 配下および兄弟文書の横断レビュー

### 2.1. トラッキングの陳腐化

| 場所 | 問題 | 実装時の迷い |
| --- | --- | --- |
| GitHub Epic #2本文 | oss-notice #1、ADR「実装済」が未チェックのまま | 「まだ init 未実装 ?」と誤認 |
| [006-phase-c.md](../issues/006-phase-c.md) Issue 表 L9 | Epic が「フェーズ C 完了待ち」 | Issue #1完了後は **「Acknowledgements #2待ち」** が正確 |
| [006-phase-c.md](../issues/006-phase-c.md) Issue3節 | #1 / ADR 更新が `[ ]` | 正本 ADR は C 実装済 — チェックリストだけ古い |

**ベストプラクティス:** トラッキング正本は `docs/issues/006-phase-c.md` のみとし、Epic #2本文は **マイルストーン時に `gh issue edit` で同期** (または Epic を D 専用にリネームして #2を閉じる)。

### 2.2. **prepack** 表記の矛盾 (重要)

| 場所 | 記述 |
| --- | --- |
| ADR-006 / archive/007 / 006-phase-c L11,57 | **`prepack` 自動同期はしない** |
| Acknowledgements Issue 本文、[.bodies/006-phase-c-ack.md](../issues/.bodies/006-phase-c-ack.md) L17 | oss-notice **`prepack` 複製** |
| [.bodies/006-phase-c-oss.md](../issues/.bodies/006-phase-c-oss.md) L28 | C1を「**`prepack` / CI** で複製」 |

**正:** 姉妹 `presets/**` → `npm run sync:presets` → `config/presets/` + `config/onot.yaml.example` → **Git コミット**。CI は **parity テスト** (姉妹 clone 時) で検知し、**`prepack` では回さない**。

**実装時:** `package.json` に `prepack` フックを足さない。Acknowledgements `presets.md` の同期段落も同じ語彙に統一する。

### 2.3.**4プリセット** と `shared` の数え方

| 文書 | 言い方 |
| --- | --- |
| Issue #1受け入れ | 「`init --preset` **4プリセット**」 |
| Acknowledgements 受け入れ | 「**4プリセット + shared** の example」 |

**整理 (用語案 — 以降の文書はこの表にそろえる):**

| 用語 | 意味 |
| --- | --- |
| **CLI preset ID** (4) | `macos-app` \| `ios-app` \| `wordpress` \| `dir`(`INIT_PRESET_NAMES`) |
| **同期対象ディレクトリ** (4) | `presets/macos-app` … `wordpress` + `presets/shared`(**`dir/` は作らない**) |
| **`--preset dir`** | Acknowledgements と同様、`shared/onot.yaml.example` をコピー元とする **ID のエイリアス** |
| **デフォルト `init` (preset なし)** | `config/onot.yaml.example` = **`shared` のバイト複製** |

「4 + shared」は **物理4ディレクトリ + shared** であり、CLI 上の第5プリセットではない。Acknowledgements 受け入れ条件は「**4ID 用の example (dir は shared 由来) + shared ファイルそのもの**」と読むと ADR と一致する。

### 2.4. 契約テスト・改行

| 場所 | 記述 |
| --- | --- |
| ADR-006 / archive/007 / 006-phase-c | **バイト完全一致**、改行正規化なし |
| `.bodies/006-phase-c-oss.md` | 「改行のみ許容可」 |

**正:** `test/preset-onot-parity.test.ts` は `expect(local).toBe(ack)` — **改行も含め完全一致**。草案 `.bodies` は ADR に合わせて修正する。

### 2.5. 表記ゆれ (旧 `.bodies` 草案)

**ベストプラクティス:** ユーザー向け README / ADR / `docs/issues` は **「テンプレート」** に統一。GitHub Issue 再投稿用 `.bodies` もそろえる (textlint `no-synonyms` と同趣旨)。

| 場所 | 表記 |
| --- | --- |
| `docs/issues/006-phase-c.md` | 統一後の正表記 |
| `.bodies/006-phase-c-oss.md` | 旧草案 (短縮語・ひな型) |
| `.bodies/006-phase-c-ack.md` | 旧草案 (短縮語) |

### 2.6. `onot v1.2.x` 表記

README 等は `onot v1.2.x`。textlint が `onot v1.2.x` に寄せる場合がある — **ADR / cli.md の `onot v1.2.x` を正** とし、括弧前後のスペースは prh ルールに従う。

### 2.7. `docs_mod/README.md` と archive/007

| 項目 | 評価 |
| --- | --- |
| 番号規則・昇格フロー | 明確 |
| archive/007 | フェーズ C と一致。**Epic C/D の残りは本008が引き継ぎ** |
| SPEC.md スタブ | 問題なし (正本は `docs/specs.md`) |

**あいまいさ:** `docs_mod/NNN-*.md` の「昇格後は archive」— 本008は Epic クローズ後に archive 化し、**フェーズ D だけ ADR-006に短いチェックリストを残す** のがよい。

### 2.8. 実装と ADR の細部 (迷いどころ)

| トピック | ADR / 文書 | コード | メモ |
| --- | --- | --- | --- |
| `dir` フォールバック | `shared` のみ | `onotTemplateCandidates` が各 preset で **shared を第2候補** | macos 等の専用ファイル欠落時に **shared に黙って落ちる** 可能性。同期運用では問題になりにくいが、**厳格化するなら** macos/ios/WordPress は専用パスのみに限定 (dir だけ shared) |
| `android-app` | CLI に存在しない (exit1) | `init.test.ts` で検証済 | フェーズ D で `INIT_PRESET_NAMES` + `PRESET_DIRS` + parity に **1箇所ずつ追加** |
| ONOT-DOC-010 | preset init スモーク | `macos-app` 生成 + 本文に `macos-app` | コメント依存 — Acknowledgements #2でコメント構造を変えるときは010の assert を見直す |
| CI 姉妹 clone | 006-phase-c では明示弱い | `.github/workflows/ci.yml` で Acknowledgements checkout 想定 | **ベストプラクティス:** `docs/issues` に「CI = 契約テスト実行環境」と1行追記 |

### 2.9. フェーズ D (Android-app) の未定義

ADR-006フェーズ D は1行のみ:

* Acknowledgements **未実装** のため oss-notice 単独で `--preset android-app` を **足さない**。
* WordPress は **`wordpress` 一種** (テーマ / プラグイン分岐は後日)。

**文書間ギャップ:** フェーズ D 着手時の **ファイル変更リスト** がどこにもない。下記 §4を実装チェックリストの草案とする。

### 2.10. 推奨マージ順の更新

Epic / `.bodies/006-phase-c-epic.md`:

> Acknowledgements #2 → oss-notice #1 → Epic クローズ

**現実的な順 (#1完了後):**

1. Acknowledgements #2 (`presets/**/onot.yaml.example` コメント + `presets.md` 同期段落)
2. oss-notice: `npm run sync:presets` → コミット → `npm test` / parity / `test:doctor`
3. `docs/issues/006-phase-c.md` + Epic #2チェック更新 → **Epic クローズ (D は別追跡)**

---

## 3. Epic #2受け入れ (改訂案)

フェーズ **C** 完了の定義:

* [x] oss-notice Issue #1の受け入れ ([006-phase-c.md](../issues/006-phase-c.md) 上部)
* [x] ADR-006フェーズ C = 実装済 (リポジトリに反映、push 済みであること)
* [ ] Acknowledgements Issue #2完了
* [ ] 上記後の `sync:presets` 結果が `main` にコミットされている
* [ ] (任意) 姉妹あり CI で parity が skip されない

フェーズ **D** (Epic に残すか別 Issue 化):

* [ ] Ack: `presets/android-app/onot.yaml.example` + `init --preset android-app`
* [ ] oss-notice: `android-app` を `INIT_PRESET_NAMES` / `sync` / parity / cli.md / README に追加
* [ ] ADR-006フェーズ D 行を「実装済」または「一部 (WordPress 分岐は backlog)」に更新

---

## 4. フェーズ D 実装チェックリスト (草案)

Acknowledgements 側がマージされた **次のコミット** で oss-notice は次を機械的に行う:

1. `scripts/sync-ack-onot-presets.mjs` の `PRESET_DIRS` に `android-app`
2. `src/init/onot-template.ts` の `INIT_PRESET_NAMES` に `android-app`
3. `test/preset-onot-parity.test.ts` の `presets` 配列に `android-app`
4. `docs/cli.md` § `init`、`README`、`CHANGELOG`、ADR-006表
5. `init.test.ts`: 未知プリセットのネガティブを `foo` 等にし、`android-app` ポジティブを追加
6. Acknowledgements `defaults.json` / `ack.config.json` のひな型は **Acknowledgements 正本** — oss-notice は **onot.yaml.example のみ** 同期 (G2)

**C2 (共有 npm パッケージ):** ADR の「プリセットが5種超」— `android-app` 追加で **ちょうど5CLI ID**。**C2見送り継続** unless 第3リポまたは6種目プリセット。

---

## 5. ベストプラクティスまとめ

1. **単一の機械正本:** 姉妹 `s2j-acknowledgements/presets/**/onot.yaml.example`。oss-notice は常に **pull 型** (sync + commit)。
2. **語彙固定:**「テンプレート」「`npm run sync:presets`」「`prepack` は使わない」「CLI preset ID4種」「同期ディレクトリ4つ」。
3. **契約:** バイト一致のみ。LF / 末尾改行も Acknowledgements とそろえる (EditorConfig / `.gitattributes` は姉妹と同 policy が理想)。
4. **トラッキング:** `docs/issues/006-phase-c.md` を正本 → GitHub Issues はミラー。マイルストーンで Epic 本文更新。
5. **Epic のスコープ:** C 完了で Epic を閉じ、D は **ラベル `ADR-006-phase-D` の Issue** を1本立てると、未チェック項目が永続化して混乱しない。
6. **Acknowledgements #2完了の定義:** コメントだけでなく **presets.md に C1段落** (ACK_REPO、手動 sync、parity、dir → shared) を書く — oss-notice ADR-006§ C1へのリンク1本。
7. **init 挙動の再掲:** Acknowledgements 済みホストで `s2j-oss-notice init --force` は **非推奨** (archive/007と ADR-006一致)。ドキュメントのトラブルシュートに1行あるとよい。
8. **昇格:** 本008は Epic C クローズ時に `docs/archive/008-epic-adr006-phase-cd.md` に置き、フェーズ D チェックリストは ADR-006または `docs/issues/` に残す。

---

## 6. 直近アクション (Epic 対応)

| 担当 | アクション |
| --- | --- |
| Acknowledgements | Issue #2— example コメント + `presets.md` 同期契約 |
| oss-notice | Acknowledgements マージ後 `sync:presets`、config コミット、トラッキング、`.bodies` の **prepack / 改行 / 用語** 修正 |
| oss-notice | `docs/issues/006-phase-c.md` の Epic 節と Issue 表を §3に合わせて更新 |
| 任意 | Epic #2を C 完了で close + フェーズ D 用新 Issue |

---

*2026-12-07: `docs/` 正本に昇格済。本ファイルは [docs/archive/](./README.md) の履歴用スナップショット。*