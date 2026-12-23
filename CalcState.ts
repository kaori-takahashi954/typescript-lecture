//Operationと同じくオブジェクトと型をas　constを使って分けて書く
export const CalcState = {
  Ready: "Ready",
  InputtingFirst: "InputtingFirst",
  OperatorEntered: "OperatorEntered",
  InputtingSecond: "InputtingSecond",
  ResultShown: "ResultShown",
  Error: "Error",
} as const;

export type CalcState = (typeof CalcState)[keyof typeof CalcState];
