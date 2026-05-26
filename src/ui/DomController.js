export default class DomController {
  constructor(state, elements) {
    this.state = state;
    this.elements = elements;
    this.answerLocked = false;
  }

  bind({ onMove, onReset, onAnswer, onCloseMission, onSelectLevel, onNextLevel }) {
    this.elements.resetButton.addEventListener("click", onReset);
    this.elements.playAgainButton.addEventListener("click", onReset);
    this.elements.nextLevelButton.addEventListener("click", onNextLevel);
    this.elements.closeMissionButton.addEventListener("click", onCloseMission);

    this.elements.levelButtons.addEventListener("click", (event) => {
      const button = event.target.closest("[data-level-id]");

      if (!button) {
        return;
      }

      onSelectLevel(Number(button.dataset.levelId));
    });

    this.elements.mobileButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const move = button.dataset.move;
        onMove(move);
      });
    });

    this.elements.answerList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-answer-index]");

      if (!button || this.answerLocked) {
        return;
      }

      this.answerLocked = true;
      this.toggleAnswerButtons(true);
      onAnswer(Number(button.dataset.answerIndex));
    });
  }

  render() {
    const completed = this.state.getCompletedMissionCount();
    const total = this.state.missions.length;
    const player = this.state.player;

    this.elements.missionCount.textContent = `${completed}/${total}`;
    this.elements.playerHp.textContent = player.hp;
    this.elements.playerShield.textContent = player.shield;
    this.elements.playerScore.textContent = player.score;
    this.elements.playerHpBar.style.width = `${player.hp}%`;
    this.elements.threatStatus.textContent = this.getThreatStatus(completed, total);
    this.elements.currentObjective.textContent = this.getObjectiveText(completed, total);
    this.renderLevelPanel();
    this.renderLog();
  }

  renderLevelPanel() {
    const level = this.state.levelInfo;

    this.elements.levelName.textContent = level.name;
    this.elements.levelDescription.textContent = level.description;
    this.elements.demoCall.textContent = level.callExample;
    this.elements.levelButtons.replaceChildren();

    this.state.availableLevels.forEach((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = item.id === this.state.currentLevelId ? "level-button is-active" : "level-button";
      button.dataset.levelId = item.id;
      button.textContent = `Lv ${item.id}`;
      this.elements.levelButtons.appendChild(button);
    });
  }

  renderLog() {
    this.elements.eventLog.replaceChildren();

    this.state.logs.forEach((entry) => {
      const item = document.createElement("li");
      const time = document.createElement("span");
      const message = document.createElement("strong");

      time.textContent = entry.time;
      message.textContent = entry.message;
      item.append(time, message);
      this.elements.eventLog.appendChild(item);
    });
  }

  openMissionDialog() {
    this.answerLocked = false;
    this.elements.feedbackText.textContent = "";
    this.elements.missionDialog.hidden = false;
    this.renderMissionDialog();
  }

  renderMissionDialog() {
    const mission = this.state.activeMission;

    if (!mission) {
      return;
    }

    const question = mission.getCurrentQuestion();

    this.elements.missionCode.textContent = mission.id;
    this.elements.missionTitle.textContent = mission.title;
    this.elements.missionBriefing.textContent = mission.briefing;
    this.renderMissionStatus(mission);
    this.elements.questionText.textContent = question.text;
    this.elements.answerList.replaceChildren();

    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-button";
      button.dataset.answerIndex = index;
      button.textContent = option;
      this.elements.answerList.appendChild(button);
    });
  }

  renderMissionStatus(mission = this.state.activeMission) {
    if (!mission) {
      return;
    }

    const question = mission.getCurrentQuestion();
    const progress = `${mission.questionIndex + 1}/${mission.questions.length}`;
    const category = question ? question.category : mission.threatType;

    this.elements.enemyName.textContent = mission.enemy.name;
    this.elements.enemyHpText.textContent = `${mission.enemy.hp}/${mission.enemy.maxHp} HP`;
    this.elements.enemyHpBar.style.width = `${mission.enemy.getHpPercent()}%`;
    this.elements.missionMeta.textContent =
      `Target belajar: ${mission.learningGoal} | Level: ${mission.difficulty} | Soal ${progress} | Topik: ${category}`;
  }

  showAnswerFeedback(result) {
    if (!result) {
      return;
    }

    this.renderMissionStatus();
    const prefix = result.correct ? "Benar." : "Belum tepat.";
    const damage = result.correct ? ` HP musuh berkurang ${result.damage}.` : "";
    this.elements.feedbackText.textContent = `${prefix}${damage} ${result.explanation}`;
  }

  closeMissionDialog() {
    this.elements.missionDialog.hidden = true;
    this.answerLocked = false;
    this.elements.feedbackText.textContent = "";
  }

  showEndScreen() {
    const nextLevelId = this.state.getNextLevelId();

    this.elements.endTitle.textContent = this.state.victory ? "Kota digital aman" : "Pertahanan runtuh";
    this.elements.endMessage.textContent = this.state.victory
      ? `${this.state.levelInfo.name} selesai. Skor akhir Guardian: ${this.state.player.score}.`
      : `Guardian kehabisan HP. Skor akhir: ${this.state.player.score}.`;
    this.elements.nextLevelButton.hidden = !(this.state.victory && nextLevelId);
    this.elements.nextLevelButton.textContent = nextLevelId ? `Lanjut Level ${nextLevelId}` : "Lanjut level";
    this.elements.playAgainButton.textContent = this.state.victory && nextLevelId ? "Ulang level" : "Main lagi";
    this.elements.endScreen.hidden = false;
  }

  closeEndScreen() {
    this.elements.endScreen.hidden = true;
  }

  toggleAnswerButtons(disabled) {
    this.elements.answerList.querySelectorAll("button").forEach((button) => {
      button.disabled = disabled;
    });
  }

  getThreatStatus(completed, total) {
    if (completed === total) {
      return "Semua node ancaman telah bersih.";
    }

    if (this.state.activeMission) {
      return `${this.state.activeMission.enemy.name} sedang aktif.`;
    }

    return `${total - completed} node ancaman tersisa.`;
  }

  getObjectiveText(completed, total) {
    if (completed === total) {
      return `${this.state.levelInfo.name} selesai`;
    }

    return this.state.levelInfo.objective || "Netralisir semua node ancaman";
  }
}
