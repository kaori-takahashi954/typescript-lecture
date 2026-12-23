//クリックされた値が数値や演算子、小数点、イコールのどの機能なのか変換するクラス
//ユーザーが画面のどこかをクリックすると、イベントから「実際にクリックされた要素（target）」が飛んできます。
//resolve は、その target が keyMap の中に登録されているかを調べます。
//「お、これは『7』のボタンだな」と分かれば対応する KeyToken.Digit7 などを返し、電卓のボタンに関係ない場所がクリックされていれば null を返します。

import type { KeyToken } from "./KeyToken";
import { Operation } from "./Operation";

export class KeyMapper {
  private keyMap: Map<string, KeyToken>;
  private operatorSymbols = new Map<Operation, string>();
  constructor() {
    this.keyMap = new Map();
    //()空の箱　　以下をセット
    this.keyMap.set("0", { kind: "digit", value: 0 });
    this.keyMap.set("1", { kind: "digit", value: 1 });
    this.keyMap.set("2", { kind: "digit", value: 2 });
    this.keyMap.set("3", { kind: "digit", value: 3 });
    this.keyMap.set("4", { kind: "digit", value: 4 });
    this.keyMap.set("5", { kind: "digit", value: 5 });
    this.keyMap.set("6", { kind: "digit", value: 6 });
    this.keyMap.set("7", { kind: "digit", value: 7 });
    this.keyMap.set("8", { kind: "digit", value: 8 });
    this.keyMap.set("9", { kind: "digit", value: 9 });

    this.keyMap.set(".", { kind: "decimal" });
    this.keyMap.set("+", { kind: "op", value: Operation.Add });
    this.keyMap.set("-", { kind: "op", value: Operation.Subtract });
    this.keyMap.set("*", { kind: "op", value: Operation.Multiply });
    this.keyMap.set("/", { kind: "op", value: Operation.Divide });
    //Operation.Addと書く　AddだけだとimportしてるのはOperationのオブジェクトなのでどこのAddかわからない
    //KeyTokenのオブジェクトをセットする
    //Mapでstring,KeyTokenをセットする宣言をしてるので("1",{kind:"digit",value:1})のように合わせて書く
    //keyMapは関数内で値の保存の箱として持っておくものなので引数ではない＝constructor()の引数に書かなくてok

    this.keyMap.set("=", { kind: "equal" });

    this.keyMap.set("C", { kind: "clear" });

    this.operatorSymbols = new Map();
    this.operatorSymbols.set(Operation.Add, "+");
    this.operatorSymbols.set(Operation.Subtract, "-");
    this.operatorSymbols.set(Operation.Multiply, "×");
    this.operatorSymbols.set(Operation.Divide, "÷");
    //setter　値をセットする　getterとセットで大抵書く
    //Operationオブジェクトの値と、ディスプレイ表示用の演算子表記をセットにしておく
    //第一引数（Operation.Addなど）はキー
    //第二引数（+など）は取り出す値
  }

  public getOperatorSymbol(op: Operation): string {
    return this.operatorSymbols.get(op) ?? "";
  }
  //getter セットした値を取り出すメソッド　setterとセットで大抵書く
  //引数op=Operationだが、setしたOperationキーの値+や-が取得できる
  //（）の中の左側Operation.Addなどがキー、右側＋などが取得できる値
  //??=左側がnullかundefinedの時だけ右側を使う

  public resolve(target: EventTarget): KeyToken | null {
    if (!(target instanceof HTMLElement)) {
      return null;
    }
    //target=押されたターゲットが
    // (target instanceof HTMLElement)=HTML要素かどうか判定し
    //!=そうでなかったら(ボタン以外の部分が押されたら)
    //nullを返す

    const rawValue = target.dataset.value ?? target.textContent ?? "";
    //HTMLのボタン要素のdata-valueの要素*や/を見に行く=>見つからなければテキスト表示×や÷を見に行く
    //=>それも見つからなければ空文字を返す
    //??  左側の条件を見て見つからなければ右側の条件を見ていく
    //下のif文でkeyMapを参照して文字列を返す処理を書いてるので
    //keyMapのsetに*と/しかないとディスプレイに表示できないからHTMLのdata-valueをみてkeyMapから探せるようにしてる
    //HTMLではdata-valueと書いてるのにtypescriptではdataset.valueとなってるのは
    //typescriptではハイフンは使えず、dataset.valueとなるから
    //HTMLのdataはデータを取得する用語、valueはラベル名（任意）
    //typescriptのdatasetは用語、valueはHTMLのラベル名をそのまま書く
    const text = rawValue.trim();

    if (this.keyMap.has(text)) {
      return this.keyMap.get(text)!;
    }
    //! nullやundefinedではないと宣言
    //get=コンストラクタでsetした値を取得

    return null;
    //keyTokenに登録されてない値はnullを返す
  }
}

// const text = target.textContent?.trim() ?? "";
//if (this.keyMap.has(text)) {return this.keyMap.get(text)!;}
//こんなに何度もnull,undefined判定しなくてもいいらしい
//if文でnull,undefinedの場合の処理を先に書いて通過後の処理を書いていく

//引数については　引数書く書かないは自分の判断になる
//最初にコンストラクタで決まった値を代入するか、
//後付けでメソッドなどで付け加えるか仕様を考えてコンストラクタの引数を書くか決める
//コンストラクタはインスタンス作る役割
//どのタイミングで初期値を与えるか考える
//動かしながら作れるように作成するのがいい
