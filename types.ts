export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export enum AppTab {
  ASSISTANT = 'assistant',
  RESEARCH = 'research',
  ASSIGNMENTS = 'assignments',
  TRANSLATION = 'translation',
  DRAFTING = 'drafting',
  PROFILE = 'profile',
  ABOUT = 'about',
  LOGIN = 'login'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface SummaryResult {
  simple: string;
  detailed: string;
}

export type DraftingType = 'memo' | 'lawsuit' | 'contract' | 'free';

export interface DraftingRequest {
  type: DraftingType;
  details: string;
  parties?: string;
}
