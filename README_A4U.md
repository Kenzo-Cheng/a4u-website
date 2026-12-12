# A4Uコンサルティング株式会社 公式サイト

Lucenta（MIT License）ベースの静的サイト。単一ページ構成（トップ + 404）。
公開URL： https://kenzo-cheng.github.io/a4u-website/

## 内容の変更

| 変更したいもの | ファイル |
|---|---|
| ページ本文（サービス・対応領域・実績・会社概要） | `src/pages/index.astro` |
| サイト名・説明・連絡先・メニュー | `src/config/site.ts` |
| ブランドカラー（深海藍 #0F2B46 / #14618F / #2E9E8B / #F4F7FA） | `src/styles/global.css` の `:root` / `.on-ink` |
| ロゴ（A4 マーク + 社名） | `src/components/ui/Logo.astro`、画像は `src/assets/images/` |
| フッターのフルロゴ | `src/components/chrome/SiteFooter.astro`（`logo-full-light.png`） |
| favicon | `public/favicon.svg` / `public/favicon.ico` / `public/apple-touch-icon.png` |
| OG画像（1200×630） | `public/og.png` |

文案ルール：事実のみ（サービス・実績・会社情報）。自画自賛のスローガンは書かない。顧客名・具体的な数字は載せない。
ポジションは SAP 全モジュール対応。FI / FI-AA を特別に強調しない。
対応領域は FI / CO / SD / MM / PP / QM / PM / PS / HCM / BASIS / ABAP / BW・SAC の12領域を欠かさない。

ロゴ画像は明色面用（`logo-symbol.png` / `logo-full.png`）と暗色面用（`-light` 付き）の2種。
ヘッダーは背景の明暗で自動的に切り替わる。

## ローカル開発・ビルド

前提：Node.js >= 22.23.4

```bash
npm install
npm run dev      # http://localhost:4321/a4u-website/ で確認（base パス付き）
npm run build    # dist/ に静的ファイルを生成
npm run preview  # ビルド結果をローカルで確認
npm run check    # 型チェック
```

## デプロイ（GitHub Pages）

リポジトリ `Kenzo-Cheng/a4u-website` の2ブランチ構成：

- `main` … ソースコード（このプロジェクト）
- `gh-pages` … 公開用。`dist/` の中身 + `.nojekyll` を置く。Pages はこのブランチのルートを配信する

`astro.config.mjs` の設定はプロジェクトサイト想定：

```js
site: "https://kenzo-cheng.github.io", // src/config/site.ts の siteUrl
base: "/a4u-website",
```

更新手順：

```bash
npm run build
# main にソースをコミットして push
git add -A && git commit -m "..." && git push origin main
# gh-pages に dist/ の中身を反映（.nojekyll は残す）
git worktree add /tmp/a4u-gh-pages gh-pages
rsync -a --delete --exclude .git --exclude .nojekyll dist/ /tmp/a4u-gh-pages/
cd /tmp/a4u-gh-pages && git add -A && git commit -m "Deploy" && git push origin gh-pages
```

push 後、数分で https://kenzo-cheng.github.io/a4u-website/ に反映される。

独自ドメインに切り替える場合は `siteUrl` をドメインに、`base` を `'/'` に変更して再ビルドする。
sitemap（`sitemap-index.xml`）と robots.txt の Sitemap 行はビルド時に自動生成される。

## メモ

- テーマ由来のデモコンテンツ（work / journal / people / studio 等）は削除済み。
- プライバシーポリシー等の法務ページは未作成。必要になったら `src/pages/` に追加する。
- フォントは Epilogue / Mona Sans（いずれも SIL OFL 1.1、`src/assets/fonts/`）。
  日本語はシステムフォント（Hiragino / Yu Gothic / Noto Sans JP）で表示する。
