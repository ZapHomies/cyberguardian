export default class Enemy {
  constructor({ name, type, maxHp, damage, color, accent, symbol }) {
    this.name = name;
    this.type = type;
    this.maxHp = maxHp;
    this.hp = maxHp;
    this.damage = damage;
    this.color = color;
    this.accent = accent;
    this.symbol = symbol;
  }

  receiveDamage(amount) {
    this.hp = Math.max(0, this.hp - amount);
  }

  isDefeated() {
    return this.hp <= 0;
  }

  getHpPercent() {
    return Math.max(0, Math.round((this.hp / this.maxHp) * 100));
  }
}
