export interface IDisplay {
  render(text: string): void;
  renderError(message: string): void;
}
//「ディスプレイが持つべき『操作（メソッド）』の仕様」を定義
//render という、文字列を受け取って何も返さない関数を持っていること
//renderError という、エラーメッセージの文字列を受け取って何も返さない関数を持っていること
