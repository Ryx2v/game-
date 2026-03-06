import { KaboomCtx } from "kaboom";
import { GameState } from "../store/gameStore";

export const createMainMenuScene = (k: KaboomCtx, gameStore: GameState) => {
  // Background
  k.add([
    k.rect(k.width(), k.height()),
    k.color(0, 0, 0),
    k.pos(0, 0),
  ]);

  // Title
  k.add([
    k.text("NEON DRIFT", { size: 48, font: "sink" }),
    k.color(158, 127, 255),
    k.pos(k.width() / 2, k.height() / 3),
    k.anchor("center"),
  ]);

  // Play button
  const playButton = k.add([
    k.rect(200, 50),
    k.color(56, 189, 248),
    k.pos(k.width() / 2, k.height() / 2),
    k.anchor("center"),
    k.area(),
    "button",
  ]);

  playButton.add([
    k.text("PLAY", { size: 24 }),
    k.color(0, 0, 0),
    k.anchor("center"),
  ]);

  // Settings button
  const settingsButton = k.add([
    k.rect(200, 50),
    k.color(244, 114, 182),
    k.pos(k.width() / 2, k.height() / 2 + 70),
    k.anchor("center"),
    k.area(),
    "button",
  ]);

  settingsButton.add([
    k.text("SETTINGS", { size: 24 }),
    k.color(0, 0, 0),
    k.anchor("center"),
  ]);

  // Leaderboard button
  const leaderboardButton = k.add([
    k.rect(200, 50),
    k.color(16, 185, 129),
    k.pos(k.width() / 2, k.height() / 2 + 140),
    k.anchor("center"),
    k.area(),
    "button",
  ]);

  leaderboardButton.add([
    k.text("LEADERBOARD", { size: 24 }),
    k.color(0, 0, 0),
    k.anchor("center"),
  ]);

  // Button interactions
  playButton.onClick(() => {
    gameStore.resetGame();
    k.go("game");
  });

  settingsButton.onClick(() => {
    k.go("settings");
  });

  leaderboardButton.onClick(() => {
    k.go("leaderboard");
  });
};
