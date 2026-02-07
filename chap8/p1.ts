//8章　Promise
//1) 裏で行われる処理を何というか。ブロッキングな処理とはどういう処理か。

//2)以下の処理はどのような順番で処理されるか
// setTimeout(() => { console.log("タイマーが呼び出されました"); }, 3000);
// console.log("タイマーを設定しました。");

//3)readFileで「test.txt」ファイルを"utf8"で読み込み、定数fileに格納せよ。
//その後ファイルの内容を出力せよ。また失敗時に「"失敗", error内容」となるように同時に登録せよ。
import { readFile } from "node:fs/promises";
//ここから↓

//4)3秒後成功したらコールバック関数に"成功"を入れて返すPromiseオブジェクトをconst pに格納せよ。
//その後thenで「結果は${msg}」で出力せよ。

//5)readFileで「test.txt」ファイルと「test2.txt」を"utf8"で読み込むPromiseオブジェクトの配列を
//すべて成功したらPromiseオブジェクトを返す値をconst pに格納せよ。
//さらに成功した値をそれぞれ出力せよ。
//ここから↓

//6)const sleepRejectに引数(duration: number)、戻り値がPromiseでsetTimeout(rejects, duration)を実行するような関数を格納せよ。
//実行したPromiseの全てを実行しstatusも表示するメソッドを使用して、readFile("test.txt", "utf8")とsleepReject(5000)を
//実行しPromise配列をconst pに格納し、結果を出力せよ。

//7)readFile("test.txt", "utf8")で成功したら、読み込んだ文字列を足し合わせたPromiseを返し、
// その結果をPromiseチェーンで出力せよ。また失敗したら「失敗」と出力せよ。


//8)以下の処理について出力される順番を答えよ。
// async function get3(): Promise<number> {
//     console.log("get3 call");//(1)
//     return 3;
// }

// console.log("get3開始");//(2)
// const p = get3();
// p.then((num) => { console.log(`numは${num}です`); });//(3)
// console.log("get3を呼びました");//(4)

//9)async function main()を定義し、成功後、"main処理終了"と出力せよ。
//main()の実装内容:
//1."fs/promises"からreadFile, writeFileをawaitでdynamic importをする
//2.try-catchで失敗したら、「失敗」と出力
//3.readFile("foo.txt", "utf8")で内容をfooContensに格納し、"bar.txt"にfooContens + fooContensを書き込む
//4.成功したら"書き込み終了"と出力

