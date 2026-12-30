import { Operation } from "./Operation";
import { DivisionByZeroError } from "./DivisionByZeroError";

export class Evaluator {
  //状態を記憶して保存する必要がなく、計算して返すだけのメソッドなのでプロパティやコンストラクタは書かない
  //CalculatorのようにCakcStateなどの状態を保存する時はプロパティやコンストラクタを書く

  public compute(a: number, op: Operation, b: number): number {
    switch (op) {
      case Operation.Add:
        return a + b;
        break;

      case Operation.Subtract:
        return a - b;
        break;

      case Operation.Multiply:
        return a * b;
        break;

      case Operation.Divide:
        if (b === 0) {
          throw new DivisionByZeroError();
        }
        return a / b;
        break;
    }
  }
}
