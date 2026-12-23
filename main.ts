import { DomDisplay } from "./DomDisplay";
import { DisplayHistory } from "./DisplayHistory";
import { Calculator } from "./Calculator";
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
//()がからなのは受け取る値がないから
//どのボタンが押されたかの判定が必要ない(HTMLで=ボタンだけ別枠で書いてるから)

//次回
//丸め誤差切り捨て
//後続計算がちゃんとできるように
//もう一度よく読んで落とし込む
//githubの使い方復習

//注意点
//URL提出した後指摘箇所修正時はgit-hubでイシューに変更点書く　クリエイトブランチで枝分かれさせ、どう変更したか見れるように

//先生に聞くこと
//丸め誤差は指数表記か、切り捨てか

//3.1 Calculator（アプリケーション制御）
//状態遷移と評価タイミングを司る中核。UI からの KeyToken を受け取り、
// InputBuffer / left / operator を更新し、Evaluator で必要時に計算、
// NumberFormatter で表示文字列を生成して IDisplay に描画を依頼。
//とあるがIDisplayはインターフェースでDomDisplayに引き継いで使ったので
// Domdisplayに描画を依頼する形になってもいい？

//解決済み
//0除算のエラーメッセージは決まってる？中間課題の仕様書にはエラーとなってるので
//通常エラーと同じでエラーと表示すればいい？=>どちらも「エラー」でいい
//初期状態ディスプレイ0かどうか=>0表示
