export enum Difficulty {
  EASY = 'EASY',     // Whole numbers (e.g., 100, 200)
  MEDIUM = 'MEDIUM', // Decimals (e.g., 598.2, 598.1)
  HARD = 'HARD'      // Complex decimals + Cutter numbers (e.g., 813.54 KIN)
}

export interface BookData {
  id: string;
  title: string;
  author: string;
  callNumber: string;
  color: string;
  height: number; // visual height variation
}

export enum GameState {
  MENU = 'MENU',
  LOADING = 'LOADING',
  PLAYING = 'PLAYING',
  SUCCESS = 'SUCCESS',
  GAME_OVER = 'GAME_OVER'
}

export enum CharacterMood {
  HAPPY = 'HAPPY',
  NEUTRAL = 'NEUTRAL',
  THINKING = 'THINKING',
  SAD = 'SAD',
  EXCITED = 'EXCITED'
}
