function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error("0で割ることはできません");
  }
  //throw=意図的にエラーを発生させる
  //console.errorを書かないのはエラーにすることだけ担ってるから
  //catch文でErrorクラスを引き継いだerrorを作ってるから
  //${error.message}をconsole.errorに書けばErrorクラスの
  //0で割ることはできませんという文を呼び出される

  return a / b;
}

console.log("---テスト1：10/2---");

try {
  const ans = divide(10, 2);
  console.log(`計算結果：${ans}`);
} catch (error) {
  if (error instanceof Error) {
    console.error(`計算し直してください${error.message}`);
  }
} finally {
  console.log("計算を終了しました");
}
//Errorは定義しなくても最初からtypescriptに入ってるクラス 以下のコード
//class Error {
//message: string; // エラーの内容（文字列）を入れるためのプロパティ
//constructor(message: string) {
//this.message = message;}} // new Error("...") の文字がここに入る
