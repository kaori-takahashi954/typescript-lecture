import { Enemy } from "./characters/enemy";
import { Warrior } from "./characters/warrior";
import { HolyPriest } from "./characters/holypriest";
//   .は今いる階層　/はその中にあるという意味

const slime = new Enemy("スライム", 50);
const arther = new Warrior("アーサー", 100, "伝説の剣");
const priest = new HolyPriest("僧侶", 60);

console.log("ーー蘇生テスト開始ーー");

arther.takeDamage(100);
console.log(`アーサーは倒れている？${arther.isDead()}`);
//artherをわざと倒して蘇生テストする　${arther.isDead()がtrueになる

priest.revive(arther);
console.log(`蘇生後のアーサーは倒れている？${arther.isDead()}`);

priest.heal(arther);
console.log(`ヒーリング後のアーサーは倒れている？${arther.isDead()}`);

while (true) {
  slime.attack(arther);
  arther.showStatus();

  if (arther.isDead()) {
    console.log(`${arther.getName()}は倒れた`);
    break;
  }

  arther.attack(slime);
  slime.showStatus();

  if (slime.isDead()) {
    console.log(`${slime.getName()}を倒した`);
    break;
  }
  //(true)は条件なしでずっとループを繰り返す
  //どちらかがisDeadになった場合はbreakする
}
