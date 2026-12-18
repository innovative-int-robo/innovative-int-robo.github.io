# 革新的ロボット学習と認知発達研究専門委員会 Webサイト

日本ロボット学会（RSJ）研究専門委員会のサイトです。GitHub Pages で公開しています。

- 公開URL: https://innovative-int-robo.github.io/
- 旧サイト: https://sig.rsj-web.org/innovative-intelligence/

## 構成

```
index.html      トップページ（研究概要・活動内容・イベント・お問い合わせ）
members.html    メンバーページ（委員長／副委員長／幹事長／幹事の写真と委員一覧）
*.jpg / *.png   members.html 用の写真
portal/         ポータルサイト（詳しくは portal/README.md）
  data/data.js  ★掲載内容（メンバー・イベント・動画）はすべてここ
physical_ai_community_meetup_2026/
                2026年11月の交流会のプログラムページと登壇者写真
sitemap.xml / robots.txt / google*.html
                検索エンジン向け（google*.html は Search Console の確認用。消さない）
.nojekyll       Jekyll を通さず静的ファイルをそのまま配信するための空ファイル
```

すべて静的ファイル（HTML / CSS / JS / 画像）だけで、ビルドは不要です。

## 更新のしかた

`main` ブランチに push すると、数分で公開サイトに反映されます。
ポータルの普段の更新は `portal/data/data.js` を編集するだけです。
名簿や所属はポータルが正で、`members.html` はそれに合わせて手で揃えています。

## 旧サイト

旧サイト（sig.rsj-web.org/innovative-intelligence/）のページは、このサイトへの転送ページに置き換えています。
ページを増やしたら `sitemap.xml` にも1行追加してください。
