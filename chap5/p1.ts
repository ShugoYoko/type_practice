//5章　class
//1) クラスUserを定義せよ。（プロパティ:name:string="",age:number=0）
//const userにインスタンスを格納し、ageに26を代入し、ageを出力せよ。
//ここから

//2)オプショナルなプロパティには何を付けるか。

//3)クラスUserを定義せよ。
// （静的プロパティ:adName:string="Jim",静的メソッド:getAdUser(){return new User(26);}）
//(プロパティ：age:number コンストラクタ(age)のみ)
//さらにadNameを出力し、getAdUser()を実行しconst userに格納せよ。
//ここから

//4)3種類のアクセシビリティ修飾子を答えよ。また省略した場合、どの修飾子になるか答えよ。

//5)クラスUserを定義せよ。
//(型引数をT,プロパティ:name:string,<JavaScriptのprivate>age:number,<読み取り専用>data:T)
//(コンストラクタ、publicメソッド isAdult():boolean{return age>=20})
//const user1に("Jim",26,"追加データ")のインスタンスを代入し、isAdult()の結果を出力せよ。
//ここから

//6)以下のクラスがあるとき、user2をオブジェクトとして作成せよ。
// user2も同様にinstanceofで出力した時、どちらがokと出力されるか。
class User {
    name: string = "";
    age: number = 0;
    isAdult(): boolean {
        return true;
    }
}
const user1: User = new User();
console.log(user1 instanceof User ? "ok" : "ng");
//ここから

//7)以下のCustomUserを継承したPremiumUserクラスを作成せよ。
//（追加プロパティ：rank:number,isAdultを上書きし常にfalseを返すように変更）
class CustomUser {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    isAdult(): boolean {
        return true;
    }
}
//ここから

//8)HasName型の部分型であることを宣言したクラスStudentを作成せよ。
//(追加プロパティ：#age:number;コンストラクタを追加)
//(メソッド:filterOlder(students:readonly Student[]):Student[]を追加。自己のインスタンスより年上のstudent[]を返す。)
type HasName = { name: string };
//ここから

//9)例外とはJavaScriptでは何のことか。またエラーが発生するとプログラムが中断することを何というか。
//エラーが発生する経過情報のことを何というか。

//10) const errにエラー(引数:"エラーが発生しました")を格納し、エラーを投げる処理を記載し、
//捕捉しerr情報を出力せよ。またその後何が何でも"終了"と出力せよ。
//ここから↓
