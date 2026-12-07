# Portfolio（Next.js / GitHub Pages）

Next.js（App Router）+ TypeScript の静的書き出しによる、日本語ダークテーマのポートフォリオです。

## 使い方

```bash
npm install      # package-lock.json が生成されます（コミットしてください）
npm run dev      # http://localhost:3000
npm run build    # out/ に静的ファイルを生成
```

## 内容の編集

| 変更したい内容 | ファイル |
| --- | --- |
| サイトタイトル・説明・ナビ項目 | `src/data/site.ts` |
| 名前・肩書き・プロフィール・メール・SNS | `src/data/profile.ts` |
| スキル | `src/data/skills.ts` |
| 制作実績 | `src/data/works.ts` |
| 活動 | `src/data/activities.ts` |
| OGP画像（1200×630） | `public/ogp.png` |
| ファビコン | `public/favicon.svg` |
| 色・余白 | `src/app/globals.css` の `:root` |

制作実績の画像は `public/images/` に置き、`image: "/images/xxx.png"` と指定します。
現在の文言はすべてプレースホルダーです。

## GitHub Pages で公開

1. GitHub にリポジトリを作成して `main` に push
2. リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に設定
3. 以降、`main` への push で `.github/workflows/deploy.yml` が自動デプロイします

`<ユーザー名>.github.io` 以外のリポジトリ名では、`/<リポジトリ名>/` 配下で公開されます（basePath はワークフローが自動設定）。
ローカルで本番相当を確認する場合: `NEXT_PUBLIC_BASE_PATH=/リポジトリ名 npm run build`
