export default class Renderer {
  constructor(canvas, state) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.state = state;
    this.cellWidth = canvas.width / state.world.cols;
    this.cellHeight = canvas.height / state.world.rows;
  }

  render(time) {
    this.drawBackground();
    this.drawNetworkLines(time);
    this.drawMissions(time);
    this.drawPlayer(time);
  }

  drawBackground() {
    const { ctx, canvas } = this;
    ctx.fillStyle = "#101412";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(133, 245, 211, 0.09)";
    ctx.lineWidth = 1;

    for (let x = 0; x <= this.state.world.cols; x += 1) {
      const posX = x * this.cellWidth;
      ctx.beginPath();
      ctx.moveTo(posX, 0);
      ctx.lineTo(posX, canvas.height);
      ctx.stroke();
    }

    for (let y = 0; y <= this.state.world.rows; y += 1) {
      const posY = y * this.cellHeight;
      ctx.beginPath();
      ctx.moveTo(0, posY);
      ctx.lineTo(canvas.width, posY);
      ctx.stroke();
    }
  }

  drawNetworkLines(time) {
    const { ctx } = this;
    const route = [
      this.state.levelInfo.player,
      ...this.state.missions.map((mission) => mission.position)
    ];

    if (route.length < 2) {
      return;
    }

    const pulse = 0.35 + Math.sin(time / 520) * 0.15;

    ctx.strokeStyle = `rgba(255, 209, 102, ${pulse})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    route.forEach((point, index) => {
      const x = this.cellCenterX(point.x);
      const y = this.cellCenterY(point.y);

      if (index === 0) {
        ctx.moveTo(x, y);
        return;
      }

      ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  drawMissions(time) {
    this.state.missions.forEach((mission) => {
      const x = this.cellCenterX(mission.position.x);
      const y = this.cellCenterY(mission.position.y);
      const radius = Math.min(this.cellWidth, this.cellHeight) * 0.28;
      const pulse = 1 + Math.sin(time / 240 + mission.position.x) * 0.08;

      this.drawMissionHalo(x, y, radius * pulse, mission);
      this.drawMissionCore(x, y, radius, mission);
      this.drawMissionLabel(x, y, mission);
    });
  }

  drawMissionHalo(x, y, radius, mission) {
    const { ctx } = this;
    ctx.beginPath();
    ctx.arc(x, y, radius + 10, 0, Math.PI * 2);
    ctx.strokeStyle = mission.completed ? "rgba(88, 214, 141, 0.35)" : "rgba(255, 95, 109, 0.38)";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  drawMissionCore(x, y, radius, mission) {
    const { ctx } = this;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = mission.completed ? "#58d68d" : mission.enemy.color;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, y, radius * 0.52, 0, Math.PI * 2);
    ctx.fillStyle = "#101412";
    ctx.fill();
  }

  drawMissionLabel(x, y, mission) {
    const { ctx } = this;
    ctx.font = "700 18px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = mission.completed ? "#101412" : mission.enemy.accent;
    ctx.fillText(mission.enemy.symbol, x, y);

    ctx.font = "700 13px Arial";
    ctx.fillStyle = "rgba(242, 248, 244, 0.84)";
    ctx.fillText(mission.id, x, y + 37);
  }

  drawPlayer(time) {
    const { ctx } = this;
    const x = this.cellCenterX(this.state.player.x);
    const y = this.cellCenterY(this.state.player.y);
    const bob = Math.sin(time / 180) * 3;

    ctx.save();
    ctx.translate(x, y + bob);

    ctx.beginPath();
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.fillStyle = "#d8fff7";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.lineTo(30, -8);
    ctx.lineTo(18, 30);
    ctx.lineTo(0, 40);
    ctx.lineTo(-18, 30);
    ctx.lineTo(-30, -8);
    ctx.closePath();
    ctx.strokeStyle = "#00f5d4";
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fillStyle = "#101412";
    ctx.fill();

    ctx.restore();
  }

  cellCenterX(col) {
    return col * this.cellWidth + this.cellWidth / 2;
  }

  cellCenterY(row) {
    return row * this.cellHeight + this.cellHeight / 2;
  }
}
