# gettext ワークフロー (`notice.*`)

ランタイムの正本は [`src/l10n/notice.<locale>.json`](../../src/l10n/) です。このディレクトリは **翻訳者向け** の POT/PO と、Poedit 等が生成する **`.mo` (git 無視)** 用です。

| ファイル | 役割 |
| --- | --- |
| `notice.pot` | `notice.en.json` から `npm run l10n:export-pot` で生成 |
| `<locale>.po` | 翻訳作業 (Poedit: 「POT ファイルから更新」= `msgmerge`) |
| `<locale>.mo` | Poedit 保存時の副産物 (**コミットしない**) |

手順の詳細: [docs/l10n.md](../../docs/l10n.md)
