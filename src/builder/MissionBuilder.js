import Mission from "../models/Mission.js";

export default class MissionBuilder {
  constructor() {
    this.data = {
      reward: 40,
      correctDamage: 30
    };
  }

  withId(id) {
    this.data.id = id;
    return this;
  }

  withTitle(title) {
    this.data.title = title;
    return this;
  }

  withThreatType(threatType) {
    this.data.threatType = threatType;
    return this;
  }

  withBriefing(briefing) {
    this.data.briefing = briefing;
    return this;
  }

  withLearningGoal(learningGoal) {
    this.data.learningGoal = learningGoal;
    return this;
  }

  withDifficulty(difficulty) {
    this.data.difficulty = difficulty;
    return this;
  }

  withPosition(x, y) {
    this.data.position = { x, y };
    return this;
  }

  withEnemyFactory(factory) {
    this.data.enemy = factory.spawnEnemy();
    return this;
  }

  withEnemy(enemy) {
    this.data.enemy = enemy;
    return this;
  }

  withQuestions(questions) {
    this.data.questions = questions;
    return this;
  }

  withReward(reward) {
    this.data.reward = reward;
    return this;
  }

  withCorrectDamage(correctDamage) {
    this.data.correctDamage = correctDamage;
    return this;
  }

  build() {
    const requiredFields = ["id", "title", "briefing", "position", "enemy", "questions"];
    const missingField = requiredFields.find((field) => !this.data[field]);

    if (missingField) {
      throw new Error(`MissionBuilder belum lengkap: ${missingField}`);
    }

    return new Mission(this.data);
  }
}
