export default class Mission {
  constructor({
    id,
    title,
    threatType,
    briefing,
    learningGoal,
    difficulty,
    position,
    enemy,
    questions,
    reward,
    correctDamage
  }) {
    this.id = id;
    this.title = title;
    this.threatType = threatType;
    this.briefing = briefing;
    this.learningGoal = learningGoal;
    this.difficulty = difficulty;
    this.position = position;
    this.enemy = enemy;
    this.questions = questions;
    this.reward = reward;
    this.correctDamage = correctDamage;
    this.questionIndex = 0;
    this.completed = false;
  }

  isAt(x, y) {
    return this.position.x === x && this.position.y === y;
  }

  getCurrentQuestion() {
    return this.questions[this.questionIndex];
  }

  submitAnswer(optionIndex) {
    const question = this.getCurrentQuestion();
    const correct = Number(optionIndex) === question.answerIndex;
    const hpBefore = this.enemy.hp;
    let damage = 0;

    if (correct) {
      damage = this.correctDamage;
      this.enemy.receiveDamage(damage);
    }

    if (this.enemy.isDefeated()) {
      this.completed = true;
    }

    if (!this.completed) {
      this.questionIndex = (this.questionIndex + 1) % this.questions.length;
    }

    return {
      correct,
      damage,
      defeated: this.completed,
      explanation: question.explanation,
      hpBefore,
      hpAfter: this.enemy.hp
    };
  }
}
