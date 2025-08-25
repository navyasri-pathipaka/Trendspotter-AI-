export enum Platform {
  YouTube = 'YouTube',
  Instagram = 'Instagram',
  LinkedIn = 'LinkedIn',
  TikTok = 'TikTok',
  X = 'X',
}

export interface Influencer {
  id: string;
  name: string;
  handle: string;
  platform: Platform;
  avatarUrl: string;
}

export interface Post {
  id: string;
  influencerId: string;
  platform: Platform;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  imageUrl?: string;
  analysis?: PostAnalysis;
}

export interface PostAnalysis {
  sentiment: 'Positive' | 'Negative' | 'Neutral' | 'Unknown';
  keyTopics: string[];
}

export interface TrendAnalysis {
  emergingTrends: string[];
  overallSentiment: string;
  contentSummary: string;
}

export type Tone = 'Professional' | 'Witty' | 'Enthusiastic';