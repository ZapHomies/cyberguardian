import Enemy from "../models/Enemy.js";

class EnemyFactory {
  createEnemy() {
    throw new Error("Factory Method harus dioverride oleh subclass.");
  }

  spawnEnemy() {
    return this.createEnemy();
  }
}

class PhishingFactory extends EnemyFactory {
  createEnemy() {
    return new Enemy({
      name: "Phishing Phantom",
      type: "phishing",
      maxHp: 60,
      damage: 14,
      color: "#ff5f6d",
      accent: "#ffd166",
      symbol: "PH"
    });
  }
}

class MalwareFactory extends EnemyFactory {
  createEnemy() {
    return new Enemy({
      name: "Malware Warden",
      type: "malware",
      maxHp: 70,
      damage: 16,
      color: "#7dd3fc",
      accent: "#ff8a00",
      symbol: "MW"
    });
  }
}

class RansomwareFactory extends EnemyFactory {
  createEnemy() {
    return new Enemy({
      name: "Ransomware Reaper",
      type: "ransomware",
      maxHp: 85,
      damage: 18,
      color: "#f15bb5",
      accent: "#fee440",
      symbol: "RW"
    });
  }
}

class SpywareFactory extends EnemyFactory {
  createEnemy() {
    return new Enemy({
      name: "Spyware Shade",
      type: "spyware",
      maxHp: 75,
      damage: 15,
      color: "#00f5d4",
      accent: "#f7b267",
      symbol: "SW"
    });
  }
}

export function getEnemyFactory(type) {
  const factories = {
    phishing: new PhishingFactory(),
    malware: new MalwareFactory(),
    ransomware: new RansomwareFactory(),
    spyware: new SpywareFactory()
  };

  return factories[type] || factories.phishing;
}

export { EnemyFactory, PhishingFactory, MalwareFactory, RansomwareFactory, SpywareFactory };
