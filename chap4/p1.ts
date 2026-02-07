//4章　function
//1) 関数range(引数:min,max:number、返り値:number[])を定義し、引数min=5,max=10で実行し、出力せよ。
// 関数の処理はminからmaxまでの数を1づつ増やした数が入った配列を返す。
//ここから


//2) 関数helloNum(引数:count:number、返り値なし)を定義し、引数count=3で実行せよ。
//関数の勝利はcountが10以上なら即時終了し、10未満ならcountの回数だけ"hello"を繰り返し出力する。
//ここから


//3) 関数の処理(引数:human:Human、返り値:number)として、weight/height**2 返り値とした関数式を作成せよ。
//変数calcBMI1は関数式、calcBMI2はアロー関数式、calcBMI3は分割代入を利用したアロー関数式、calcBMI4はアロー関数式の省略形とせよ。
//calcBMI4の引数をpersonとして出力せよ。
type Human = { height: number; weight: number };
const person: Human = { height: 1.84, weight: 72 };
//ここから


//4) メソッド記法で、double2と同じ関数、doubleを定義せよ。(使用方法はdouble2と同じ)
//またdouble(3)の結果を出力せよ。
const obj = {
    double2: (num: number) => num * 2,
    //ここから


};
//ここから


//5) 変数sumに関数式(可変長引数:args,返り値:number)を代入せよ。(処理は引数の値を全て足す)
//またsum(1,2,3,4)の値や、const nums = [4, 5, 6]をsumに代入した値を出力せよ。
//ここから


//6) 変数lowerStrに関数式(引数-str: string, flag<オプショナル>: boolean),返り値:string)を代入せよ。
//処理はflagがtrueのとき、strを小文字にし、falseのとき、strを大文字にする。
//またlowerStr2にflagのデフォルト値をtrueにしたものを代入せよ。
//ここから


//7) コールバック関数と高階関階について説明せよ。


//8) 変数namesにusersのnameのプロパティだけ格納した配列を格納せよ(mapを使用)
type User = { name: string, age: number };
const users: User[] = [{ name: "Jim", age: 40 }, { name: "Tom", age: 15 }];
//ここから


//9) 関数の型としてT(引数:repeatNum<number>,返り値:string)を定義せよ。
//型注釈としてTを使用して変数xRepeatに引数:numの回数だけ"x"をくっつけた文字列(repeat)を返す関数を代入せよ。
//ここから


//10) ジェネリック関数(型引数を持つ関数)repeatを生成し、型引数をstring、引数("a",5)として出力せよ。
//関数の処理は引数:element<T>,len<number>としてlenの回数だけ繰り返した配列T[]を返す。
//あと変数repeat2にアロー関数として同様の処理を格納せよ。
//ここから


//11) 変数のスコープを3つ答えよ。


//12) 変数mapにコールバック関数を格納せよ。
//関数の処理は引数array<Tの配列>、callback<関数:引数Tを別の型Uにする>、返り値:U[]とし、Tの要素にcallback処理をした値を変えす。
//ここから
//使用方法
/*
const data = [1, -3, -2, 8];
const result = map(data, (x) => x >= 0);
console.log(result);*/


