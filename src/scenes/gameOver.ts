import { KaboomCtx } from "kaboom";
import { GameState } from "../store/gameStore";

export const createGameOverScene = (k: KaboomCtx, gameStore: GameState) => {
  // Background
  k.add([
    k.rect(k.width(), k.height()),
    k.color(0, 0, 0),
    k.pos(0, 0),
  ]);

  // Game Over text
  k.add([
    k.text("GAME OVER", { size: 48, font: "sink" }),
    k.color(239, 68, 68),
    k.pos(k.width() / 2, k.height() / 3),
    k.anchor("center"),
  ]);

  // Score display
  k.add([
    k.text(`SCORE: ${gameStore.score}`, { size: 32 }),
    k.color(255, 255, 255),
    k.pos(k.width() / 2, k.height() / 2),
    k.anchor("center"),
  ]);

  // High score display
  k.add([
    k.text(`HIGH SCORE: ${gameStore.highScore}`, { size: 32 }),
    k.color(158, 127, 255),
    k.pos(k.width() / 2, k.height() / 2 + 50),
    k.anchor("center"),
  ]);

  // Replay button
  const replayButton = k.add([
    k.rect(200, 50),
    k.color(56, 189, 248),
    k.pos(k.width() / 2, k.height() / 2 + 120),
    k.anchor("center"),
    k.area(),
    "button",
  ]);

  replayButton.add([
    k.text("REPLAY", { size: 24 }),
    k.color(0, 0, 0),
    k.anchor("center"),
  ]);

  // Back to menu button
  const menuButton = k.add([
    k.rect(200, 50),
    k.color(244, 114, 182),
    k.pos(k.width() / 2, k.height() / 2 + 190),
    k.anchor("center"),
    k.area(),
    "button",
  ]);

  menuButton.add([
    k.text("MENU", { size: 24 }),
    k.color(0, 0, 0),
    k.anchor("center"),
  ]);

  // Button interactions
  replayButton.onClick(() => {
    gameStore.resetGame();
    k.go("game");
  });

  menuButton.onClick(() => {
    k.go("mainMenu");
  });

  // Update high score if needed
  if (gameStore.score > gameStore.highScore) {
    gameStore.setHighScore(gameStore.score);
  }
};
