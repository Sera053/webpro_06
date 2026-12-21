"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
// 第10回：POST で送られたフォームの値を req.body で受け取れるようにする
app.use(express.urlencoded({ extended: true }));

// ===== 第8回：データの一覧表示と追加 =====
// 本来はDBに置くデータを，授業では変数（配列）に置く
let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

// 一覧表示（db1.ejs は単純に並べる，db2.ejs は表で表示する）
app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db2', { data: station });
});

// データの追加
app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  // やってみよう(1)：追加後に返すページは2通り試した（wpro08.md 参照）
  // 例1：データ登録のページに戻す場合
  // res.redirect('/public/keiyo_add.html');
  // 例2：データ一覧ページを表示する場合（こちらを採用）
  res.render('db2', { data: station });
});

// ===== 第8回 やってみよう(2)(3)：自分の好きなデータ（ゲーム）=====
let game = [
  { id:1, title:"マインクラフト", genre:"サンドボックス", year:2011 },
  { id:2, title:"スプラトゥーン3", genre:"シューティング", year:2022 },
  { id:3, title:"ポケットモンスター スカーレット", genre:"RPG", year:2022 },
  { id:4, title:"マリオカート8 デラックス", genre:"レース", year:2017 },
  { id:5, title:"テトリス99", genre:"パズル", year:2019 },
];

// (2) 一覧表示
app.get("/game", (req, res) => {
  res.render('game', { data: game });
});

// (3) データの追加
app.get("/game_add", (req, res) => {
  // フォームから届く値はすべて文字列なので，数値の項目は Number() で数値に変換する
  let id = Number( req.query.id );
  let title = req.query.title;
  let genre = req.query.genre;
  let year = Number( req.query.year );
  let newdata = { id: id, title: title, genre: genre, year: year };
  game.push( newdata );
  // 追加したゲームがすぐ確認できるよう，一覧ページを表示する
  res.render('game', { data: game });
});

// ===== 第9回：一覧表示と詳細表示 =====
let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

// 一覧表示
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// ===== 第10回：REST による CRUD =====
// 番号（配列の何番目か）が正しいか確かめる関数
// 正しければ true，存在しない番号なら false を返す
function isValidNumber( number ) {
  const n = Number( number );
  return Number.isInteger( n ) && n >= 0 && n < station2.length;
}

// Create（新規登録フォームへ）
// ※ /keiyo2/:number より前に書かないと，"create" が番号として扱われてしまう
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Read（詳細表示．/keiyo2/0 なら配列の0番目＝東京駅）
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  if( !isValidNumber( number ) ) {
    return res.status(404).send('その駅は見つかりません．<a href="/keiyo2">駅一覧に戻る</a>');
  }
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete（削除して一覧へ戻る）
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  if( isValidNumber( number ) ) {
    station2.splice( number, 1 );   // number 番目から1個取り除く
  }
  res.redirect('/keiyo2');
});

// Create（登録処理．フォームから POST で送られてくる）
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // スライドの station2.length + 1 だと，削除した後に id が重複するので，一番大きい id ＋ 1 にする
  let maxId = 0;
  for( let row of station2 ) {
    if( row.id > maxId ) maxId = row.id;
  }
  station2.push({
    id: maxId + 1,
    code: req.body.code,
    name: req.body.name,
    change: req.body.change,
    passengers: Number( req.body.passengers ),
    distance: Number( req.body.distance ),
  });
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit（編集フォームを表示）
app.get("/keiyo2/edit/:number", (req, res) => {
  const number = req.params.number;
  if( !isValidNumber( number ) ) {
    return res.status(404).send('その駅は見つかりません．<a href="/keiyo2">駅一覧に戻る</a>');
  }
  res.render('keiyo2_edit', {id: number, data: station2[ number ]} );
});

// Update（更新処理して一覧へ戻る）
app.post("/keiyo2/update/:number", (req, res) => {
  const number = req.params.number;
  if( isValidNumber( number ) ) {
    station2[number].code = req.body.code;
    station2[number].name = req.body.name;
    station2[number].change = req.body.change;
    station2[number].passengers = Number( req.body.passengers );
    station2[number].distance = Number( req.body.distance );
    console.log( station2 );
  }
  res.redirect('/keiyo2');
});

// やってみよう(3)：station2 へのデータ追加（第8回の応用．項目が増えている）
app.get("/keiyo2_add", (req, res) => {
  // id は自動で決める（今ある一番大きい id ＋ 1）
  let maxId = 0;
  for( let row of station2 ) {
    if( row.id > maxId ) maxId = row.id;
  }
  const newdata = {
    id: maxId + 1,
    code: req.query.code,
    name: req.query.name,
    change: req.query.change,
    passengers: Number( req.query.passengers ),   // 数値の項目は Number() で変換
    distance: Number( req.query.distance ),
  };
  station2.push( newdata );
  res.render('keiyo2', {data: station2} );
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

// 第7回 やってみよう(1)：ラジオボタン版のじゃんけん
// （/janken と janken.html，janken.ejs は変更しない）
app.get("/janken2", (req, res) => {
  const hand = req.query.hand;                 // ラジオボタンで選ばれた value（グー/チョキ/パー）
  let win = Number( req.query.win );           // hidden の値は文字列なので数値に変換
  let total = Number( req.query.total );

  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';

  // 勝敗の判定
  let judgement = '';
  if( hand == cpu ) {
    judgement = 'あいこ';
  }
  else if( (hand=='グー' && cpu=='チョキ') ||
           (hand=='チョキ' && cpu=='パー') ||
           (hand=='パー' && cpu=='グー') ) {
    judgement = '勝ち';
    win += 1;
  }
  else {
    judgement = '負け';
  }
  total += 1;

  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken2', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
