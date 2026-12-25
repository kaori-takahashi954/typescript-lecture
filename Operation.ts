export const Operation = {
  Add: "Add",
  Subtract: "Subtract",
  Multiply: "Multiply",
  Divide: "Divide",
} as const;
//as const=Operationというオブジェクトを作り、その中身を固定の定数であると定義してる
//as const Operationを型定義と値両方で使えるようにする
//EvaluatorでOperation.Addのように値としても使うから
//Add:'Add'　1番目のAdd=key名　コードの中で Operation.Add と呼び出すための名前
// 2番目のAdd=文字列（キーにラベルをつけてわかりやすくしてるようなイメージ、命令の定型文ではない）

export type Operation = (typeof Operation)[keyof typeof Operation];
//上のOprerationというオブジェクトはtypeof Operation[keyof typeof Operation];
//という値のパターンだと定義
//typeof Operation[keyof typeof Operation];=Operationオブジェクトのキーを指定して値を取得
//typeof Operation=Operationというオブジェクトの型を取り出す
//keyof typeof Operation=Operationオブジェクトのキーを取得
