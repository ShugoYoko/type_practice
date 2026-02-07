//3章　object
//16) 変数tupleにタプルとして型注釈をつけて、["foo",0]を代入せよ。(string,number)
//ここから


//17) 変数nestedを分割代入せよ。fooについては別変数fooVarに代入し、デフォルト値を"test"とせよ。
const nested = { num: 123, obj: { foo: "hello" } };
//ここから


//18) 変数arr18について2をsecond、8をfourth、残りをrestに格納するように分割代入を使用せよ。
const arr18 = [1, 2, 4, 8, 16, 32];
//ここから

//19) 今日の日付をDate型で取得し、変数dに格納せよ。またdをUnix時間に変換し、変数timeNumに格納せよ。
//さらに今日の日付のUnix時間を変数nowに格納せよ。
//ここから


//20) aとcの間にbを一字以上含む正規表現リテラルをrに格納せよ。そのrを使用して、"aabbc"に含まれるかbool値で出力せよ。
//"Hello,abbc world!abbbc"についてaとcの間にbを一字以上含む箇所を全て"foobar"に書き換えて出力せよ。
//次に"Hello,abbc world!abbbc"についてaとcの間にbを一字以上含む箇所を配列にして全て出力せよ。
//ここから


//21) 変数mapにキーがstring、値がnumberなMapを生成し、"foo":123を格納せよ。
//その後キー:fooの値を出力し、キー:barが存在するか出力し、キー:fooの削除、mapの初期化を実施せよ。
//ここから


//22)　csvテキストに対して、User型のデータに変換し、userに格納せよ。
type User = {
    name: string;
    age: number;
}
const text = `
Jim,30
Tom,44
`
const users: User[] = [];

//ここから


//ここまで

for (const user of users) {
    console.log(user)
}
