//3章　object
//1) 変数objにプロパティ(foo,"bar")と値(123,"Hello")を持つオブジェクトを格納せよ。
//その後、objの"bar"プロパティを出力<ブラケット記法>し、fooプロパティの値を456に変更せよ。
//またプロパティ名には何が使えるか。
//ここから

//2) 変数userにプロパティ(userName,age)と値(userNameの値,20)を格納せよ。
const input = "";
const userName = input ? input : "名無し";
//ここから<省略記法で>

//3) 変数obj2に計算されたプロパティ名[動的に変化]として、propNameの計算結果が入るようにオブジェクトを作れ。
// 値は456とせよ。
const propName = "foo" + "bar";
//ここから

//4) 変数numAgeが10以上ならmsgオブジェクトのgoodプロパティを、異なればbadプロパティを出力せよ。
const msg = { good: "10以上", bad: "それ以外" };
const numAge = 5;
//ここから

//5) 変数obj2にプロパティ(foo)と値(123)を持ち、それ以外はobj1のプロパティをコピーしたオブジェクトを代入せよ。
const obj1 = { bar: 456, baz: 789 };
//ここから

//6) 変数copyFoo、copyNest にそれぞれfooとnestをコピーせよ。（同じ構文で）
const foo = { num6: 123, };
const nest = { numnest: { nest: 789 } };
//ここから

//7) 型Fooをtype文で宣言し（プロパティ名:foo<number>,text<string>）、
// 変数obj7に型注釈をしたうえでfoo:789,text:"hello"としてオブジェクトを代入せよ。
//ここから
type Foo = { foo: number; text: string };
const obj7: Foo = { foo: 789, text: "hello" };

//8) 型MyObjをtype文で宣言せよ(プロパティ名:foo<number>,biz<boolean,読み取り専用>,baz<string,オプショナル>)
//ここから


//9) obj9の型推論から得られる型を新たな型として、Tに代入せよ。
const obj9 = { test1: "a", number: 456 };
//ここから


//10) 型Humanは型Animalの何と言えるか。
type Animal = { age: number; name: string };
type Human = { age: number; name: string; flag: boolean; };

//11) 型引数を持つ型（ジェネリック型）Familyを定義せよ。型引数名はParent,Childとし、型制約としてHasNameを設定せよ。
//プロパティとしてはmother(型:Parent)、child(型:Child)を設定せよ。またオプショナルな型引数として、ChildにAnimalを設定せよ。
//その後型TにParentにAnimal、ChildにHumanを設定した型を代入せよ。
type HasName = { name: string; };
//ここから

//12) 配列arr2に[1,2,3,arr1のコピー]として代入せよ。
// arr2の0番目のインデックスを出力し、arr2の1番目のインデックスに5を代入せよ。
const arr1 = [4, 5, 6];
//ここから

//13) 型注釈2通りで、boolArr=[true, false]、objArr=[ { name: "Bob", age: 15 },{ name: "Tom", age: 30 },]を設定せよ。
//また読み取り専用として numArr= [1, 2, 3]を設定せよ。 
//ここから
const boolArr: boolean[] = [true, false];
const objArr: Array<{ name: string; age: number }> = [{ name: "Bob", age: 15 }, { name: "Tom", age: 30 },];
const numArr: readonly number[] = [1, 2, 3];

//14) 変数arr14に1000を追加し、3が存在するか出力せよ。
//また3の存在するindexを出力し、要素数を出力せよ。
const arr14 = [1, 2, 3];
//ここから


//15) 変数arr15の数をfor文を使用して全て出力せよ。
const arr15 = [1, 10, 100];
//ここから
