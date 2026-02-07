//6章　Advanced type
//1) 以下の2つの型からユニオン型(Test)、インターセクション型(Test2)を定義せよ。
type Animal = { specific: string };
type Human = { name: string };
//ここから

//2)オプショナルチューニングでconst timeにgetTimeの実行結果を格納せよ。
type GetTime = () => Date;
function useTime(getTime: GetTime | undefined) {
    //ここから
}

//3)リテラル型("Jim","Tom"のユニオン型)でlet personに型注釈を入れ、"Jim"を格納せよ。
//ここから

//4)switch文を使用して、pet.tagで"cat"の場合、"名無し"、
// "dog"の場合、nameプロパティを返すように関数＜function getName(pet:Pet):string＞を実装せよ。
type Cat = { tag: "cat"; spec: string };
type Dog = { tag: "dog"; name: string };
type Pet = Cat | Dog;
//ここから

//5) age:Human["age"]のような型を何というか。type HumanKey=keyof Humanはどういう型になるか。

//6)式 as const; ではどういう型になるか

//7)型チェックを行わない型と不明な型でプロパティアクセスは絞り込みをしないとできない型を答えよ。

//8)T{apple:number;orange:number}の全てのプロパティをreadonlyに変える組み込み型を答えよ。
