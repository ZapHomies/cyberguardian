class GameState {
  constructor() {
    if (GameState.instance) {
      return GameState.instance;
    }

    this.world = { cols: 12, rows: 8 };
    this.availableLevels = [];
    this.currentLevelId = 1;
    this.levelInfo = {
      id: 1,
      name: "Level 1",
      description: "Patroli awal Cyber Guardian.",
      objective: "Netralisir semua node ancaman",
      player: { x: 1, y: 6, hp: 100, shield: 45 },
      callExample: "createCyberMissions(1)",
      nextLevelId: null
    };
    this.reset();
    GameState.instance = this;
  }

  static getInstance() {
    if (!GameState.instance) {
      GameState.instance = new GameState();
    }

    return GameState.instance;
  }

  reset() {
    const playerConfig = this.levelInfo.player || {};

    this.player = {
      x: playerConfig.x ?? 1,
      y: playerConfig.y ?? 6,
      hp: playerConfig.hp ?? 100,
      shield: playerConfig.shield ?? 45,
      score: 0
    };
    this.started = true;
    this.gameOver = false;
    this.victory = false;
    this.activeMission = null;
    this.missions = [];
    this.logs = [];
    this.addLog(`${this.levelInfo.name} dimulai.`);
  }

  setAvailableLevels(levels) {
    this.availableLevels = levels;
  }

  startLevel(levelId, missions, levelInfo) {
    this.currentLevelId = Number(levelId);
    this.levelInfo = levelInfo;
    this.reset();
    this.loadMissions(missions);
    this.addLog(`Misi dimuat: ${missions.length} node.`);
  }

  loadMissions(missions) {
    this.missions = missions;
  }

  movePlayer(dx, dy) {
    if (!this.started || this.activeMission || this.gameOver || this.victory) {
      return false;
    }

    const nextX = Math.min(this.world.cols - 1, Math.max(0, this.player.x + dx));
    const nextY = Math.min(this.world.rows - 1, Math.max(0, this.player.y + dy));
    const moved = nextX !== this.player.x || nextY !== this.player.y;

    this.player.x = nextX;
    this.player.y = nextY;
    return moved;
  }

  findMissionAtPlayer() {
    return this.missions.find((mission) => !mission.completed && mission.isAt(this.player.x, this.player.y));
  }

  openMission(missionId) {
    const mission = this.missions.find((item) => item.id === missionId);

    if (mission && !mission.completed) {
      this.activeMission = mission;
      this.addLog(`${mission.id} terdeteksi: ${mission.enemy.name}.`);
    }
  }

  closeMission() {
    this.activeMission = null;
  }

  answerActiveMission(optionIndex) {
    if (!this.activeMission || this.gameOver || this.victory) {
      return null;
    }

    const result = this.activeMission.submitAnswer(optionIndex);

    if (result.correct) {
      this.player.score += 25;
      this.addLog(`Jawaban benar. HP musuh -${result.damage}.`);

      if (result.defeated) {
        this.player.score += this.activeMission.reward;
        this.addLog(`${this.activeMission.id} selesai. Ancaman netral.`);
      }
    } else {
      this.applyEnemyDamage(this.activeMission.enemy.damage);
      this.addLog(`Jawaban salah. Shield/HP terkena serangan.`);
    }

    if (this.player.hp <= 0) {
      this.gameOver = true;
      this.started = false;
      this.addLog("Pertahanan runtuh.");
    }

    if (this.missions.length > 0 && this.getCompletedMissionCount() === this.missions.length) {
      this.victory = true;
      this.started = false;
      this.addLog(`${this.levelInfo.name} aman.`);
    }

    return result;
  }

  applyEnemyDamage(amount) {
    let remainingDamage = amount;

    if (this.player.shield > 0) {
      const absorbed = Math.min(this.player.shield, remainingDamage);
      this.player.shield -= absorbed;
      remainingDamage -= absorbed;
    }

    if (remainingDamage > 0) {
      this.player.hp = Math.max(0, this.player.hp - remainingDamage);
    }
  }

  getCompletedMissionCount() {
    return this.missions.filter((mission) => mission.completed).length;
  }

  getNextLevelId() {
    return this.levelInfo.nextLevelId;
  }

  addLog(message) {
    const time = new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit"
    });

    this.logs.unshift({ time, message });
    this.logs = this.logs.slice(0, 6);
  }
}

GameState.instance = null;

export default GameState;
