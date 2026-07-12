import { Character } from "./character.ts";

export class Warrior extends Character {
  private weapon: string;

  constructor(
    name: string,
    hp: number,
    weapon: string
  ) //新規ユーザーが名前を入力したらWarriorのコンストラクタ(name: string,で受け取り
  //下のsuper(name)に引き渡し、継承元のCharacterに繋がれる
  //Characterで名前とhpをセットしたらWarriorに戻ってきてWarrior独自のweaponをセットしそれ以降の処理に進む
  {
    super(name, hp);
    this.weapon = weapon;
    this.power = 50;
  }

  override attack(opponent: Character): void {
    console.log(
      `${this.name}は${this.weapon}で${opponent.getName()}を攻撃した！`
    );
    opponent.takeDamage(this.power);
  }
}
//showStatusやisDeadは書かなくてもCharacter側を引き継いでるので自動で実行される
//attackだけはabstractになってるのでoverrideで上書きする　継承先で詳細を書く
