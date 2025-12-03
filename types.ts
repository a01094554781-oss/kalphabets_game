export type JamoType = 'initial' | 'medial' | 'final';

export interface Jamo {
  char: string;
  name: string;
  type: JamoType;
}

export interface SyllableState {
  initial: string | null;
  medial: string | null;
  final: string | null;
}

export interface TargetWord {
  korean: string;
  meaning: string; // Changed from 'english' to support other languages
  pronunciation: string;
  hint: string;
}

export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  SUCCESS = 'SUCCESS',
  FAILURE = 'FAILURE', // Added for Time Attack loss
  LOADING = 'LOADING',
}

export type Language = 'en' | 'ko' | 'es' | 'ja';
export type GameMode = 'relaxed' | 'blitz';
export type Difficulty = 'easy' | 'medium' | 'hard';
