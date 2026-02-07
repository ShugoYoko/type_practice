//2章sytax
//16) 論理演算子を3つ答えよ。またnumがNaNではないときに、「Not NaN」と出力せよ(ifを使用)。
let num: number = NaN;
//ここから

//17) 真偽値以外でも論理演算子を使用できるが、以下何が出力されるか答えよ。
//またjudgeがnullまたはundefinedのとき、const ansに"defalt"を格納せよ。
//これらのように左側が値を返したときに、右側は処理さえ行われないことを何というか。
let judge = "Bob";
console.log(judge && "bar"); //1
console.log(0 && "bar"); //2
const displayName = judge || "名無し";
console.log(displayName); //3
//ここから

//18) 条件演算子でnum2が0以上100以下のとき、「0から100」、違うときは「0から100でない」と出力せよ。
let num2 = 105;
//ここから

//19) 代入演算子でnum3を3乗せよ。
let num3 = 8;
//ここから

//20) while文で1から10以下までカウントを増やし、偶数のときは表示せず、8で終了し、それ以外はそのまま数を表示せよ。(if文使用)
//またfor文で0から10以下までカウントを増やし、1の時は「one」、2の時は「two」、それ以外はそのまま数を表示せよ。(switch文を使用)
//ここから

//21) 無限ループをfor文とwhile文で書け。