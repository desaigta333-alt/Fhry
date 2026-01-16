
// Types for application state and model interactions
export enum AppView {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  EMOJI_LAB = 'EMOJI_LAB',
  SETTINGS = 'SETTINGS',
  PREMIUM = 'PREMIUM',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  photoUrl: string;
  isAdmin?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface PremiumInfo {
  isPremium: boolean;
  expiresAt?: number;
}
