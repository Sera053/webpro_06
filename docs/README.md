# 最終レポート：データ管理アプリ 仕様書

## ソースコード

https://github.com/Sera053/webpro_06

サーバプログラムは `report.js` である．

## システムの一覧

| システム | リソース名 | 内容 |
|-|-|-|
| ゲームコレクション | `/game` | 持っているゲーム・遊んだゲームを記録する |
| 漫画コレクション | `/manga` | 持っている漫画・読みたい漫画を記録する |
| 課題管理 | `/task` | 大学の課題と締め切りを管理する |

3つのシステムは，リソース名とページ遷移を統一している（`/〇〇`，`/〇〇/create`，`/〇〇/:number`，`/〇〇/edit/:number`，`/〇〇/update/:number`，`/〇〇/delete/:number`）．

## 仕様書

| 対象 | 仕様書 |
|-|-|
| 利用者向け（代表：ゲームコレクション） | [user.md](user.md) |
| 管理者向け | [admin.md](admin.md) |
| 開発者向け：ゲームコレクション | [dev_game.md](dev_game.md) |
| 開発者向け：漫画コレクション | [dev_manga.md](dev_manga.md) |
| 開発者向け：課題管理 | [dev_task.md](dev_task.md) |
