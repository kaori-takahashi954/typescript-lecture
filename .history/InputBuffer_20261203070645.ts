import { Config } from "./Config";
import { Operation } from "./main";

export class InputBuffer {
  private readonly maxDigits: number;

  private value: string; //入力値を文字列化
  //小数点なども受け取るため文字列を受け取れる箱を用意する

  constructor(config: Config = new Config(), value: string = "") {
    //初期値を代入
    //configはプロパティで宣言してないが、コンストラクタでいきなり入れてもOK
    //プロパティはクラスのメソッドで使うために宣言しておくもの
    //コンストラクタはクラスのインスタンスを作る際一時的に使う引数
    this.maxDigits = config.getMaxDigits(); // Configから最大桁数を取得して代入！
    this.value = value;
  }

  public pushDecimal(): void {
    if (!this.value) {
      this.value = "0.";
      //小数点だけ押された場合は0.に変換
      //小数点を押すというコードがないが、pushDecimalが小数点が押された時に呼ぶコードなので必要ない
    }

    if (this.value.includes(".")) {
      return; //小数点を含むならreturnで処理を終わらせる
      //戻り値がvoidでも処理を終わらせるという意味ではrerurnを使用可能
    } else {
      this.value = `${this.value}.`; //もしそれ以外なら小数点を追加
    }
  }

  public toNumber(): number {
    if (!this.value) {
      return 0;
    } else {
      return Number(this.value);
    }
  }
  //保持している文字列を数値（number型）に変換して返す
  //pushDicimalなどで整えた入力値をmain.tsで数値化するときに使う

  public digitCount(): number {
    if (!this.value) {
      return 0;
    } else {
      return this.value.replace(/[\.-]/g, "").length;
    }
  }
  //現在の桁数を数える

  public pushDigit(d: number): void {
    const digitStr = d.toString();
    if (this.value.length >= this.maxDigits) {
      return;
    }
    if (this.value === "0") {
      this.value = digitStr;
    }
    //0を押した後に0以外の数値を押すと上書き
    else {
      this.value += digitStr;
    }
  }
  //8桁未満なら数字を追加する

  public isEmpty(): boolean {
    return this.value.length === 0;
  }
  //今入力されている文字が0文字かどうかのチェック

  public clear(): void {
    this.value = "";
  }

  public append(value: string): void {
    this.value += value;
  }
  //mainのCaluculatorクラスで入力値を取得するhandleメソッドを
  //書く為、入力値を追加するメソッド
  //(value:string)のvalueはappendメソッドの引数
  //this.valueのvalueはInputBufferで最初に定義したプロパティ

  public getText(): string {
    return this.value;
  }
  //入力値を整えて文字列化したもの(this.value)を取得するメソッド
  //mainのCalculatorのhandleメソッドで使う

  public negative(value: Operation): boolean {
    return value === Operation.Subtract;
  }
}
