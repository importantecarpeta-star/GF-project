export type TransportMode = 'ocean' | 'air' | 'road' | 'rail' | 'drayage';

export interface Scenario {
  id: string;
  title: string;
  origin: string;
  destination: string;
  cargoType: string;
  weight: number;
  volume: number;
  customerPriority: 'cost' | 'speed' | 'balanced';
  budgetSensitivity: 'low' | 'medium' | 'high';
  constraints: string[];
  recommendedMode: TransportMode;
}

export interface PersonaChallenge {
  id: string;
  persona: string;
  requirement: string;
  idealMode: TransportMode;
  guidance: string;
}

export interface Scores {
  cost: number;
  efficiency: number;
  risk: number;
  satisfaction: number;
  xp: number;
}

export interface StrengthBreakdown {
  modeAccuracy: number;
  costDecisions: number;
  riskManagement: number;
  customerAlignment: number;
}

export interface GameState {
  traineeName: string;
  level: number;
  currentPage: string;
  darkMode: boolean;
  soundEnabled: boolean;
  scores: Scores;
  strengths: StrengthBreakdown;
  achievements: string[];
  leaderboard: Array<{ name: string; xp: number }>;
  completedModules: string[];
}
