//Configで定義した桁数制限やエラー規定に基づいて判定するクラス

import { Config } from "./Config";

export class NumberFormatter {
  private readonly config: Config;

  constructor(config: Config) {
    this.config = config;
  }

  public truncateDecimals(n: number, decimals = 10): number {
    if (!Number.isFinite(n) || n === 0) {
      return n;
    }
    const factor = 10 ** decimals;
    // 1e-12 ぶんだけ余裕を足して、0.2999999999999999 側の誤差で落ちるのを防ぐ
    const adjusted = n + Math.sign(n) * 1e-12;
    return Math.trunc(adjusted * factor) / factor;
  }

  public formatForDisplay(n: number): string {
    let num = n.toString();
    if (num.includes(".")) {
      num = num.replace(/0+$/, "");

      if (/\.$/.test(num)) {
        num = num.replace(/\.$/, "");
      }
    }
    return num;
  }
  //　　/0+$/
  // / /=正規表現のはじめと終わり
  //　$=文字列の末尾　0が+(1個以上の文字列を末尾＄から左へ探す)
  //formatForDisplay=あらかじめ「小数点が含まれているか」を確認する
  //小数点が含まれていれば、まず末尾の 0 を消す（/0+$/）
  //その結果、もし末尾に小数点だけが残ってしまったらそれも消す（/\.$/）

  public fits(n: number): boolean {
    let num = n.toString().replace(/[-.]/g, "");
    return num.length <= this.config.getMaxDigits();
  }
  //this.config.getMaxDigits();にlengthがついてないのはConfigクラスで8を代入してるから
  //数値にlengthはつけられない

  public eightDigits(n: number): string {
    if (this.fits(n)) {
      return n.toString();
    } else {
      return n.toExponential(2);
    }
  }
  //string toExponential()の戻り値はstringになる
  //(this.fits(n))=trueという意味
  //toExponential()の()の中の数値は小数点以下の桁数
  //小数点やe,+も含めて8桁にする
  //2になってるのは正数部分で1桁、小数点で1桁、小数点以下の数字2文字で2桁、
  //e+10で4桁、だから全部で8桁
}
