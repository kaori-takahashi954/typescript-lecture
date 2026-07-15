import { Enemy } from "./characters/enemy";
import { Warrior } from "./characters/warrior";
import { HolyPriest } from "./characters/holypriest";

const arther = new Warrior("アーサー", 100, "エクスカリバー");
const slime = new Enemy("スライム", 50);
const priest = new HolyPriest("僧侶", 80);

slime.showStatus();
slime.attack(arther);
slime.takeDamage(40);
slime.showStatus();
slime.attack(arther);

console.log("ヒーリングテスト");
arther.takeDamage(80);
priest.heal(arther);

console.log("蘇生テスト");
arther.takeDamage(100);
priest.revive(arther);
console.log(`蘇生後のアーサーは倒れている？${arther.isDead()}`);

console.log("これはpushテスト用のログです");
