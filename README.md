# flipfrog.github.io

ポートフォリオサイト。Next.js の静的エクスポートで HTML を生成し、GitHub Pages で公開しています。

```sh
npm install
npm run dev     # 開発サーバー
npm run build   # out/ に静的 HTML を出力
```

- `app/`, `components/` — ページと各セクション
- `data/` — スキルと修了講座の一覧
- `styles/` — SCSS
- `public/pixel_art/` — ドット絵エディタ（単体の HTML）

`master` に push すると GitHub Actions がビルドしてデプロイします。
リポジトリの Settings → Pages → Source は「GitHub Actions」にしておく必要があります。
