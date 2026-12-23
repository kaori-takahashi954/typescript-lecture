import { Operation } from "./Operation";

export type KeyToken =
  | { kind: "digit"; value: number }
  | { kind: "decimal" }
  | { kind: "op"; value: Operation }
  | { kind: "equal" }
  | { kind: "clear" };
//ユニオン型　type〇〇={}|{}|...でオブジェクトをつなげる　valueがないオブジェクトもあってもいい
//kind,valueは用語ではなく任意
//kindに" "がついてるのはタグづけの為（digitという文字列を受け取る意ではない)

//OperationやCalcStateはas constでKeyTokenはオブジェクトなのは
//同じ形の決まった選択肢を並べる場合=>as const
//パターンごとに持つ値や値の有無が違う場合=>オブジェクトのユニオン型
