import { KaboomCtx } from "kaboom";
import { GameState } from "../store/gameStore";

export const createGameScene = (k: KaboomCtx, gameStore: GameState) => {
  // Player ship
  const player = k.add([
    k.sprite("ship"),
    k.pos(k.width() / 2, k.height() / 2),
    k.area(),
    k.body(),
    "player",
  ]);

  // Movement controls
  k.onKeyDown("left", () => {
    player.move(-300, 0);
  });

  k.onKeyDown("right", () => {
    player.move(300, 0);
  });

  k.onKeyDown("up", () => {
    player.move(0, -300);
  });

  k.onKeyDown("down", () => {
    player.move(0, 300);
  });

  // Boost (spacebar)
  k.onKeyPress("space", () => {
    player.move(0, -500);
    k.play("boost-sfx");
  });

  // Spawn obstacles
  k.loop(1, () => {
    k.add([
      k.sprite("obstacle"),
      k.pos(k.rand(0, k.width()), -20),
      k.area(),
      k.body(),
      "obstacle",
      { speed: k.rand(100, 300) },
    ]);
  });

  // Spawn power-ups
  k.loop(3, () => {
    k.add([
      k.sprite("power-up"),
      k.pos(k.rand(0, k.width()), -20),
      k.area(),
      k.body(),
      "power-up",
      { speed: k.rand(50, 150) },
    ]);
  });

  // Collision detection
  player.onCollide("obstacle", () => {
    k.play("collision-sfx");
    gameStore.setGameOver(true);
    k.go("gameOver");
  });

  player.onCollide("power-up", (powerUp) => {
    powerUp.destroy();
    gameStore.incrementCombo();
    gameStore.setScore(gameStore.score + 10 * gameStore.combo);
  });

  // Update obstacles and power-ups
  k.onUpdate("obstacle", (obstacle) => {
    obstacle.move(0, obstacle.speed);
    if (obstacle.pos.y > k.height()) {
      obstacle.destroy();
    }
  });

  k.onUpdate("power-up", (powerUp) => {
    powerUp.move(0, powerUp.speed);
    if (powerUp.pos.y > k.height()) {
      powerUp.destroy();
    }
  });
};
