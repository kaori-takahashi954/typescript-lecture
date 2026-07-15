import { Character } from "./characters/character";
import { Warrior } from "./characters/warrior";
import { HolyPriest } from "./characters/holypriest";
import { Enemy } from "./characters/enemy";
import { Mage } from "./characters/mage";

const arther = new Warrior("アーサー", 100, "エクスカリバー");
const slime = new Enemy("スライム", 50);
const priest = new HolyPriest("僧侶", 80);
const mage = new Mage("メディア", 80);
const party: Character[] = [arther, mage];
const dragon = new Enemy("ドラゴン", 70);
const healer = new HolyPriest("アリス", 100);

//戦闘開始！　戦闘ターンを記載
console.log("--戦闘開始--");

slime.showStatus();
slime.attack(arther);
slime.takeDamage(40);
slime.showStatus();
slime.attack(arther);

arther.showStatus();
arther.attack(slime);
arther.takeDamage(50);
arther.showStatus();
arther.attack(slime);

while (true) {
  arther.attack(slime);
  if (slime.isDead()) {
    console.log(`${slime.getName}を倒した`);
    break;
  }

  arther.showStatus();
  slime.showStatus();

  slime.attack(arther);
  if (arther.isDead()) {
    console.log(`${arther.getName}は倒れた`);
    break;
  }

  arther.showStatus();
  slime.showStatus();
  if (!healer.isDead()) {
    console.log(`ヒーラーによる回復`);
    const target = party.find((member) => !member.isDead());
    if (target) {
      healer.heal(target);
    }
  }
}

//プリーストの蘇生テストを記載

console.log("蘇生テスト");
arther.takeDamage(80);
priest.heal(arther);
console.log(`ヒーリング後のアーサーは倒れている？${arther.isDead()}`);

console.log("蘇生テスト");
arther.takeDamage(100);
priest.revive(arther);
console.log(`蘇生後のアーサーは倒れている？${arther.isDead()}`);

//パーティを配列にして全員で攻撃
// 生き残った味方とドラゴンでどちらかが倒れるまで戦闘を記載
console.log(`全員で攻撃`);
while (true) {
  for (const member of party) {
    if (!member.isDead()) {
      member.attack(dragon);
    }
    if (dragon.isDead()) {
      break;
    }

    if (dragon.isDead()) {
      console.log(`ドラゴンを倒した！`);
      break;
    }
    //2回dragonのbreakを書くのは1回だと内側のfor of文を抜けるだけだから
    //1回目でドオラゴンが死んだ場合はfor of文を抜け、
    //2回目でその時点でドラゴンが死んでたらそれ以降のドラゴンの反撃文へ進まないようbreak
  }

  const target = party.find((member) => !member.isDead());
  //find=条件に合う最初の一つ　(member)=>memberを一人ずつチェック
  //!member.isDead=死んでないメンバー
  //memberはfor of文で定義したものではなくアロー関数のその場定義の新しい引数
  if (target) {
    dragon.attack(target);
  }

  if (party.every((member) => member.isDead())) {
    console.log(`パーティは全滅した`);
  }
  //everyは全員が条件に合ってるかをチェック

  if (!healer.isDead()) {
    console.log(`ヒーラーによる回復`);
    const target = party.find((member) => !member.isDead());
    if (target) {
      healer.heal(target);
    }
    //ヒーラーが生き残ってる場合は味方にヒーリングする
  }

  console.log(`ターン終了時のステータス`);
  dragon.showStatus();
  for (const member of party) {
    member.showStatus();
  }
}
