
import { CreditCard, Transaction, InvestmentBrand, InvestmentRecommendation } from "./types";
import { Utensils, ShoppingCart, TrendingUp } from 'lucide-react';

export const MOCK_CARDS: CreditCard[] = [
  {
    id: 'c1',
    name: 'Cube Card',
    bank: '國泰世華',
    imageColor: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', // Darker elegant black/blue
    baseReward: 0.3,
    maxReward: 3.0,
    specialRules: '四大權益天天切換',
    tags: ['百貨', '旅遊', '餐飲'],
    points: 1500,
    pointsValue: 1500
  },
  {
    id: 'c2',
    name: 'U Bear',
    bank: '玉山銀行',
    imageColor: 'linear-gradient(135deg, #10b981 0%, #047857 100%)', // Emerald Green
    baseReward: 1.0,
    maxReward: 3.0,
    specialRules: '網購神卡 (上限200元)',
    tags: ['網購', '行動支付'],
    points: 320,
    pointsValue: 320
  },
  {
    id: 'c3',
    name: 'Line Pay Card',
    bank: '中國信託',
    imageColor: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)', // Line Green
    baseReward: 1.0,
    maxReward: 5.0,
    specialRules: '海外2.8% (扣手續費後1.3%)',
    tags: ['一般消費', 'Line Points'],
    points: 5500,
    pointsValue: 5500
  },
  {
    id: 'c4',
    name: '玫瑰 Giving',
    bank: '台新銀行',
    imageColor: 'linear-gradient(135deg, #f43f5e 0%, #9f1239 100%)', // Rose Red
    baseReward: 1.0,
    maxReward: 3.0,
    specialRules: '節假日3%',
    tags: ['假日', '海外'],
    points: 120,
    pointsValue: 120
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    merchant: '裕隆城 - 誠品生活',
    amount: 1200,
    date: '2023-10-24',
    cardUsedId: 'c2', // Used U Bear (1%)
    actualRewardAmount: 12, 
    potentialBestRewardAmount: 36, // Cube (3%)
    bestCardId: 'c1'
  },
  {
    id: 't2',
    merchant: 'Uber Eats',
    amount: 350,
    date: '2023-10-25',
    cardUsedId: 'c2', // U Bear (3%)
    actualRewardAmount: 10.5,
    potentialBestRewardAmount: 10.5,
    bestCardId: 'c2'
  },
  {
    id: 't3',
    merchant: '日本藥妝店',
    amount: 5000,
    date: '2023-10-20',
    cardUsedId: 'c3', // Line Pay (2.8% - 1.5% fee = 1.3%) = 65
    actualRewardAmount: 65,
    potentialBestRewardAmount: 150, // Rose Giving (3%) = 150
    bestCardId: 'c4'
  },
  {
    id: 't4',
    merchant: '摩斯漢堡',
    amount: 180,
    date: '2023-10-26',
    cardUsedId: 'c3', // Line Pay (1%)
    actualRewardAmount: 1.8,
    potentialBestRewardAmount: 5.4, // Cube (3%)
    bestCardId: 'c1'
  }
];

export const INVESTMENT_BRANDS: InvestmentBrand[] = [
  { 
    id: 'b1', 
    name: 'adidas', 
    offer: '消費回饋 1%', 
    logo: '👟', 
    bgColor: '#ffffff',
    relatedBank: '國泰世華',
    url: 'https://www.cathaybk.com.tw/cathaybk/'
  },
  { 
    id: 'b2', 
    name: 'Airbnb', 
    offer: '最高回饋 1.8%', 
    logo: '🏠', 
    bgColor: '#ffffff',
    relatedBank: '台新銀行',
    url: 'https://www.taishinbank.com.tw/'
  },
  { 
    id: 'b3', 
    name: 'Walmart', 
    offer: '消費回饋 1%', 
    logo: '🛒', 
    bgColor: '#ffffff',
    relatedBank: '玉山銀行',
    url: 'https://www.esunbank.com.tw/'
  },
  { 
    id: 'b4', 
    name: 'Uber Eats', 
    offer: '消費回饋 4%', 
    logo: '🍔', 
    bgColor: '#ffffff',
    relatedBank: '玉山銀行',
    url: 'https://www.esunbank.com.tw/'
  },
  { 
    id: 'b5', 
    name: 'Netflix', 
    offer: '消費回饋 2%', 
    logo: '🎬', 
    bgColor: '#ffffff',
    relatedBank: '中國信託',
    url: 'https://www.ctbcbank.com/'
  },
  { 
    id: 'b6', 
    name: 'Starbucks', 
    offer: '消費回饋 3%', 
    logo: '☕', 
    bgColor: '#ffffff',
    relatedBank: '國泰世華',
    url: 'https://www.cathaybk.com.tw/'
  },
];

export const INVESTMENT_RECOMMENDATIONS: InvestmentRecommendation[] = [
  {
    id: 'r1',
    title: '餐飲美食類股',
    category: '餐飲消費',
    description: '您本月餐飲消費佔比 45%。看好王品、瓦城等連鎖餐飲集團嗎？投資您常吃的品牌！',
    tags: ['王品', '瓦城', '抗通膨'],
    riskLevel: '穩健',
    relatedBank: '國泰世華', // Link to Cube Card bank
    bankColor: '#01a536', // Cathay Green
    icon: Utensils,
    bankUrl: 'https://www.cathaybk.com.tw/cathaybk/personal/investment/fund/'
  },
  {
    id: 'r2',
    title: '民生消費 ETF',
    category: '生活用品',
    description: '針對您在超市與量販店的高頻消費，推薦投資民生必需品相關 ETF。',
    tags: ['統一', '全家', '00878'],
    riskLevel: '保守',
    relatedBank: '玉山銀行', // Link to U Bear bank
    bankColor: '#009e96', // E.Sun Green
    icon: ShoppingCart,
    bankUrl: 'https://www.esunbank.com.tw/bank/personal/wealth/fund'
  },
  {
    id: 'r3',
    title: '科技成長基金',
    category: '網購消費',
    description: '您的網購頻率高，適合投資電子商務與科技成長型基金。',
    tags: ['momo', 'Amazon', '科技股'],
    riskLevel: '積極',
    relatedBank: '中國信託', // Link to CTBC bank
    bankColor: '#006c68', // CTBC Green
    icon: TrendingUp,
    bankUrl: 'https://www.ctbcbank.com/twrbo/zh_tw/inv_index.html'
  }
];
