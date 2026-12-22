"use strict";
// 最終レポート：データ管理Webアプリ（ゲームコレクション・漫画コレクション・課題管理）
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));   // POSTのreq.bodyを使うため

// ---------------------------------------------------------------
// 共通で使う関数
// ---------------------------------------------------------------

// number が配列 array の中に存在する番号（0以上の整数で，配列の長さ未満）かどうかを調べる
function isValidNumber( array, number ) {
  const n = Number( number );
  return Number.isInteger( n ) && n >= 0 && n < array.length;
}

// 配列 array の中で一番大きい id に 1 を足した値を返す（新しいデータの id にする）
function nextId( array ) {
  let maxId = 0;
  for( let row of array ) {
    if( row.id > maxId ) maxId = row.id;
  }
  return maxId + 1;
}

// 評価を 1〜5 の整数にそろえる（範囲外の値が送られてきたときは 1 にする）
function toRating( value ) {
  const n = Math.floor( Number( value ) );
  if( n >= 1 && n <= 5 ) return n;
  return 1;
}

// データが見つからないときに返すページ
function notFound( res, listUrl ) {
  res.status(404).render('notfound', { listUrl: listUrl });
}

// トップページ（3つのシステムへのメニュー）
app.get("/", (req, res) => {
  res.render('index');
});

// ---------------------------------------------------------------
// システム1：ゲームコレクション（/game）
// ---------------------------------------------------------------
let game = [
  { id:1, title:"マインクラフト", genre:"サンドボックス", platform:"PC", year:2011, rating:5 },
  { id:2, title:"スプラトゥーン3", genre:"シューティング", platform:"Switch", year:2022, rating:4 },
  { id:3, title:"ポケットモンスター スカーレット", genre:"RPG", platform:"Switch", year:2022, rating:4 },
  { id:4, title:"マリオカート8 デラックス", genre:"レース", platform:"Switch", year:2017, rating:5 },
  { id:5, title:"テトリス99", genre:"パズル", platform:"Switch", year:2019, rating:3 },
];

// 一覧表示
app.get("/game", (req, res) => {
  res.render('game/list', { data: game });
});

// 新規登録画面へ（/game/:number より前に書く）
app.get("/game/create", (req, res) => {
  res.redirect('/public/game/new.html');
});

// 詳細表示
app.get("/game/:number", (req, res) => {
  const number = req.params.number;
  if( !isValidNumber( game, number ) ) return notFound( res, '/game' );
  res.render('game/detail', { id: number, data: game[ number ] });
});

// 新規登録処理
app.post("/game", (req, res) => {
  game.push({
    id: nextId( game ),
    title: req.body.title,
    genre: req.body.genre,
    platform: req.body.platform,
    year: Number( req.body.year ),
    rating: toRating( req.body.rating ),
  });
  res.render('game/list', { data: game });
});

// 編集画面
app.get("/game/edit/:number", (req, res) => {
  const number = req.params.number;
  if( !isValidNumber( game, number ) ) return notFound( res, '/game' );
  res.render('game/edit', { id: number, data: game[ number ] });
});

// 更新処理
app.post("/game/update/:number", (req, res) => {
  const number = req.params.number;
  if( isValidNumber( game, number ) ) {
    game[number].title = req.body.title;
    game[number].genre = req.body.genre;
    game[number].platform = req.body.platform;
    game[number].year = Number( req.body.year );
    game[number].rating = toRating( req.body.rating );
  }
  res.redirect('/game');
});

// 削除処理
app.get("/game/delete/:number", (req, res) => {
  const number = req.params.number;
  if( isValidNumber( game, number ) ) {
    game.splice( number, 1 );
  }
  res.redirect('/game');
});

// ---------------------------------------------------------------
// システム2：漫画コレクション（/manga）
// ---------------------------------------------------------------
let manga = [
  { id:1, title:"ONE PIECE", author:"尾田栄一郎", volumes:105, status:"読書中", memo:"仲間との冒険が熱い" },
  { id:2, title:"鬼滅の刃", author:"吾峠呼世晴", volumes:23, status:"読了", memo:"全巻そろえて一気に読んだ" },
  { id:3, title:"SPY×FAMILY", author:"遠藤達哉", volumes:10, status:"読書中", memo:"" },
  { id:4, title:"ハイキュー!!", author:"古舘春一", volumes:0, status:"未読", memo:"これから読みたい" },
];

// 一覧表示
app.get("/manga", (req, res) => {
  res.render('manga/list', { data: manga });
});

// 新規登録画面へ
app.get("/manga/create", (req, res) => {
  res.redirect('/public/manga/new.html');
});

// 詳細表示
app.get("/manga/:number", (req, res) => {
  const number = req.params.number;
  if( !isValidNumber( manga, number ) ) return notFound( res, '/manga' );
  res.render('manga/detail', { id: number, data: manga[ number ] });
});

// 新規登録処理
app.post("/manga", (req, res) => {
  manga.push({
    id: nextId( manga ),
    title: req.body.title,
    author: req.body.author,
    volumes: Number( req.body.volumes ),
    status: req.body.status,
    memo: req.body.memo,
  });
  res.render('manga/list', { data: manga });
});

// 編集画面
app.get("/manga/edit/:number", (req, res) => {
  const number = req.params.number;
  if( !isValidNumber( manga, number ) ) return notFound( res, '/manga' );
  res.render('manga/edit', { id: number, data: manga[ number ] });
});

// 更新処理
app.post("/manga/update/:number", (req, res) => {
  const number = req.params.number;
  if( isValidNumber( manga, number ) ) {
    manga[number].title = req.body.title;
    manga[number].author = req.body.author;
    manga[number].volumes = Number( req.body.volumes );
    manga[number].status = req.body.status;
    manga[number].memo = req.body.memo;
  }
  res.redirect('/manga');
});

// 削除処理
app.get("/manga/delete/:number", (req, res) => {
  const number = req.params.number;
  if( isValidNumber( manga, number ) ) {
    manga.splice( number, 1 );
  }
  res.redirect('/manga');
});

// ---------------------------------------------------------------
// システム3：課題管理（/task）
// ---------------------------------------------------------------
let task = [
  { id:1, subject:"Webプログラミング", title:"最終レポート", deadline:"2026-12-26", done:"未提出" },
  { id:2, subject:"アジャイルワーク", title:"最終課題レポート", deadline:"2026-12-22", done:"提出済み" },
  { id:3, subject:"英語理解", title:"単語テスト 第10回", deadline:"2026-12-21", done:"提出済み" },
];

// 一覧表示
app.get("/task", (req, res) => {
  res.render('task/list', { data: task });
});

// 新規登録画面へ
app.get("/task/create", (req, res) => {
  res.redirect('/public/task/new.html');
});

// 詳細表示
app.get("/task/:number", (req, res) => {
  const number = req.params.number;
  if( !isValidNumber( task, number ) ) return notFound( res, '/task' );
  res.render('task/detail', { id: number, data: task[ number ] });
});

// 新規登録処理
app.post("/task", (req, res) => {
  task.push({
    id: nextId( task ),
    subject: req.body.subject,
    title: req.body.title,
    deadline: req.body.deadline,
    done: req.body.done,
  });
  res.render('task/list', { data: task });
});

// 編集画面
app.get("/task/edit/:number", (req, res) => {
  const number = req.params.number;
  if( !isValidNumber( task, number ) ) return notFound( res, '/task' );
  res.render('task/edit', { id: number, data: task[ number ] });
});

// 更新処理
app.post("/task/update/:number", (req, res) => {
  const number = req.params.number;
  if( isValidNumber( task, number ) ) {
    task[number].subject = req.body.subject;
    task[number].title = req.body.title;
    task[number].deadline = req.body.deadline;
    task[number].done = req.body.done;
  }
  res.redirect('/task');
});

// 削除処理
app.get("/task/delete/:number", (req, res) => {
  const number = req.params.number;
  if( isValidNumber( task, number ) ) {
    task.splice( number, 1 );
  }
  res.redirect('/task');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
