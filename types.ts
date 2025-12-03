export type Mode = 'academic' | 'clinical';
export type ViewState = 'splash' | 'welcome' | 'chat' | 'history' | 'settings' | 'profile';
export type Role = 'user' | 'assistant';

export interface Citation {
  id: string;
  source: string; // e.g., "Nelson Textbook of Pediatrics, 21st Ed."
  chapter: string;
  page: string;
  excerpt: string;
}

export interface Message {
  id: string;
  role: Role;
  content: string;
  citations?: Citation[];
  timestamp: number;
  isStreaming?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  lastModified: number;
  mode: Mode;
}

export interface UserSettings {
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  aiStyle: 'concise' | 'detailed' | 'evidence';
  showDisclaimer: boolean;
}

export interface UserProfile {
  name: string;
  title: string;
  specialty: string;
}