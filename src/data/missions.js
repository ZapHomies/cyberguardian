import MissionBuilder from "../builder/MissionBuilder.js";
import { getThreatMissionFactory } from "../abstractFactory/ThreatMissionFactory.js";

const levelCatalog = [
  {
    id: 1,
    name: "Level 1 - Awareness Gate",
    description: "Demo cepat untuk mengenalkan phishing dan malware dasar.",
    objective: "Amankan gerbang awal kota digital",
    player: { x: 1, y: 6, hp: 100, shield: 45 },
    callExample: "CyberGuardianDemo.startLevel(1);",
    missionSeeds: [
      {
        id: "L1-01",
        type: "phishing",
        title: "Gerbang Phishing",
        briefing: "Email palsu menyamar sebagai admin kampus dan meminta data login.",
        position: { x: 3, y: 5 },
        difficulty: "Level 1 - Dasar",
        reward: 45,
        correctDamage: 30
      },
      {
        id: "L1-02",
        type: "malware",
        title: "File Malware",
        briefing: "Sebuah lampiran tidak dikenal mencoba masuk ke jaringan kelas.",
        position: { x: 7, y: 5 },
        difficulty: "Level 1 - Dasar",
        reward: 55,
        correctDamage: 35
      }
    ]
  },
  {
    id: 2,
    name: "Level 2 - Campus Network",
    description: "Level menengah untuk menunjukkan variasi misi dan musuh yang lebih kuat.",
    objective: "Pulihkan jaringan kampus digital",
    player: { x: 1, y: 6, hp: 110, shield: 55 },
    callExample: "CyberGuardianDemo.startLevel(2);",
    missionSeeds: [
      {
        id: "L2-01",
        type: "phishing",
        title: "Portal Login Palsu",
        briefing: "Situs tiruan portal akademik mencoba mencuri akun mahasiswa.",
        position: { x: 2, y: 3 },
        difficulty: "Level 2 - Menengah",
        enemyAlias: "Phishing Doppelganger",
        hpBonus: 10,
        damageBonus: 2,
        reward: 60,
        correctDamage: 28
      },
      {
        id: "L2-02",
        type: "spyware",
        title: "Aplikasi Pengintai",
        briefing: "Aplikasi catatan gratis meminta izin kamera, mikrofon, dan kontak tanpa alasan jelas.",
        position: { x: 6, y: 2 },
        difficulty: "Level 2 - Menengah",
        enemyAlias: "Spyware Observer",
        hpBonus: 15,
        damageBonus: 3,
        reward: 65,
        correctDamage: 30
      },
      {
        id: "L2-03",
        type: "ransomware",
        title: "Arsip Terenkripsi",
        briefing: "Folder tugas kelompok terkunci dan muncul pesan tebusan.",
        position: { x: 9, y: 5 },
        difficulty: "Level 2 - Menengah",
        enemyAlias: "Ransomware Locker",
        hpBonus: 10,
        damageBonus: 2,
        reward: 75,
        correctDamage: 32
      }
    ]
  },
  {
    id: 3,
    name: "Level 3 - Guardian Core",
    description: "Level akhir untuk demonstrasi penuh semua tipe ancaman.",
    objective: "Bersihkan inti kota digital",
    player: { x: 1, y: 6, hp: 120, shield: 70 },
    callExample: "CyberGuardianDemo.startLevel(3);",
    missionSeeds: [
      {
        id: "L3-01",
        type: "malware",
        title: "Trojan USB Lab",
        briefing: "Perangkat USB asing menyisipkan program tersembunyi ke komputer lab.",
        position: { x: 3, y: 6 },
        difficulty: "Level 3 - Lanjut",
        enemyAlias: "Trojan Sentinel",
        hpBonus: 25,
        damageBonus: 4,
        reward: 80,
        correctDamage: 30
      },
      {
        id: "L3-02",
        type: "spyware",
        title: "Kamera Bayangan",
        briefing: "Aplikasi meeting palsu mencoba merekam aktivitas tanpa izin.",
        position: { x: 5, y: 2 },
        difficulty: "Level 3 - Lanjut",
        enemyAlias: "Spyware Watcher",
        hpBonus: 25,
        damageBonus: 4,
        reward: 80,
        correctDamage: 30
      },
      {
        id: "L3-03",
        type: "phishing",
        title: "Spear Phishing Dosen",
        briefing: "Pesan sangat meyakinkan mengatasnamakan dosen dan meminta kode OTP.",
        position: { x: 8, y: 1 },
        difficulty: "Level 3 - Lanjut",
        enemyAlias: "Spear Phishing Phantom",
        hpBonus: 25,
        damageBonus: 4,
        reward: 85,
        correctDamage: 30
      },
      {
        id: "L3-04",
        type: "ransomware",
        title: "Zero-Day Ransom Core",
        briefing: "Inti kota digital terkunci oleh serangan ransomware terakhir.",
        position: { x: 10, y: 5 },
        difficulty: "Level 3 - Boss",
        enemyAlias: "Ransomware Overlord",
        hpBonus: 35,
        damageBonus: 5,
        reward: 110,
        correctDamage: 32
      }
    ]
  }
];

function cloneLevelInfo(level) {
  return {
    id: level.id,
    name: level.name,
    description: level.description,
    objective: level.objective,
    player: { ...level.player },
    callExample: level.callExample,
    nextLevelId: level.id < levelCatalog.length ? level.id + 1 : null
  };
}

function getLevel(levelId = 1) {
  return levelCatalog.find((level) => level.id === Number(levelId)) || levelCatalog[0];
}

function createEnemy(seed, threatFactory) {
  const enemy = threatFactory.createEnemyFactory().spawnEnemy();

  if (seed.enemyAlias) {
    enemy.name = seed.enemyAlias;
  }

  enemy.maxHp += seed.hpBonus || 0;
  enemy.hp = enemy.maxHp;
  enemy.damage += seed.damageBonus || 0;

  return enemy;
}

function buildMission(seed) {
  const threatFactory = getThreatMissionFactory(seed.type);
  const profile = threatFactory.createMissionProfile();
  const reward = threatFactory.createRewardProfile();

  return new MissionBuilder()
    .withId(seed.id)
    .withThreatType(seed.type)
    .withTitle(seed.title)
    .withBriefing(seed.briefing)
    .withLearningGoal(seed.learningGoal || profile.learningGoal)
    .withDifficulty(seed.difficulty || profile.difficulty)
    .withPosition(seed.position.x, seed.position.y)
    .withEnemy(createEnemy(seed, threatFactory))
    .withQuestions(threatFactory.createQuestions())
    .withCorrectDamage(seed.correctDamage || reward.correctDamage)
    .withReward(seed.reward || reward.reward)
    .build();
}

export function getLevelInfo(levelId = 1) {
  return cloneLevelInfo(getLevel(levelId));
}

export function getLevelOptions() {
  return levelCatalog.map(cloneLevelInfo);
}

export function createCyberMissions(levelId = 1) {
  return getLevel(levelId).missionSeeds.map(buildMission);
}
