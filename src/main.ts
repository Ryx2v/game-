import kaboom from "kaboom";
import { Howl } from "howler";
import { createGameStore } from "./store/gameStore";

// Initialize Kaboom with error handling
try {
  const k = kaboom({
    width: 800,
    height: 600,
    scale: 1,
    background: [0, 0, 0],
    global: false,
    debug: true, // Enable debug mode for development
    crisp: true,
  });

  // Load assets with error handling
  k.loadSprite("ship", "/assets/sprites/ship.png").catch(e => {
    console.error("Failed to load ship sprite:", e);
  });
  k.loadSprite("power-up", "/assets/sprites/power-up.png").catch(e => {
    console.error("Failed to load power-up sprite:", e);
  });
  k.loadSprite("obstacle", "/assets/sprites/obstacle.png").catch(e => {
    console.error("Failed to load obstacle sprite:", e);
  });

  // Game state
  const gameStore = createGameStore();

  // Main menu scene
  k.scene("mainMenu", () => {
    k.add([
      k.text("NEON DRIFT", { size: 48, font: "sinko" }),
      k.pos(k.center().x, k.center().y - 100),
      k.anchor("center"),
      k.color(158, 127, 255)
    ]);

    const startBtn = k.add([
      k.rect(200, 50),
      k.pos(k.center().x, k.center().y),
      k.anchor("center"),
      k.area(),
      k.color(158, 127, 255),
      k.outline(2, k.Color.fromHex("#38bdf8"))
    ]);

    startBtn.add([
      k.text("START", { size: 24 }),
      k.anchor("center"),
      k.color(23, 23, 23)
    ]);

    startBtn.onClick(() => {
      k.go("game");
    });

    // Add loading indicator
    k.add([
      k.text("Click to start", { size: 16 }),
      k.pos(k.center().x, k.center().y + 100),
      k.anchor("center"),
      k.color(163, 163, 163)
    ]);
  });

  // Game scene (placeholder)
  k.scene("game", () => {
    k.add([
      k.text("GAME SCENE", { size: 32 }),
      k.pos(k.center()),
      k.anchor("center"),
      k.color(255, 255, 255)
    ]);

    // Add back button
    const backBtn = k.add([
      k.rect(100, 30),
      k.pos(20, 20),
      k.area(),
      k.color(158, 127, 255),
      k.outline(2)
    ]);

    backBtn.add([
      k.text("BACK", { size: 16 }),
      k.anchor("center"),
      k.pos(50, 15),
      k.color(23, 23, 23)
    ]);

    backBtn.onClick(() => {
      k.go("mainMenu");
    });
  });

  // Start with main menu
  k.go("mainMenu");

  // Error handling
  k.onError((err) => {
    console.error("Kaboom error:", err);
    k.add([
      k.text("ERROR: " + err.message, { size: 24 }),
      k.pos(k.center()),
      k.anchor("center"),
      k.color(239, 68, 68)
    ]);
  });

} catch (e) {
  console.error("Failed to initialize game:", e);
  document.body.innerHTML = `
    <div style="
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: #000;
      color: #ef4444;
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: monospace;
      font-size: 24px;
      text-align: center;
      padding: 20px;
    ">
      Failed to load game:<br>${e.message}
    </div>
  `;
}
