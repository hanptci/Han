
import React, { useState } from 'react';
import { MOCK_TRANSACTIONS, MOCK_CARDS } from '../constants';
import { Sparkles, AlertTriangle, Lightbulb, Zap, Coins, Wallet as WalletIcon, Share2, Upload, X } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import CardVisual from '../components/CardVisual';
import { CreditCard } from '../types';

interface HomeProps {
  onGoToAssistant: () => void;
}

export const Home: React.FC<HomeProps> = ({ onGoToAssistant }) => {
  const [benefitCard, setBenefitCard] = useState<CreditCard | null>(null);

  const totalActual = MOCK_TRANSACTIONS.reduce((acc, t) => acc + t.actualRewardAmount, 0);
  const totalPotential = MOCK_TRANSACTIONS.reduce((acc, t) => acc + t.potentialBestRewardAmount, 0);
  const lostAmount = totalPotential - totalActual;
  const largeFriesCount = Math.floor(lostAmount / 55);

  const data = [
    { name: '實際', amount: totalActual, color: '#22c55e' },
    { name: '應得', amount: totalPotential, color: '#0ea5e9' },
  ];

  // Time based greeting logic
  const hour = new Date().getHours();
  let greeting = '早安';
  if (hour >= 11 && hour < 18) greeting = '午安';
  else if (hour >= 18 || hour < 5) greeting = '晚安';

  return (
    <div className="pb-32 min-h-screen">
      
      {/* Benefit Details Modal */}
      {benefitCard && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setBenefitCard(null)}>
           <div className="w-full max-w-xs bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl overflow-hidden border border-white/50 relative animate-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
              
              {/* Header */}
              <div className="relative h-32 w-full p-6 flex flex-col justify-end overflow-hidden">
                 <div className="absolute inset-0 opacity-100" style={{background: benefitCard.imageColor}}></div>
                 {/* Texture */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                 
                 <div className="relative z-10 text-white">
                    <p className="text-xs font-bold opacity-90 mb-0.5 flex items-center gap-1">
                        <WalletIcon size={12} /> {benefitCard.bank}
                    </p>
                    <h3 className="text-2xl font-black tracking-tight">{benefitCard.name}</h3>
                 </div>

                 <button onClick={() => setBenefitCard(null)} className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-colors z-20">
                    <X size={18} />
                 </button>
              </div>

              <div className="p-6 space-y-6">
                 {/* Stats */}
                 <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-center">
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">一般回饋</p>
                        <p className="text-2xl font-black text-gray-800">{benefitCard.baseReward}%</p>
                    </div>
                    <div className="bg-brand-50 p-3 rounded-2xl border border-brand-100 text-center">
                        <p className="text-[10px] text-brand-400 font-bold uppercase tracking-wider mb-1">最高回饋</p>
                        <p className="text-2xl font-black text-brand-600">{benefitCard.maxReward}%</p>
                    </div>
                 </div>

                 {/* Rules */}
                 <div>
                    <h4 className="font-bold text-gray-900 mb-3 text-sm flex items-center gap-2">
                        <Sparkles size={16} className="text-amber-500" /> 權益亮點
                    </h4>
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-sm text-gray-600 font-medium leading-relaxed">
                        {benefitCard.specialRules}
                    </div>
                 </div>

                 {/* Tags */}
                 <div>
                    <h4 className="font-bold text-gray-900 mb-3 text-sm">適用通路</h4>
                    <div className="flex flex-wrap gap-2">
                        {benefitCard.tags.map(tag => (
                            <span key={tag} className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-xs font-bold border border-gray-200">
                                {tag}
                            </span>
                        ))}
                    </div>
                 </div>
              </div>
              
           </div>
        </div>
      )}
      
      {/* Top Header - Glass & Logo */}
      <div className="px-6 pt-12 pb-4 sticky top-0 z-40 flex justify-between items-center backdrop-blur-xl bg-white/5 border-b border-white/20">
        <div className="flex items-center gap-3">
            {/* Premium Liquid Glass Logo - Static Squircle */}
            <div className="w-10 h-10 relative">
                {/* 1. Base Gradient Squircle */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-400 to-brand-600 rounded-[14px] shadow-lg border border-white/40"></div>
                
                {/* 2. Inner Glow */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-700/50 to-transparent rounded-[14px]"></div>
                
                {/* 3. Glass Overlay */}
                <div className="absolute inset-[1px] bg-gradient-to-b from-white/40 to-transparent rounded-[13px] backdrop-blur-[1px]"></div>
                
                {/* 4. Top Shine */}
                <div className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-white/80 blur-[1px]"></div>

                {/* 5. Center Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                     <WalletIcon size={20} className="text-white drop-shadow-md relative z-10" strokeWidth={2.5} />
                </div>
                
                {/* 6. Detail: Zap Badge */}
                <div className="absolute -top-1.5 -right-1.5 bg-gradient-to-br from-amber-300 to-amber-500 rounded-full p-0.5 border-2 border-white shadow-sm z-20">
                    <Zap size={10} fill="white" className="text-white" />
                </div>
            </div>
            
            {/* Single Line Text */}
            <h1 className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-brand-700 tracking-tight drop-shadow-sm font-sans">PickaPAY</span>
                <span className="text-lg font-bold text-gray-500 tracking-wide">匹卡配</span>
            </h1>
        </div>
        
        <button onClick={onGoToAssistant} className="glass-panel text-brand-600 p-2.5 rounded-full hover:bg-white/40 transition-colors relative shadow-inner-light group">
            <div className="absolute inset-0 bg-brand-200 rounded-full opacity-0 group-hover:opacity-20 transition-opacity"></div>
            <Sparkles size={20} className="fill-brand-100 relative z-10" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-alert rounded-full border-2 border-white/50 shadow-sm animate-pulse z-20"></span>
        </button>
      </div>

      <div className="px-6 pt-6 space-y-8">

        {/* Dynamic Greeting Section */}
        <div>
            <h2 className="text-3xl font-black text-gray-800 tracking-tight mb-1">
                {greeting}，<span className="text-brand-600">楷能</span>
            </h2>
            <p className="text-gray-500 font-medium text-sm flex items-center gap-1">
                <Sparkles size={14} className="text-amber-400 fill-amber-400" />
                今天讓 PickaPay 幫你省錢！
            </p>
        </div>
        
        {/* User Card Management - Horizontal Scroll */}
        <div>
            <div className="flex justify-between items-end mb-4 px-1">
                <h3 className="font-bold text-gray-800 text-lg drop-shadow-sm">我的卡片</h3>
                <span className="text-xs text-gray-600 font-bold bg-white/30 border border-white/40 px-2 py-1 rounded-lg backdrop-blur-sm">共 {MOCK_CARDS.length} 張</span>
            </div>
            
            <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar snap-x snap-mandatory -mx-6 px-6">
                {MOCK_CARDS.map((card) => (
                    <div key={card.id} className="snap-center shrink-0 w-[85%] sm:w-[300px] flex flex-col gap-3 group">
                        {/* Visual Card */}
                        <div className="shadow-2xl shadow-brand-900/10 rounded-2xl transition-transform duration-500 group-hover:scale-[1.02] border border-white/20">
                            <CardVisual card={card} />
                        </div>
                        
                        {/* Points Panel - Ultra Transparent */}
                        <div className="glass-card rounded-2xl p-3 flex items-center justify-between h-[76px]">
                            <div className="flex flex-col items-center justify-center flex-1 border-r border-gray-400/20 pr-2">
                                <span className="text-[10px] text-gray-500 flex items-center gap-1 mb-0.5 font-bold uppercase tracking-wider">
                                    <Coins size={10} className="text-amber-500 fill-amber-500" /> 累積點數
                                </span>
                                <span className="text-lg font-extrabold text-gray-800">{card.points?.toLocaleString()} P</span>
                            </div>
                            <div className="flex flex-col items-center justify-center flex-1 pl-2">
                                <button 
                                    onClick={() => setBenefitCard(card)}
                                    className="w-full py-2.5 rounded-xl bg-white/40 border border-white/50 shadow-sm text-xs font-bold text-gray-600 hover:text-brand-600 hover:bg-white/60 transition-all flex items-center justify-center gap-1 group/btn"
                                >
                                    了解本卡權益
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                <div className="w-2 shrink-0"></div>
            </div>
        </div>

        {/* "Fries Index" Loss Card - Hero Glass */}
        <div className="glass-card rounded-[2rem] p-6 relative overflow-hidden group hover:bg-white/40 transition-colors duration-500">
            {/* Top Shine */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-50"></div>

            <div className="flex justify-between items-start mb-6 relative z-10">
                <div>
                    <h2 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">本月潛在損失</h2>
                    <div className="text-5xl font-black text-alert tracking-tighter drop-shadow-sm">
                        -{Math.floor(lostAmount)} <span className="text-xl text-gray-400 font-bold">元</span>
                    </div>
                </div>
                <div className="glass-panel p-3 rounded-2xl text-alert shadow-inner-light">
                    <AlertTriangle size={24} fill="currentColor" className="text-alert/20" />
                    <AlertTriangle size={24} className="absolute top-3 left-3" />
                </div>
            </div>
            
            <div className="bg-white/40 rounded-2xl p-4 border border-white/50 flex items-center gap-4 backdrop-blur-md relative z-10 transition-transform group-hover:translate-x-1 shadow-sm">
                <div className="text-4xl bg-gradient-to-br from-white to-gray-50 p-3 rounded-full shadow-lg border border-white/60">🍟</div>
                <div>
                    <p className="text-sm text-gray-800 font-bold leading-relaxed">
                        相當於少吃了 <strong className="text-gray-900 text-lg border-b-2 border-brand-300 px-1">{largeFriesCount}</strong> 份大薯
                    </p>
                    <p className="text-[10px] text-gray-500 mt-1 font-medium">
                        核心矛盾：理性想省錢，感性覺得「沒差」
                    </p>
                </div>
            </div>
            
            {/* Liquid decorative blob inside card */}
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-alert/10 rounded-full blur-[60px] group-hover:bg-alert/20 transition-colors duration-700"></div>
        </div>

        {/* Chart Card */}
        <div className="glass-card rounded-[2rem] p-6">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-900">回饋差距分析</h3>
                <span className="text-[10px] bg-brand-500/10 text-brand-700 px-3 py-1 rounded-full font-bold border border-brand-500/20 backdrop-blur-sm uppercase tracking-wide">
                    Optimize
                </span>
            </div>
            
            <div className="h-32 w-full mb-4">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={40} tick={{fontSize: 12, fontWeight: 700, fill: '#475569'}} />
                        <Tooltip 
                            cursor={{fill: 'rgba(255,255,255,0.1)'}}
                            contentStyle={{borderRadius: '16px', border: '1px solid rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.1)'}} 
                        />
                        <Bar dataKey="amount" radius={[0, 8, 8, 0]} barSize={20}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} style={{filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.1))'}} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <p className="text-center text-sm text-gray-700 font-medium bg-white/40 py-3 rounded-xl border border-white/50 backdrop-blur-sm">
                若使用正確卡片，回饋可提升 <span className="text-brand-600 font-black text-lg">{(totalPotential/totalActual).toFixed(1)} 倍</span>
            </p>
        </div>

        {/* Daily Scenario Tips */}
        <div>
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 px-1 text-lg">
                <Lightbulb size={20} className="text-amber-500 fill-amber-500" />
                今日省錢情境
            </h3>
            <div className="space-y-4">
                <div className="glass-card rounded-2xl p-5 flex gap-4 items-start hover:bg-white/40 transition-all cursor-pointer border-l-4 border-l-amber-400 group">
                    <div className="bg-amber-100/80 p-2.5 rounded-xl text-amber-500 shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                        <Zap size={18} fill="currentColor" />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800 text-sm mb-1">摩斯漢堡地雷</h4>
                        <p className="text-xs text-gray-600 leading-relaxed font-medium">
                            現場刷 Line Pay 屬於「一般消費」而非網購！建議改用 Cube 卡切換「樂饗購」權益享 3%。
                        </p>
                    </div>
                </div>

                <div className="glass-card rounded-2xl p-5 flex gap-4 items-start hover:bg-white/40 transition-all cursor-pointer border-l-4 border-l-blue-400 group">
                    <div className="bg-blue-100/80 p-2.5 rounded-xl text-blue-500 shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                        <Zap size={18} fill="currentColor" />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800 text-sm mb-1">裕隆城樓層陷阱</h4>
                        <p className="text-xs text-gray-600 leading-relaxed font-medium">
                            注意！4樓以下才算誠品生活，5樓以上是商場。不要刷錯樓層導致回饋歸零喔！
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Share Your Experience - NEW */}
        <div className="pb-8">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 px-1 text-lg mt-8">
                <Share2 size={20} className="text-brand-500" />
                上傳自身經驗
            </h3>
            
            <div className="glass-card rounded-[2rem] p-6 relative overflow-hidden">
                <p className="text-sm text-gray-600 mb-4 font-medium">
                    發現了新的省錢密技或是踩到了地雷？分享給 PickaPAY 社群，幫助更多人！
                </p>
                
                <textarea 
                    className="w-full bg-white/40 border border-white/50 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 placeholder-gray-400 mb-4 text-gray-800 font-medium"
                    placeholder="描述您的經驗... (例如：這家店刷 Line Pay 居然沒有回饋！)"
                    rows={3}
                ></textarea>
                
                <div className="flex gap-3">
                    <button className="flex-1 bg-white/40 border border-white/50 text-gray-600 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-white/60 transition-colors">
                        <Upload size={18} />
                        上傳證明
                    </button>
                    <button className="flex-1 bg-brand-600 text-white py-3 rounded-xl text-sm font-bold shadow-lg shadow-brand-500/30 hover:bg-brand-700 transition-colors">
                        送出分享
                    </button>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};
