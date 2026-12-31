# docs_mod — 仕様草案置き場

`docs/` 正本に昇格する前のメモ・探索用 Markdown を置きます。

## 番号規則

| 接頭辞 | 例 | 用途 |
| --- | --- | --- |
| `docs_mod/NNN-*.md` | 昇格例: [docs/archive/007](../docs/archive/007-init-preset-phase-c.md)、[008](../docs/archive/008-epic-adr006-phase-cd.md) | 草案 (昇格後は **`docs/archive/`** に) |
| `ONOT-DOC-NNN` | `scripts/test-doctor.sh` | CLI 品質ゲート (npm `test:doctor`) |
| `ADR-NNN` | [docs/decisions/](../docs/decisions/) | 採用済み設計決定 |

対応の正本は [docs/specs.md](../docs/specs.md) と [docs/decisions/](../docs/decisions/) です。

## 採番 (混同防止)

| 接頭辞 | 例 | 意味 |
| --- | --- | --- |
| `docs_mod/NNN` | 009 | 当リポの **仕様草案** 通番 (昇格後は `docs/archive/NNN-*`) |
| 当リポ `ADR-NNN` | 昇格予定 [007-notice-markdown-i18n](../docs/decisions/) (未作成) | **`docs/decisions/`** の設計決定。草案009≠ ADR009 |
| `docs/archive/007` | [007-init-preset-phase-c](../docs/archive/007-init-preset-phase-c.md) | 旧 `docs_mod`。**009 (i18n) とは無関係** |
| 姉妹 Acknowledgements `ADR-007` | [007-notice-product-name-resolution](https://github.com/stein2nd/s2j-acknowledgements/blob/main/docs/decisions/007-notice-product-name-resolution.md) | 見出し `OSS Notice for …` の **製品名 (`%1$s` 引数)**。当リポ **ADR-007 (i18n)** とは別リポ・別トピック |

Issue やチャットで「ADR-007」だけ書くときは **リポ名かトピック (製品名 / ボイラープレート i18n)** を添える。

## 進行中の草案

*(なし — 新規は `NNN-*.md` をここに追加)*

## 昇格済み (リダイレクト)

| 番号 | `docs_mod/` | 正本 |
| --- | --- | --- |
| 009 | [009-notice-markdown-boilerplate-i18n.md](./009-notice-markdown-boilerplate-i18n.md) | [ADR-007](../docs/decisions/007-notice-markdown-i18n.md)、[archive/009](../docs/archive/009-notice-markdown-boilerplate-i18n.md) |

**注:** 昇格後も `docs_mod/` のスタブとフォルダーは **削除しない** (後日の起草用)。archive は全文スナップショット。

## 昇格フロー

1. `docs_mod/` で草案 (目的・スコープ・受け入れ条件)。
2. 実装 + `docs/cli.md` / ADR / CHANGELOG を更新。
3. 草案を [`docs/archive/`](../docs/archive/README.md) にコピー (アーカイブバナー付き)。`docs_mod/NNN-*.md` は **昇格済みスタブ**に差し替え (**フォルダーは残す**)。
4. Issue 受け入れ条件を [docs/issues/](../docs/issues/) でチェック。

## SPEC.md について

[SPEC.md](./SPEC.md) は **2026-11-25以降 `docs/` に移行済み** の索引スタブです。正本は `docs/specs.md` 配下です。凍結スナップショットという記述は `specs.md` 移行チェックリストを参照してください。