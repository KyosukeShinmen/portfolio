# Kyosuke Shimmen ポートフォリオ

Webアプリケーションエンジニア 新免杏輔のポートフォリオサイトです。Gatsby 5 + TypeScript + Tailwind CSS で作り、GitHub Pages で公開しています。

## 開発

```sh
npm ci
npm run develop   # http://localhost:8000
npm run typecheck
npm run build
```

## 実績(Works)・ブログを追加する

Markdown ファイルを置いて `main` に push すると、自動でページが増えて公開されます。ファイル名がそのまま URL になります(例: `content/blog/my-post.md` → `/blog/my-post/`)。

### ブログ: `content/blog/<slug>.md`

```md
---
title: 記事タイトル
date: 2026-12-09
summary: 一覧に出る要約(省略すると本文の冒頭)
tags: [開発, SEO]
draft: true   # true の間は公開されません
---

本文を Markdown で書きます。
```

### 実績: `content/works/<slug>.md`

```md
---
title: プロジェクト名
summary: 一覧と詳細ページの冒頭に出る要約
period: 2026.04 – 現在
role: 役割
team: 10名
category: biz        # biz(業務システム) / toc / seo  ※絞り込みタブに使います
categoryLabel: 業務システム / 金融
stack: [TypeScript, Vue.js, Java]
featured: true       # トップページに出す
order: 1             # 並び順(小さいほど上)
---

## 概要
## 課題
## 担当したこと
## 成果
```

### 記事内の画像: `content/assets/`

画像は `content/assets/` に置き、記事から相対パスで参照します(Obsidian の Vault 直下 `assets/` と同じ構成)。

```md
![画面のスクリーンショット](../assets/ec-mall-top.png)
```

- PNG・JPEG はビルド時にサイズ違いと WebP / AVIF が作られ、遅延読み込みされます(`gatsby-remark-images`)
- GIF・SVG などはそのままコピーされます(`gatsby-remark-copy-linked-files`)
- ファイル名にスペースがあっても(`Pasted%20image%20….png`)表示できます(`plugins/gatsby-remark-decode-image-urls`)

## プロフィールの文言

`src/data/profile.ts` にまとめています。稼働状況や働き方など、`null` の項目はサイトに表示されません。

## 公開の設定(GitHub Pages)

`.github/workflows/deploy.yml` が `main` への push でビルドし、GitHub Pages に公開します。プルリクエストではビルドの確認だけ行います。

1. リポジトリの Settings > Pages で、Source を「GitHub Actions」にする
2. Settings > Pages の Custom domain に `kyo-apps.com` を入れ、DNS に GitHub Pages 向けの A / AAAA レコードと www の CNAME を追加する
3. Settings > Secrets and variables > Actions > Variables に次を設定する
   - `SITE_URL`: 公開URL(例: `https://kyo-apps.com`)
   - `GATSBY_FORMSPREE_ID`: お問い合わせフォームの送信先(Formspree のフォームID)
