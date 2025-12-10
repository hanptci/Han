
export interface CreditCard {
  id: string;
  name: string;
  bank: string;
  imageColor: string;
  baseReward: number; // Percentage, e.g., 1.0 for 1%
  maxReward: number; // Percentage, e.g., 3.0 for 3%
  specialRules: string;
  tags: string[]; // e.g., "Online", "Travel", "Convenience Store"
  points?: number;
  pointsValue?: number;
}

export interface Transaction {
  id: string;
  merchant: string;
  amount: number;
  date: string;
  cardUsedId: string;
  actualRewardAmount: number;
  potentialBestRewardAmount: number; // What they could have got
  bestCardId: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  image?: string; // base64 string
  isTyping?: boolean;
}

export interface InvestmentBrand {
  id: string;
  name: string;
  offer: string;
  logo: string; // Emoji or icon name
  bgColor: string;
  relatedBank?: string;
  url?: string;
}

export interface InvestmentRecommendation {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  riskLevel: '保守' | '穩健' | '積極';
  relatedBank: string; // e.g., "國泰世華"
  bankColor: string;
  icon: any; // Lucide icon
  bankUrl?: string;
}

export enum AppRoute {
  HOME = 'home',
  WALLET = 'wallet',
  ASSISTANT = 'assistant',
  INVEST = 'invest',
  PROFILE = 'profile'
}
