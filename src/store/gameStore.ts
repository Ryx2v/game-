import { create } from "zustand";

interface GameState {
  score: number;
  highScore: number;
  combo: number;
  isGameOver: boolean;
  setScore: (score: number) => void;
  setHighScore: (score: number) => void;
  incrementCombo: () => void;
  resetCombo: () => void;
  setGameOver: (isGameOver: boolean) => void;
  resetGame: () => void;
}

export const createGameStore = () =>
  create<GameState>((set) => ({
    score: 0,
    highScore: localStorage.getItem("highScore")
      ? parseInt(localStorage.getItem("highScore")!)
      : 0,
    combo: 0,
    isGameOver: false,
    setScore: (score) => set({ score }),
    setHighScore: (score) => {
      localStorage.setItem("highScore", score.toString());
      set({ highScore: score });
    },
    incrementCombo: () => set((state) => ({ combo: state.combo + 1 })),
    resetCombo: () => set({ combo: 0 }),
    setGameOver: (isGameOver) => set({ isGameOver }),
    resetGame: () =>
      set({
        score: 0,
        combo: 0,
        isGameOver: false,
      }),
  }));
