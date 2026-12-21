# 第12回 クライアントサイドJSとRest API

## 通信を確認するプログラム（app8.js と rest.html）

`node app8.js` で起動し，http://localhost:8080/public/rest.html の5つのボタンを順にクリックした．

| ボタン | メソッド | リソース名 | ターミナルの表示 | ブラウザのコンソール | URL欄 |
|-|-|-|-|-|-|
| 一覧取得 | GET | `/BBS` | `GET /BBS` | `{test: GET /BBS}` | `/bbs/get/` |
| 新規投稿 | POST | `/BBS` | `POST /BBS` | `{test: POST /BBS}` | `/bbs/post/` |
| 詳細取得 | GET | `/BBS/1` | `GET /BBS/1` | `{test: GET /BBS/1}` | `/bbs/get/1` |
| 更新 | PUT | `/BBS/1` | `PUT /BBS/1` | `{test: PUT /BBS/1}` | `/bbs/put/1` |
| 削除 | DELETE | `/BBS/1` | `DELETE /BBS/1` | `{test: DELETE /BBS/1}` | `/bbs/delete/1` |

分かったこと：
- 同じ `/BBS/1` でも，メソッド（GET / PUT / DELETE）が違うとサーバ側で別の処理が動く．
- サーバは HTML ではなく **JSON** を返している．
- ボタンを押してもページは切り替わらない（ページ遷移がない＝SPA）が，`pushState` によって URL 欄だけが書き換わっている．

## やってみよう(1) WebブラウザのURLを書き換える

ブラウザのコンソールで次を1行ずつ実行した．

```javascript
window.history.pushState( null, '最初のページ', '/bbs/get/1' );
window.history.pushState( null, '2番目のページ', '/bbs/get/2' );
window.history.pushState( null, '3番目のページ', '/bbs/get/3' );
```

| 操作 | URL欄 |
|-|-|
| 1行目を実行 | `/bbs/get/1` |
| 2行目を実行 | `/bbs/get/2` |
| 3行目を実行 | `/bbs/get/3` |
| 戻るボタン | `/bbs/get/2` |
| もう一度戻るボタン | `/bbs/get/1` |

- ページの中身は変わらず，**URL 欄と履歴だけ**が書き換わった．
- 戻るボタンを押すと，実行した順と逆に URL が戻った．

## 気づいたこと
- URL 欄が `/bbs/get/1` になっている状態で**再読み込み**すると，サーバに `/bbs/get/1` のページが無いので表示できない（Cannot GET）．
- スライド29ページのとおり，SPA で URL を使えるようにするには，**その URL にアクセスされたときに HTML を返す仕組み**がサーバ側にも必要になる．
