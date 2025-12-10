
import React from 'react';
import { CreditCard as CardType } from '../types';
import { TrendingUp, CheckCircle2, X, Zap, ExternalLink } from 'lucide-react';
import CardVisual from './CardVisual';

interface AICardProps {
  card: CardType;
  merchantCategory: string;
  rewardRate: number;
  rewardAmount: number;
  investmentTarget: string;
  onClose: () => void;
  onConfirm: () => void;
}

const AICard: React.FC<AICardProps> = ({ 
  card, 
  merchantCategory, 
  rewardRate, 
  rewardAmount, 
  investmentTarget,
  onClose,
  onConfirm
}) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center px-4 pb-6 sm:pb-0 bg-black/20 backdrop-blur-sm animate-in fade-in duration-300">
      
      {/* Ultra Liquid Glass Popup */}
      <div className="relative w-full max-w-sm rounded-[2.5rem] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10 duration-500 border border-white/40 bg-white/20 backdrop-blur-2xl">
        
        {/* Holographic Glows */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-400/20 rounded-full blur-[60px] -mr-16 -mt-16 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-400/20 rounded-full blur-[60px] -ml-16 -mb-16 animate-pulse"></div>
        
        {/* Shine Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent pointer-events-none opacity-50"></div>

        <div className="p-7 relative z-10">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-black text-gray-900 flex items-center gap-2 drop-shadow-sm text-liquid">
              AI 即時消費推薦
            </h3>
            <button onClick={onClose} className="text-gray-600 hover:text-gray-900 p-2 bg-white/30 rounded-full backdrop-blur-md hover:bg-white/50 transition-colors border border-white/30">
              <X size={20} />
            </button>
          </div>

          <div className="flex gap-5 mb-6">
            {/* 3D Floating Card */}
            <div className="w-[110px] shrink-0 transform rotate-2 hover:rotate-0 transition-transform duration-500">
               <div className="shadow-2xl rounded-xl overflow-hidden border border-white/40 relative z-20">
                  <CardVisual card={card} compact />
               </div>
               <p className="text-center text-xs font-bold text-gray-800 mt-3 drop-shadow-sm">{card.name}</p>
            </div>

            {/* Recommendation Details */}
            <div className="flex-1 space-y-3">
              <p className="text-sm text-gray-800 leading-snug font-medium">
                偵測到<span className="font-bold text-gray-900 bg-white/40 px-1.5 py-0.5 rounded-md mx-1 border border-white/30">{merchantCategory}</span>
                <br/>推薦使用：
                <br/><span className="text-brand-700 font-extrabold text-lg">{card.bank} {card.name}</span>
              </p>
              
              <div className="glass-input rounded-2xl p-3.5 border border-white/50 shadow-inner bg-white/30">
                <p className="text-sm text-brand-800 font-bold mb-0.5">
                  本次消費享 <span className="text-2xl text-brand-600 font-black">{rewardRate}%</span>
                </p>
                <p className="text-xs text-brand-700 font-bold">
                  預計回饋 <span className="underline decoration-2 decoration-brand-400">${rewardAmount}</span>
                </p>
              </div>
            </div>
          </div>

          {/* New Action Button: Switch App/Benefit */}
          <button className="w-full bg-white/40 border border-white/50 text-gray-800 font-bold py-3 rounded-2xl mb-4 flex items-center justify-between px-4 hover:bg-white/60 transition-colors shadow-sm group">
             <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-gray-800 to-black text-white p-1.5 rounded-full shadow-md">
                   <Zap size={14} fill="currentColor" className="group-hover:animate-pulse" />
                </div>
                <span className="text-sm">前往 <span className="text-brand-700">{card.bank} App</span> 切換權益</span>
             </div>
             <ExternalLink size={16} className="text-gray-500 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Smart Link */}
          <div className="flex items-start gap-3 bg-white/30 rounded-2xl p-4 mb-6 border border-white/40 backdrop-blur-md shadow-sm">
             <div className="bg-accent-500 text-white p-2.5 rounded-xl shadow-lg shadow-accent-500/30">
                <TrendingUp size={20} />
             </div>
             <div>
                <p className="text-[10px] font-bold text-gray-500 mb-0.5 uppercase tracking-wider">Smart Link</p>
                <p className="text-sm text-gray-900 font-bold">
                   回饋金自動投入『{investmentTarget}』
                </p>
             </div>
          </div>

          {/* Liquid Action Button */}
          <button 
            onClick={onConfirm}
            className="w-full bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-bold py-4 rounded-2xl shadow-xl shadow-brand-500/40 active:scale-[0.98] transition-all flex items-center justify-center gap-2 border-t border-white/30 relative overflow-hidden group"
          >
            {/* Button Shine Animation */}
            <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 group-hover:animate-shimmer"></div>
            
            <CheckCircle2 size={20} />
            確認與儲存消費記錄
          </button>

        </div>
      </div>
    </div>
  );
};

export default AICard;
    