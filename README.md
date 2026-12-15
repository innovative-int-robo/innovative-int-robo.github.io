# 革新的ロボット学習と認知発達研究専門委員会 Webサイト

日本ロボット学会（RSJ）研究専門委員会のサイトです。GitHub Pages で公開しています。

- 公開URL: https://innovative-int-robo.github.io/
- 旧サイト: https://sig.rsj-web.org/innovative-intelligence/

## 構成

```
index.html      トップページ（研究概要・活動内容・イベント・お問い合わせ）
members.html    メンバーページ（委員長／副委員長／幹事長／幹事の写真と委員一覧）
*.jpg / *.png   members.html 用の写真
.nojekyll       Jekyll を通さず静的ファイルをそのまま配信するための空ファイル
```

すべて静的ファイル（HTML / 画像）だけで、ビルドは不要です。

## 更新のしかた

`main` ブランチに push すると、数分で公開サイトに反映されます。

## 未移行のもの

ポータルサイト（`portal/`）と交流会イベントページ（`physical_ai_community_meetup_2026/`）は
まだ旧サイトにあります。`index.html` からは旧サイトの URL へリンクしています。
移行したら、リンクを相対パス（`portal/` など）に戻してください。
