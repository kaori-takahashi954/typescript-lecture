export class DivisionByZeroError extends Error {
  constructor() {
    super("0で割ることはできません");
    //super=Errorクラスのmassageプロパティを初期化して動かしている
    this.name = "DivisionByZeroError";
  }
  //Errorクラスにはnameやmessageプロパティがある
  //nameをDivisionByZeroErrorに、messageを"0で割ることはできません"にセット
  //0で割れないことを示す専用クラスだからコンストラクタの引数は指定しない
}
