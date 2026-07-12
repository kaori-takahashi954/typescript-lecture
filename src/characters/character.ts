export abstract class Character {
  //継承元のメソッドに一つでもabstractがあるならclassの前にabstractをつける（未完成の設計図だから）
  protected name: string; // インスタンスからはアクセス出来ないが、継承先からはアクセスできる
  protected hp: number;
  protected power: number;

  constructor(name: string, hp: number) {
    this.name = name;
    this.hp = hp;
    this.power = 0;
  }
  //この初期値は継承先で再代入されるけどそれはabstract（上書き）に入らない
  //nameやhp、powerという箱に数値を入れるという仕組みは変わらないから
  //attackの場合はどんな攻撃にするのか仕組み自体が変わるからabstract

  public getName() {
    return this.name;
  }
  //()の中に何も書かないのは名前を取得するためであり上書きするためではないから
  //継承先でopponentの外部からの情報を受け取れないため、受け取り窓口を書いている

  public takeDamage(damage: number): void {
    const resultHp = this.hp - damage;
    if (resultHp < 0) {
      this.hp = 0;
    } else {
      this.hp = resultHp;
    }
  }

  public isDead(): boolean {
    return this.hp <= 0;
  }
  //0以下になったらtrueを返す
  //<=や<はそれだけで真偽値を返す

  public takeHeal(healAmount: number): void {
    this.hp += healAmount;
  }

  public takeRevive(reviveAmount: number): void {
    this.hp += reviveAmount;
  }

  showStatus(): void {
    console.log(`${this.name}: HP ${this.hp}`);
  }
  //voidになる理由はconsole.logは戻り値に入らないから
  //コンソールに出力するだけでreturnのように値を{}の外に引き渡さない

  abstract attack(opponent: Character): void;
  //Character=このクラス名
  //opponent=引数
  //Characterクラスという設計図をもとに勇者もモンスターも作る
  //勇者もモンスターも同じように攻撃することができるように継承先でそれぞれの攻撃の詳細を書く
}
