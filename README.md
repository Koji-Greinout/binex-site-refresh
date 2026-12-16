# Binex サイト刷新案

既存の公開サイトをもとにした、ソルガム事業紹介の静的サイトです。

## ローカルで表示

```sh
python3 -m http.server 8000 --directory dist
```

ブラウザで http://localhost:8000/ を開いてください。

## GitHub Pages

`main` ブランチに変更を反映すると、GitHub Actions が `dist` を公開します。
初回は Repository Settings → Pages → Build and deployment → Source を **GitHub Actions** に設定してください。

## 編集箇所

- `dist/index.html`：本文、ナビゲーション、会社情報
- `dist/styles.css`：表示とレスポンシブ対応
- `dist/app.js`：メニューと用途切り替え
- `dist/assets/`：ロゴと画像

画像のうち field.svg と plant.svg は生成したコンセプト画像です。実際の圃場・設備の写真ではありません。会社情報と外部リンクは元サイトの掲載内容に基づきます。正式公開前に最新情報をご確認ください。

元サイト：https://binex-ver2-pre.studio.site/
