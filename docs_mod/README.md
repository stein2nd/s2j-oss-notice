# docs_mod — 仕様草案置き場

`docs/` 正本に昇格する前のメモ・探索用 Markdown を置きます。

## 番号規則

| 接頭辞 | 例 | 用途 |
| --- | --- | --- |
| `docs_mod/NNN-*.md` | 昇格例: [docs/archive/007](../docs/archive/007-init-preset-phase-c.md)、[008](../docs/archive/008-epic-adr006-phase-cd.md) | 草案 (昇格後は **`docs/archive/`** へ) |
| `ONOT-DOC-NNN` | `scripts/test-doctor.sh` | CLI 品質ゲート (npm `test:doctor`) |
| `ADR-NNN` | [docs/decisions/](../docs/decisions/) | 採用済み設計決定 |

対応の正本は [docs/specs.md](../docs/specs.md) と [docs/decisions/](../docs/decisions/) です。

## 昇格フロー

1. `docs_mod/` で草案 (目的・スコープ・受け入れ条件)。
2. 実装 + `docs/cli.md` / ADR / CHANGELOG を更新。
3. 草案を [`docs/archive/`](../docs/archive/README.md) に移動 (先頭に **アーカイブ** バナー、`docs_mod/` からは削除)。
4. Issue 受け入れ条件を [docs/issues/](../docs/issues/) でチェック。

## SPEC.md について

[SPEC.md](./SPEC.md) は **2026-11-25以降 `docs/` に移行済み** の索引スタブです。正本は `docs/specs.md` 配下です。凍結スナップショットという記述は `specs.md` 移行チェックリストを参照してください。