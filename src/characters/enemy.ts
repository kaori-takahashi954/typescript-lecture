import { Character } from "./character";

export class Enemy extends Character {
  readonly maxHp: number;

  constructor(name: string, hp: number) {
    super(name, hp);
    this.maxHp = hp;
    this.power = 30;
  }
  //()内にmaxHpがないのは敵が生まれた瞬間にmaxHpを現在のhpと同じにするため

  // maxHp に対する現在の hp の割合を返す
  getHpRatio(): number {
    return this.hp / this.maxHp;
  }

  // 通常時 : name + "は攻撃してきた！"
  // 残り HP が 30% 以下 : name + "は必死に抵抗している！"
  override attack(opponent: Character): void {
    if (this.getHpRatio() > 0.3) {
      console.log(`${this.name}は攻撃してきた！`);
    } else {
      console.log(`${this.name}は必死に抵抗している！`);
    }

    opponent.takeDamage(this.power);
  }
}
