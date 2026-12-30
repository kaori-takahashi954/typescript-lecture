import { Calculator } from "./Calculator";
import { DisplayHistory } from "./DisplayHistory";
import { DomDisplay } from "./DomDisplay";
import { Operation } from "./Operation";
import type { KeyToken } from "./KeyToken";

const displayElement = document.getElementById("display-value");
const historyElement = document.getElementById("display-history");

if (!displayElement || !historyElement) {
  throw new Error("ディスプレイ要素が見つかりません");
}

const screen = new DomDisplay(displayElement);
const history = new DisplayHistory(historyElement);
const calculator = new Calculator(screen, history);

// 例: 数字ボタン（data-digit="0"〜"9" を付けている想定）
document.querySelectorAll<HTMLElement>("[data-digit]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = Number(btn.dataset.digit);
    const token: KeyToken = { kind: "digit", value };
    calculator.handle(token);
  });
});

// 例: 小数点・クリア・イコール
document.getElementById("btn-decimal")?.addEventListener("click", () => {
  calculator.handle({ kind: "decimal" });
});

document.getElementById("btn-clear")?.addEventListener("click", () => {
  calculator.handle({ kind: "clear" });
});

document.getElementById("btn-equal")?.addEventListener("click", () => {
  calculator.handle({ kind: "equal" });
});

// 例: 演算子ボタン（data-op="add" などの想定）
const opMap: Record<string, Operation> = {
  add: Operation.Add,
  subtract: Operation.Subtract,
  multiply: Operation.Multiply,
  divide: Operation.Divide,
};

document.querySelectorAll<HTMLElement>("[data-op]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const op = btn.dataset.op ? opMap[btn.dataset.op] : undefined;
    if (op !== undefined) {
      calculator.handle({ kind: "op", value: op });
    }
  });
});
