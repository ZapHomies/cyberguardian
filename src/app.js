import GameState from "./core/GameState.js";
import { createCyberMissions, getLevelInfo, getLevelOptions } from "./data/missions.js";
import DomController from "./ui/DomController.js";
import Renderer from "./ui/Renderer.js";

const elements = {
  canvas: document.getElementById("gameCanvas"),
  missionCount: document.getElementById("missionCount"),
  playerHp: document.getElementById("playerHp"),
  playerHpBar: document.getElementById("playerHpBar"),
  playerShield: document.getElementById("playerShield"),
  playerScore: document.getElementById("playerScore"),
  levelName: document.getElementById("levelName"),
  levelDescription: document.getElementById("levelDescription"),
  levelButtons: document.getElementById("levelButtons"),
  demoCall: document.getElementById("demoCall"),
  currentObjective: document.getElementById("currentObjective"),
  threatStatus: document.getElementById("threatStatus"),
  resetButton: document.getElementById("resetButton"),
  eventLog: document.getElementById("eventLog"),
  mobileButtons: document.querySelectorAll("[data-move]"),
  missionDialog: document.getElementById("missionDialog"),
  missionCode: document.getElementById("missionCode"),
  missionTitle: document.getElementById("missionTitle"),
  missionBriefing: document.getElementById("missionBriefing"),
  missionMeta: document.getElementById("missionMeta"),
  enemyName: document.getElementById("enemyName"),
  enemyHpText: document.getElementById("enemyHpText"),
  enemyHpBar: document.getElementById("enemyHpBar"),
  questionText: document.getElementById("questionText"),
  answerList: document.getElementById("answerList"),
  feedbackText: document.getElementById("feedbackText"),
  closeMissionButton: document.getElementById("closeMissionButton"),
  endScreen: document.getElementById("endScreen"),
  endTitle: document.getElementById("endTitle"),
  endMessage: document.getElementById("endMessage"),
  nextLevelButton: document.getElementById("nextLevelButton"),
  playAgainButton: document.getElementById("playAgainButton")
};

const state = GameState.getInstance();
state.setAvailableLevels(getLevelOptions());

const renderer = new Renderer(elements.canvas, state);
const ui = new DomController(state, elements);

const moves = {
  up: { dx: 0, dy: -1 },
  down: { dx: 0, dy: 1 },
  left: { dx: -1, dy: 0 },
  right: { dx: 1, dy: 0 }
};

function movePlayer(direction) {
  const move = moves[direction];

  if (!move) {
    return;
  }

  const moved = state.movePlayer(move.dx, move.dy);

  if (moved) {
    const mission = state.findMissionAtPlayer();

    if (mission) {
      state.openMission(mission.id);
      ui.openMissionDialog();
    }
  }

  ui.render();
}

function answerMission(answerIndex) {
  const result = state.answerActiveMission(answerIndex);
  ui.showAnswerFeedback(result);
  ui.render();

  window.setTimeout(() => {
    if (state.gameOver || state.victory) {
      state.closeMission();
      ui.closeMissionDialog();
      ui.showEndScreen();
      ui.render();
      return;
    }

    if (result && result.defeated) {
      state.closeMission();
      ui.closeMissionDialog();
      ui.render();
      return;
    }

    ui.answerLocked = false;
    ui.toggleAnswerButtons(false);
    ui.renderMissionDialog();
  }, 900);
}

function startLevel(levelId) {
  state.startLevel(levelId, createCyberMissions(levelId), getLevelInfo(levelId));
  ui.closeMissionDialog();
  ui.closeEndScreen();
  ui.render();
}

function resetGame() {
  startLevel(state.currentLevelId);
}

function nextLevel() {
  const nextLevelId = state.getNextLevelId();

  if (nextLevelId) {
    startLevel(nextLevelId);
  }
}

function closeMissionDialog() {
  state.closeMission();
  ui.closeMissionDialog();
  ui.render();
}

ui.bind({
  onMove: movePlayer,
  onReset: resetGame,
  onAnswer: answerMission,
  onCloseMission: closeMissionDialog,
  onSelectLevel: startLevel,
  onNextLevel: nextLevel
});

window.CyberGuardianDemo = Object.freeze({
  startLevel,
  createCyberMissions,
  getLevelInfo,
  state
});

document.addEventListener("keydown", (event) => {
  const keyMap = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",
    w: "up",
    s: "down",
    a: "left",
    d: "right",
    W: "up",
    S: "down",
    A: "left",
    D: "right"
  };

  const direction = keyMap[event.key];

  if (!direction) {
    return;
  }

  event.preventDefault();
  movePlayer(direction);
});

function loop(time) {
  renderer.render(time);
  window.requestAnimationFrame(loop);
}

startLevel(1);
window.requestAnimationFrame(loop);
