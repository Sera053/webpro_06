# 第8回 データの流れ（やってみよう）

## (1) データ入力（keiyo_add）の追加と、登録後に返すページの比較

### 作成・編集したファイル
| ファイル | 内容 |
|-|-|
| app5.js | 変数 `station`（配列）と `/keiyo`（一覧），`/keiyo_add`（追加）を追記 |
| views/db1.ejs | 駅を単純に並べて表示するテンプレート |
| views/db2.ejs | 駅を表（table）で表示するテンプレート |
| public/keiyo_add.html | 駅を登録するフォーム |

### 登録後に返すページの比較
| | 例1：入力画面に戻す（`res.redirect`） | 例2：一覧を表示する（`res.render`） |
|-|-|-|
| 良い点 | 続けて何件も入力しやすい | 追加したデータが本当に登録されたかすぐ確認できる |
| 悪い点 | 登録できたかどうかが画面から分からない | 続けて入力するには，リンクで入力画面に戻る必要がある |
| 再読み込みしたとき | 入力画面が再表示されるだけ | アドレスが `/keiyo_add?...` のままなので，**同じデータがもう一度追加される** |

**結論**：今回は数件しか入力しないので，**登録結果をすぐ確認できる一覧表示（例2）**を採用した．
一覧ページに「駅を追加する」リンクを付けて，続けて入力したいときにも困らないようにした．
ただし，再読み込みで二重登録される問題があるため，大量に入力する用途なら例1（リダイレクト）の方が安全である．

### ページ遷移図（採用した方）
```mermaid
stateDiagram-v2
  [*] --> /keiyo
  /keiyo --> /public/keiyo_add.html : 駅を追加するリンク
  /public/keiyo_add.html --> /keiyo_add : 登録ボタン
  /keiyo_add --> db2.ejsによる一覧表示
  /public/keiyo_add.html --> /keiyo : 一覧へ戻るリンク
```

### ページ遷移図（例1：リダイレクトした場合）
```mermaid
stateDiagram-v2
  [*] --> /public/keiyo_add.html
  /public/keiyo_add.html --> /keiyo_add
  /keiyo_add --> /public/keiyo_add.html : リダイレクト
```

## (2) 自分の興味のあるデータの一覧表示（好きなゲーム）

### データの項目
| 項目名 | 意味 | 型 | 例 |
|-|-|-|-|
| id | 番号 | 数値 | 1 |
| title | タイトル | 文字列 | マインクラフト |
| genre | ジャンル | 文字列 | サンドボックス |
| year | 発売年 | 数値 | 2011 |

### リソース名とファイル
| リソース名 | 処理 | 使うファイル |
|-|-|-|
| `/game` | ゲームの一覧を表で表示する | views/game.ejs |
| `/public/game_add.html` | ゲームの登録フォーム | public/game_add.html |
| `/game_add` | ゲームを追加して一覧を表示する | views/game.ejs |

## (3) データ追加機能
- フォームから届く値は**すべて文字列**なので，`id` と `year` は `Number()` で数値に変換してから保存した．
- 追加後は一覧（`res.render('game', ...)`）を表示する．理由は (1) と同じで，追加結果をすぐ確認できるからである．
- 一覧の下に件数（`data.length`）を表示して，追加で件数が増えたことも分かるようにした．

```mermaid
stateDiagram-v2
  [*] --> /game
  /game --> /public/game_add.html : ゲームを追加するリンク
  /public/game_add.html --> /game_add : 登録ボタン
  /game_add --> game.ejsによる一覧表示
  /public/game_add.html --> /game : 一覧へ戻るリンク
```

## 注意点（気づいたこと）
- データは変数に入っているだけなので，**サーバを止めると追加したデータは消える**（本来はDBに保存する）．
- スライドの `<input type="submit" values="登録">` は `values` ではなく `value` が正しいので，修正して書いた．

## 起動方法
```
node app5.js
```
ブラウザで http://localhost:8080/keiyo と http://localhost:8080/game を開く．
