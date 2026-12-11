//桁数制限やエラーメッセージの規定を書くだけのクラス　NumberFormatterクラスで判定の仕方をかく

export class Config {
  private readonly MAX_DIGITS: number;
  private ERROR_MESSAGE: string;

  constructor(MAX_DIGITS: number = 8, ERROR_MESSAGE: string = "エラー") {
    this.MAX_DIGITS = MAX_DIGITS;
    this.ERROR_MESSAGE = ERROR_MESSAGE;
  }

  public getMaxDigits(): number {
    return this.MAX_DIGITS;
  }

  public getErrorMessage(): string {
    return this.ERROR_MESSAGE;
  }
}
