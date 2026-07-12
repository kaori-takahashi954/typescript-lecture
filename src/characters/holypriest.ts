import { Character } from "./character.ts";
import type { Healable } from "./healable.ts";
import type { Reviveable } from "./reviveable.ts";

export class HolyPriest extends Character implements Reviveable, Healable {
  constructor(name: string, hp: number) {
    super(name, hp);
    this.power = 0;
  }
  attack(opponent: Character): void {
    if (opponent) {
      console.log(`${this.name}は相手をを攻撃できない`);
    } //(opponent)=opponentが存在する場合は
  }
  revive(target: Character): void {
    if (target.isDead()) {
      target.takeRevive(25);
    } else {
      console.log("まだ倒れていない");
    }
  }
  heal(target: Character): void {
    target.takeHeal(15);
  }
}
