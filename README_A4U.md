# A4Uコンサルティング株式会社 公式サイト

AstroWind（MIT License）ベースの静的サイト。単一ページ構成（トップ + 404）。

## 内容の変更

| 変更したいもの | ファイル |
|---|---|
| ページ本文（サービス・対応領域・実績・会社概要） | `src/pages/index.astro` |
| ヘッダー／フッターのメニュー | `src/navigation.ts` |
| サイト名・説明・URL・OG画像 | `src/config.yaml` |
| ブランドカラー（深海藍 #0F2B46 / #14618F / #2E9E8B / #F4F7FA） | `src/components/CustomStyles.astro` |
| ロゴ（A4 マーク + 社名） | `src/components/Logo.astro` |
| favicon | `src/assets/favicons/`（favicon.svg / favicon.ico / apple-touch-icon.png） |
| OG画像（1200×630） | `src/assets/images/og.png` |

文案ルール：事実のみ（サービス・実績・会社情報）。自画自賛のスローガンは書かない。顧客名・具体的な数字は載せない。

## ローカル開発・ビルド

前提：Node.js >= 22.22.3

```bash
npm install
npm run dev      # http://localhost:4321/a4u-website/ で確認（base パス付き）
npm run build    # dist/ に静的ファイルを生成
npm run preview  # ビルド結果をローカルで確認
```

## デプロイ

現在の設定（`src/config.yaml`）は GitHub Pages のプロジェクトサイト想定：

```yaml
site:
  site: 'https://kenzo-cheng.github.io'
  base: '/a4u-website'
```

`dist/` の中身をリポジトリ `a4u-website` の GitHub Pages に置くと
`https://kenzo-cheng.github.io/a4u-website/` で公開される（未実施）。

独自ドメインに切り替える場合は `site` をドメインに、`base` を `'/'` に変更して再ビルドする。
sitemap（`sitemap-index.xml`）と robots.txt の Sitemap 行はビルド時に自動生成される。

## メモ

- ブログ機能は無効化済み（`apps.blog.isEnabled: false`）。再開する場合は
  `src/pages/[...blog]/` と `src/data/post/` をテンプレートから復元する。
- テンプレート由来の未使用ウィジェット（Pricing、Team 等）は
  `src/components/widgets/` に残してある。ページ追加時に使える。
- プライバシーポリシー等の法務ページは未作成。必要になったら `src/pages/` に追加する。
