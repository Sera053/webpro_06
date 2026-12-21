# 第9回 データの詳細表示（やってみよう）

## (1) 一覧表示と詳細表示

### 作成・編集したファイル
| ファイル | 内容 |
|-|-|
| app5.js | 変数 `station2` と `/keiyo2`（一覧），`/keiyo2/:number`（詳細）を追記 |
| views/keiyo2.ejs | 一覧のテンプレート．駅名が詳細ページへのリンクになっている |
| views/keiyo2_detail.ejs | 詳細のテンプレート |

### スキーマ（station2）
| 項目名 | 型 | 内容 |
|-|-|-|
| id | 数値 | 駅ID |
| code | 文字列 | 駅コード |
| name | 文字列 | 駅名 |
| change | 文字列 | 乗り換え線 |
| passengers | 数値 | 乗降客数 |
| distance | 数値 | 東京駅からの距離（km） |

### query と params の違い
| | URLの例 | 受け取り方 |
|-|-|-|
| query | `/keiyo_add?id=8&code=JE18` | `req.query.id` |
| params | `/keiyo2/1` | `app.get("/keiyo2/:number", ...)` と書いて `req.params.number` |

### スライドから直したところ
- 詳細ページの「ID」の行に `data.code` が表示されていたので，`data.id` に直し，「駅コード」の行を別に作った．
- スキーマにある「乗降客数（passengers）」が詳細ページに無かったので追加した．

## (2) レポート用システムの検討
別ファイル [report_plan.md](report_plan.md) に記載した．

## (3) station2 へのデータ追加

| リソース名 | 処理 |
|-|-|
| `/keiyo2/create` | 登録フォーム（/public/keiyo2_add.html）へリダイレクト |
| `/public/keiyo2_add.html` | 登録フォーム（5項目） |
| `/keiyo2_add` | station2 に追加して一覧を表示 |

第8回との違い（項目が増えたことへの対応）：
- 入力項目を5つ（code, name, change, passengers, distance）にした．乗り換え線は無い駅もあるので必須にしていない．
- `id` は入力させず，**今ある一番大きい id ＋ 1** を自動で付けるようにした．人が入力すると同じ id が重複するおそれがあるため．
- `passengers` と `distance` は `Number()` で数値に変換して保存した．
- `/keiyo2/create` は `/keiyo2/:number` より**前**に書いた．後ろに書くと，`create` が `:number` に当てはまってしまい，詳細表示の処理が動いてしまうため．

### ページ遷移図
```mermaid
stateDiagram-v2
  [*] --> /keiyo2
  /keiyo2 --> /keiyo2/:number : 駅名をクリック
  /keiyo2/:number --> /keiyo2 : 駅一覧に戻る
  /keiyo2 --> /keiyo2/create : 追加
  /keiyo2/create --> /public/keiyo2_add.html : リダイレクト
  /public/keiyo2_add.html --> /keiyo2_add : 登録
  /keiyo2_add --> keiyo2.ejsによる一覧表示
```

## 気づいた問題点
- `/keiyo2/99` のように存在しない番号を開くとエラーになる．本来は番号が正しいかチェックする必要がある．
- 詳細ページの「編集」リンクは第10回の内容なので，app5.js ではまだ動かない（keiyo.js で実装済み）．
