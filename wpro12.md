# 第12回 クライアントサイドJSと Rest API

## 通信の確認（app8.js と rest.html）

`node app8.js` で起動し，http://localhost:8080/public/rest.html の各ボタンをクリックした．

| ボタン | ブラウザが送ったリクエスト | ターミナルの表示 | ブラウザのコンソール | URL欄 |
|-|-|-|-|-|
| 一覧取得 | GET /BBS | `GET /BBS` | `{test: "GET /BBS"}` | /bbs/get/ |
| 新規投稿 | POST /BBS | `POST /BBS` | `{test: "POST /BBS"}` | /bbs/post/ |
| 詳細取得 | GET /BBS/1 | `GET /BBS/1` | `{test: "GET /BBS/1"}` | /bbs/get/1 |
| 更新 | PUT /BBS/1 | `PUT /BBS/1` | `{test: "PUT /BBS/1"}` | /bbs/put/1 |
| 削除 | DELETE /BBS/1 | `DELETE /BBS/1` | `{test: "DELETE /BBS/1"}` | /bbs/delete/1 |

- どのボタンを押しても**ページは切り替わらず**，データ（JSON）だけがやり取りされた（SPA の動き）．
- 同じ `/BBS/1` でも，メソッド（GET / PUT / DELETE）によってサーバ側で別の処理が動いた．
- ボタンを押すと URL 欄が書き換わった．rest.js の中で `window.history.pushState` を使っているためである．

## やってみよう(1) WebブラウザのURLを書き換える

ブラウザのコンソールで次を1行ずつ実行した．

```javascript
window.history.pushState( null, '最初のページ', '/bbs/get/1' );
window.history.pushState( null, '2番目のページ', '/bbs/get/2' );
window.history.pushState( null, '3番目のページ', '/bbs/get/3' );
```

| 操作 | URL欄 |
|-|-|
| 1行目を実行 | /bbs/get/1 |
| 2行目を実行 | /bbs/get/2 |
| 3行目を実行 | /bbs/get/3 |
| 戻るボタン | /bbs/get/2 |
| 戻るボタン | /bbs/get/1 |

- URL は変わったが，**ページの再読み込みは起きなかった**（画面はそのまま）．
- 戻るボタンを押すと，URL が1つずつ前に戻った．
- 第2引数のページタイトルは，タブの表示には反映されなかった（スライドのとおり，現状では無視される）．

### 気づいたこと
URL が `/bbs/get/3` の状態でブラウザの**再読み込み**をすると，`Cannot GET /bbs/get/3`（404）になった．
pushState はブラウザの URL 欄を書き換えるだけで，サーバには `/bbs/get/3` を表示する処理が無いためである．

スライド29ページの「SPA と URL」にあるとおり，URL で直接アクセスできるようにするには，
1. Rest API とは別に，その URL で HTML を返す仕組みをサーバに作る
2. 最初のページから操作した場合も，URL を直接開いた場合も，同じように使えるようにする

必要がある．
