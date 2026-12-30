import { Calculator } from "./Calculator";
import { DisplayHistory } from "./DisplayHistory";
import { DomDisplay } from "./DomDisplay";
import { KeyMapper } from "./KeyMapper";

const displayElement = document.getElementById("display-value");
const historyElement = document.getElementById("display-history");

if (displayElement) {
  const display = new DomDisplay(displayElement);
  const historyDisplay = new DisplayHistory(historyElement);
  const calculator = new Calculator(display, historyDisplay);
  //DomDisplayを実装したdisplayをCalculatorに渡し、
  //入力値の処理タイミングを制御してディスプレイに表示できるようにする

  const keyMapper = new KeyMapper();

  //DOM要素取得
  const buttonGrid = document.getElementById("button-grid");

  if (buttonGrid) {
    buttonGrid.addEventListener("click", (event) => {
      const target = event.target as HTMLElement;
      if (target.tagName !== "BUTTON") {
        return;
      }
      //"click"という(event)が発生した時=>以降の処理をする
      //const target(変数名)を定義
      //event(クリックというイベントの情報が詰まったオブジェクト、用語ではなく任意の名前)
      // .target(イベントの起きた対象を表す用語)=クリックされた対象
      //as HTMLElement=HTMLElementであると定義
      //tagName=targetがHTMLのどの要素か大文字の名前で返す（”BUTTON＂など）
      // ボタンエレメントが押されたのでなければ処理を終了

      if (!target) {
        return;
      }

      const token = keyMapper.resolve(target);
      if (!token) {
        return;
      }
      if (token) {
        calculator.handle(token);
      }
    });
  }

  const submitButton = document.querySelector(".submit-btn");
  //classからDOM要素を取得するときはquerySelectorかquerySelectorAll
  //getElementByIdの時はIDだと宣言してるので＃は不要
  //クラスからDOM取得する際は「.」を書く
  if (submitButton) {
    submitButton.addEventListener("click", () => {
      calculator.handle({ kind: "equal" });
    });
  }
}
