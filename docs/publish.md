# S2J OSS Notice — npm 公開手順

## 前提 `{@publish:s-h001}`

* `npm run test:doctor` が green
* [CHANGELOG.md](../CHANGELOG.md) にバージョン節がある
* `package.json` の `version` と Git tag (`v*`) が一致する

## GitHub と npm `{@publish:s-github-npm}`

| きっかけ | 結果 |
| --- | --- |
| tag push | [npm-publish workflow](../.github/workflows/npm-publish.yml) が実行可能 (`v*` で起動) |
| GitHub Release | Releases ページのみ (registry は変わらない) |
| `npm publish` / workflow 成功 | registry の `latest` が更新される |

初回はリポジトリ Secret に **`NPM_TOKEN`** (Granular、**Read and write (publish and stage)** または stage-only) を登録してください。CI から OTP なしで上げるには **Bypass2FA** を有効にします ([npm ドキュメント](https://docs.npmjs.com/creating-and-viewing-access-tokens/))。

## 手順 `{@publish:s-h002}`

```zsh
npm run pack:check
git tag v0.0.2   # 例: package.json version と一致
git push origin main --tags
gh release create v0.0.2 --title "v0.0.2" --notes-file CHANGELOG-excerpt.md
```

公開:

* **CI:** Actions → **Publish to npm** → `workflow_dispatch` (tag 済みのコミット) または tag push
* **ローカル:** `npm publish --access public` (`publishConfig.access` 済み)

## 同梱物 `{@publish:s-h003}`

`package.json` の `files`:

* `dist/` (ビルド成果物、`prepare` で生成)
* `config/` (`onot.yaml.example`、`presets/**/onot.yaml.example` — [ADR-006](decisions/006-onot-yaml-config-and-presets.md) C1)
* `README.md`、`LICENSE`

`docs/` は tarball に含めません (正本は GitHub)。

**メンテナンス (preset テンプレート):** 姉妹 [s2j-acknowledgements](https://github.com/stein2nd/s2j-acknowledgements) を clone し `ACK_REPO=… npm run sync:presets` で `config/` を更新してからリリースコミットする ([ADR-006](decisions/006-onot-yaml-config-and-presets.md) C1)。

## 初回公開で `404` / `401` のとき `{@publish:s-trouble}`

| 症状 | 対処 |
| --- | --- |
| `PUT … @s2j/oss-notice 404` | npm の `@s2j` 組織メンバーであること、`npm login` 済み (2FA)。GitHub `NPM_TOKEN` を **Automation** / publish 権限付き Granular Token に更新 |
| `401 Unauthorized` (ローカル `npm whoami`) | `~/.npmrc` のトークン失効。`npm login` 後、Actions Secret `NPM_TOKEN` を再設定 |
| `0.0.0-stage` / Temporary Holding Version | **初回パッケージは正常**。実体 `0.0.1` は承認待ち → 下記 [§ステージ承認](#publish-s-stage-approve) |
| `EOTP` (CI) | Granular で **Bypass2FA**、または maintainer が Web で承認 |

## ステージ承認 (初回・`0.0.0-stage`) `{@publish:s-stage-approve}`

新規パッケージでは、CI / `npm publish` 成功後も npm ページは **Temporary Holding Version (`0.0.0-stage`)** のままです。**0.0.1** 等の tarball は公開キューに入り、**2FA 付き承認** 後に `latest` になります ([Staged publishing](https://docs.npmjs.com/staged-publishing/))。

### npmjs.com (推奨) `{@publish:s-npmjs-com}`

1. ログイン → プロフィール → **Staged Packages** (またはパッケージ `@s2j/oss-notice` の管理画面)
2. **0.0.1** を確認 → **Approve** (認証アプリで2FA)
3. 数分後: `npm view @s2j/oss-notice version --prefer-online` が **0.0.1** になる

### CLI `{@publish:s-cli}`

```zsh
npm stage list @s2j/oss-notice
npm stage view <stage-id>
npm stage approve <stage-id> --otp=<6桁>
```

`npm stage list` が空でも Web の **Staged Packages** に載っていることがあります (アカウントでログインした maintainer で承認)。

公開確認:

```zsh
npm view @s2j/oss-notice version --prefer-online
```