import kaboom from "kaboom";
import { Howl } from "howler";
import { createGameStore } from "./store/gameStore";

// Initialize Kaboom
const k = kaboom({
  width: 800,
  height: 600,
  scale: 1,
  background: [0, 0, 0],
  global: false,
});

// Load assets
k.loadSprite("ship", "/sprites/ship.png");
k.loadSprite("power-up", "/sprites/power-up.png");
k.loadSprite("obstacle", "/sprites/obstacle.png");
k.loadSound("background-music", "/sounds/background.mp3");
k.loadSound("boost-sfx", "/sounds/boost.wav");
k.loadSound("collision-sfx", "/sounds/collision.wav");

// Game state
const gameStore = createGameStore();

// Scenes
k.scene("mainMenu", () => {
  // TODO: Implement main menu
});

k.scene("game", () => {
  // TODO: Implement gameplay
});

k.scene("gameOver", () => {
  // TODO: Implement game over screen
});

// Start the game
k.go("mainMenu");
