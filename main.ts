import { DomDisplay } from "./DomDisplay";
import { DisplayHistory } from "./DisplayHistory";
import { NumberFormatter } from "./NumberFormatter";
import { InputBuffer } from "./InputBuffer";
import { Config } from "./Config";
import { KeyMapper } from "./KeyMapper";
import { Evaluator } from "./Evaluator";
import { DivisionByZeroError } from "./DivisionByZeroError";

const displayElement = document.getElementById("display-value");
const historyElement = document.getElementById("display-history");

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

export class Calculator {
  private readonly screen: DomDisplay;
  private readonly history: DisplayHistory;
  private secondText = "";
  //2つ目の入力値　Evaluatorのように外部から引っ張ってくるものではなく内部の保存状態なのでコンストラクタは書かない
  private readonly formatter: NumberFormatter;
  private readonly evaluator: Evaluator;
  private readonly buffer: InputBuffer;
  private readonly keyMapper: KeyMapper;
  private readonly config: Config;
  private isNegative = false;

  //アクセス修飾子はプロパティを外から変えられないようにするだけで
  // クラス自体はexportをつければ別ファイルで使える

  private state: CalcState = CalcState.Ready;
  private left: number | null = null;
  private operator: Operation | null = null;

  constructor(
    screen: DomDisplay,
    history: DisplayHistory,
    config: Config = new Config(),
    formatter: NumberFormatter = new NumberFormatter(config),
    evaluator: Evaluator = new Evaluator(),
    buffer: InputBuffer = new InputBuffer(config),
    keyMapper: KeyMapper = new KeyMapper(),
  ) {
    //screen に new をつけないのは、
    // screen は「新しくモノ（インスタンス）を作るもの」ではなく、
    // 「すでに作られた画面（オブジェクト）を受け取る窓口」だから

    //NumberFormatterでもInputBufferでも桁数制限をしてるのは
    //NumberFormatterが計算結果の桁数制限を扱い、
    //InputBufferが入力値の桁数制限を扱うため
    this.screen = screen; //renderの戻り値がvoidなのでこの行には0を代入できず、下に別で書く
    this.screen.render("0");
    this.history = history;
    this.formatter = formatter;
    this.evaluator = evaluator;
    this.buffer = buffer;
    this.keyMapper = keyMapper;
    this.config = config;
  }

  private handleDigit(value: number): void {
    if (!this.state) {
      return;
    }

    if (
      this.state === CalcState.Ready ||
      this.state === CalcState.InputtingFirst
    ) {
      this.state = CalcState.InputtingFirst;
      this.buffer.pushDigit(value);
      const text = this.buffer.getText();
      const displayText = this.isNegative ? `-${text}` : text;
      this.screen.render(displayText);
    }
    //初期状態か一つ目の数値入力時は入力された値をディスプレイに表示
    //数値入力前にーが押されたらーをつけて、押されなかったらつけない

    // const displayText = this.isNegative ? `-${text}` : text;=>
    //=>isNegativeはどういう内容になった時trueになるか定義してないが、handleOperatorで
    //初期状態でーが押された場合の条件を書き、isNegativeをtrueにしているのでその条件を参照する
    //ユーザーがーを押すとhandleOperatorが先に動き、その条件を通って
    //次に数値を入力した時handleDigitが動く
    if (
      this.state === CalcState.OperatorEntered ||
      this.state === CalcState.InputtingSecond
    ) {
      if (!this.operator) {
        return;
      }
      if (this.state === CalcState.OperatorEntered) {
        this.buffer.clear(); //二つ目の数値入力のためバッファをクリア
      }
      this.state = CalcState.InputtingSecond;
      //演算子入力後は状態をInputtingSecond

      this.buffer.pushDigit(value);
      const text = this.buffer.getText();
      this.secondText = text;
      this.screen.render(text);
      //二つ目の数値をディスプレイに表示
    }
  }
  //append=InputBufferの追加するメソッド
  //入力中の場所(buffer)に新しい入力値を文字列化して追加(例：1と入力済みで新たに2と押す場合12にする)
  //text=入力された文字列を取得　getTextに()がつくのは取得しにいくという動作を伴うため
  //this.screen.render(text);=screenでDomDisplayを実行し、ディスプレイ表示をする
  //if(this.state===CalcState.Ready||this.state===CalcState.InputtingFirst)
  //=>計算機の状態が初期状態や一つ目の数値入力中だったらそれを表示する

  private handleDecimalPoint(): void {
    this.buffer.pushDecimal();
    const text = this.buffer.getText();
    this.screen.render(text);
  }
  //引数が空かっこなのはkeyTokenのdecimalにはValueがないから

  private handleOperator(value: Operation): void {
    const isBeforeFirstInput =
      this.state === CalcState.Ready && this.buffer.isEmpty() === true;

    if (isBeforeFirstInput) {
      if (value === Operation.Subtract) {
        this.isNegative = true;
        this.screen.render("-");
      }
      return;
    }
    //ー以外の演算子は数値入力前に押せない

    if (
      this.state === CalcState.Ready ||
      this.state === CalcState.InputtingFirst
    ) {
      const raw = this.buffer.toNumber();
      //leftに一つ目の数値を移す
      //InputBufferのtoNumberメソッドを使う
      this.left = this.isNegative ? -raw : raw;
      //-rawでtypescriptは-のついたnumberであると受け取る(left=numberだから)
      this.isNegative = false;
      //leftに第一入力数値を移動したら、第一入力数値押下前のーかどうかの判断はfalseにする
      //でないとその後の数値入力や計算もーがついた扱いになる
    }

    this.operator = value;
    this.state = CalcState.OperatorEntered;

    const symbol = this.keyMapper.getOperatorSymbol(value);
    //ディスプレイ表記用の演算子に変換　例：Operation.Add=>+
    const leftText = this.left !== null ? this.left.toString() : "";
    //?=　　？の左側の条件に合えば：の左側の処理、合わなければ右側の処理
    //leftがnullでなければディスプレイ用に文字化してnullか0だったら空文字を返す

    this.screen.render(`${leftText}`);
    this.secondText = "";
    this.history.render(`${leftText}${symbol}`);
  }
  //.append(value)=valueは入ってきた演算子を入れる箱　何が入ってきたかはKeyMapperを導入して書く

  private handleEqual(): void {
    if (this.state === CalcState.OperatorEntered) {
      if (this.left !== null) {
        const displayValue = this.formatter.fits(this.left)
          ? this.formatter.formatForDisplay(this.left)
          : this.formatter.eightDigits(this.left);
        this.screen.render(displayValue);
      }
      return;
    }
    //演算子入力後に＝が押された場合第一入力数値が８桁以下ならそのまま表示し、８桁以上なら指数表記で表示
    //return=CalcState.OperatorEnteredだった場合、this.left!==nullならdisplayValueを表示してhandleEqualを抜ける
    //this.left===nullならすぐにhandleEqualを抜ける

    const text = this.buffer.getText();
    //二つ目の数値を取得
    //二つ目の数値を入力中はhandleDigitが再び動作し、
    //this.state === CalcState.OperatorEntered のとき、
    //this.buffer.clear() が呼ばれてバッファが空になるからこれで二つ目の数値だけを取得できる

    const secondNumber = Number(text);
    //getText()はstring型なので数値へ変換

    if (this.left === null || this.operator === null) {
      return;
    }
    //leftとoperatorを最初にnullかもしれないと定義しているため
    //handleEqualに進んでるからにはnullではないが定義しないとエラーになる

    try {
      const result = this.evaluator.compute(
        this.left,
        this.operator,
        secondNumber,
      );
      //計算する

      if (!Number.isFinite(result)) {
        this.screen.renderError(this.config.getErrorMessage());
        this.state = CalcState.Error;
        return;
      }
      //無限大・NaN は最初に弾いてエラー表示＆終了

      if (this.formatter.fits(result)) //８桁以内であれば
      {
        const formatted = this.formatter.formatForDisplay(result);
        //NumberFormatterクラスの文字整形メソッドformatForDisplayで計算結果を整形
        this.screen.render(formatted);
      } else {
        this.screen.render(this.formatter.eightDigits(result));
      }
      //８桁以上の時は指数表記
      if (this.left !== null) {
        const leftForHistory = this.formatter.fits(this.left)
          ? this.formatter.formatForDisplay(this.left)
          : this.formatter.eightDigits(this.left);

        const opSymbol = this.keyMapper.getOperatorSymbol(this.operator);
        this.history.render(
          `${leftForHistory} ${opSymbol} ${this.secondText} =`,
        );
      }
      //履歴エリアに表示

      this.state = CalcState.ResultShown;
      //状態を計算後にする
    } catch (e) {
      if (e instanceof DivisionByZeroError) {
        console.error(e);
        this.screen.renderError(e.message);
        this.state = CalcState.Error;
      } else {
        console.error(e);
        this.screen.renderError(this.config.getErrorMessage());
        this.state = CalcState.Error;
      }
    }
  }

  private handleClear(): void {
    this.buffer.clear();

    this.left = null;
    this.operator = null;
    //bufferはInputBufferのインスタンス（オブジェクト）だからInputBufferのclearメソッドを使える
    //leftやoperatorは数値や演算子を入れる変数（箱）なのでclearは使わずnull(何もない)を代入

    this.secondText = "";
    //secondTextはstring型なのでnull入れられないから空文字をセット
    this.history.clear();
    //履歴エリアをクリア
    this.isNegative = false;
    this.state = CalcState.Ready;

    this.screen.render("0");
  }

  //入力値ごとの処理をhandleDigitなどで書いた後handleで
  // 数値、小数点、演算子などで分けてスッキリ書く(でないと長くなる)
  public handle(token: KeyToken): void {
    switch (token.kind) {
      case "digit":
        this.handleDigit(token.value);
        break;

      case "decimal":
        this.handleDecimalPoint();
        break;
      //dicimalにはvalueがないのでメソッドをよぶだけ

      case "op":
        this.handleOperator(token.value);
        break;

      case "equal":
        this.handleEqual();
        break;

      case "clear":
        this.handleClear();
        break;
    }
  }
}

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
//一度計算して出た答えに後続の計算を続けると結果がおかしくなる
//もう一度よく読んで落とし込む
//githubの使い方復習

//注意点
//URL提出した後指摘箇所修正時はgit-hubでイシューに変更点書く　クリエイトブランチで枝分かれさせ、どう変更したか見れるように
//githubブランチ名日本語はダメ
//mainはいろんなクラスを実行するところ　calculator、Operation,CalcState,KeyTokenは別ファイルに
//クリエイトブランチしてから修正を書いて一つの修正ごとにプルリク
//もしクリエイトブランチするの忘れて修正書いてしまったらメモに保存してvscode上では削除してプルリク作る

//先生に聞くこと

//解決済み
//0除算のエラーメッセージは決まってる？中間課題の仕様書にはエラーとなってるので
//通常エラーと同じでエラーと表示すればいい？=>どちらも「エラー」でいい
//初期状態ディスプレイ0かどうか=>0表示
//丸め誤差は切り捨てでOK
//3.1 Calculator（アプリケーション制御）
//状態遷移と評価タイミングを司る中核。UI からの KeyToken を受け取り、
// InputBuffer / left / operator を更新し、Evaluator で必要時に計算、
// NumberFormatter で表示文字列を生成して IDisplay に描画を依頼。
//とあるがIDisplayはインターフェースでDomDisplayに引き継いで使ったので
// Domdisplayに描画を依頼する形になってもいい？=>OK

//先生に指摘されたところ
//githubのコメント通りに直す

//クリエイトブランチで修正=>コミット=>プッシュ=>プルリクエスト
//マージしないでURLを送る！  提出の仕方変わるかも？　プルリク送る前確認
//コンバセーションで指摘見れる
