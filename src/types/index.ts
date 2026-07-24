export type UserRole = 'Attorney' | 'Paralegal' | 'Admin';

export interface User {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface Document {
  id: string;
  title: string;
  tag: string;
  body: string;
  jurisdiction: string;
  docType: string;
  date: string;
  pages: number;
}

export interface FilterState {
  practiceArea: string;
  jurisdiction: string;
  docType: string;
  dateFrom: string;
  dateTo: string;
}

export interface SessionStats {
  questions: number;
  reused: number;
  flags: number;
  claimsTotal: number;
  claimsSupported: number;
}

export interface ActivityItem {
  question: string;
  reused: boolean;
  flagged: boolean;
  time: string;
  msgId?: string;
}

export interface Claim {
  text: string;
  sourceId: string | null;
  confidence: number | null;
  excerpt: string | null;
}

export interface ResearchResponse {
  priorMatch: { docId: string; reason: string } | null;
  claims: Claim[];
  unsupportedSummary: string | null;
  followUps: string[];
}

export interface Citation {
  sourceId: string;
  confidence: number | null;
  excerpt: string | null;
  claimText: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'error';
  content: string;
  timestamp: string;
  parsed?: ResearchResponse;
  retryQuestion?: string;
}

export type AppView = 'landing' | 'auth' | 'about' | 'dashboard' | 'research' | 'library' | 'upload';
