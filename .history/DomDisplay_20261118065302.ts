import{IDisplay}from"./IDisplay";

export class DomDisplay implements IDisplay{
  private element:HTMLElement;
  //element=displayというHTMLElemnent全体

  constructor(element:HTMLElement){
    this.element=element;
  }

  public render(text:string):void{
    if(!this.element){
        return;
    }
else if(this.element){
    this.element.textContent=text;
}
}
//text=ディスプレイに表示すべき文字列全体（今まで入力された数値や演算子）
//displayというHTMLElementに文字列全体を代入

public renderError(message:string):void{
    if(!this.element){
        return;
    }
else if(this.element){
        this.element.textContent=message;
    }
}

//次回DomDisplayをクラスでかく
