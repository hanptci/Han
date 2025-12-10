
import React, { useState } from 'react';
import { Search, PieChart, ArrowUpRight, Wallet, ExternalLink, Layers, PiggyBank, ArrowRight, RefreshCcw, Plane, ShieldCheck, ShoppingBag, Landmark, Mountain, Building2, CreditCard, TrendingUp } from 'lucide-react';
import { INVESTMENT_RECOMMENDATIONS, INVESTMENT_BRANDS } from '../constants';
import { ResponsiveContainer, PieChart as RePieChart, Pie, Cell, Tooltip } from 'recharts';

const Invest: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'guide' | 'portfolio'>('guide');

  const spendingData = [
    { name: '餐飲美食', value: 45, color: '#f59e0b' },
    { name: '生活用品', value: 30, color: '#10b981' },
    { name: '交通旅遊', value: 15, color: '#3b82f6' },
    { name: '其他', value: 10, color: '#9ca3af' },
  ];

  // Mapping recommendation IDs to Brand IDs for display
  const brandMapping: Record<string, string[]> = {
    'r1': ['b4', 'b6'], // Food: Uber Eats, Starbucks
    'r2': ['b1', 'b3'], // Living: Adidas, Walmart
    'r3': ['b2', 'b5'], // Online: Airbnb, Netflix
  };

  const piggyBanks = [
      { id: 1, label: '國泰世華', amount: 2450, total: 5000, color: 'text-green-600', bg: 'bg-green-100', bar: 'bg-green-500', icon: PiggyBank },
      { id: 2, label: '玉山銀行', amount: 1350, total: 3000, color: 'text-teal-600', bg: 'bg-teal-100', bar: 'bg-teal-500', icon: PiggyBank },
      { id: 3, label: '中國信託', amount: 4100, total: 8000, color: 'text-cyan-600', bg: 'bg-cyan-100', bar: 'bg-cyan-500', icon: PiggyBank },
      { id: 4, label: '台新銀行', amount: 850, total: 2000, color: 'text-rose-600', bg: 'bg-rose-100', bar: 'bg-rose-500', icon: PiggyBank },
  ];

  const totalAssets = piggyBanks.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="pb-32 min-h-screen">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 sticky top-0 z-40 backdrop-blur-md bg-white/5 border-b border-white/10 flex justify-between items-center">
         <h1 className="text-2xl font-bold text-gray-900 drop-shadow-sm">零錢投資</h1>
         <button className="p-2.5 text-gray-600 glass-panel rounded-full hover:bg-white/40 transition-colors shadow-sm">
            <Search size={20} />
         </button>
      </div>

      <div className="px-6 pt-6">
        
        {/* Total Assets - Big Piggy Card */}
        <div className="glass-card rounded-[2.5rem] p-8 mb-6 relative overflow-hidden group">
            <div className="relative z-10 flex justify-between items-center">
                <div>
                    <p className="text-sm font-bold text-gray-500 mb-1 flex items-center gap-2">
                        <PiggyBank size={16} className="text-brand-500" />
                        目前累積投資紅利金
                    </p>
                    <p className="text-4xl font-black text-gray-900 tracking-tight">
                        ${totalAssets.toLocaleString()}
                    </p>
                </div>
                <div className="bg-brand-100 p-4 rounded-full text-brand-600 shadow-inner group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp size={32} />
                </div>
            </div>
            
            {/* Visual Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-400/10 rounded-full blur-[80px] -mr-16 -mt-16 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-400/10 rounded-full blur-[60px] -ml-10 -mb-10 pointer-events-none"></div>
        </div>

        {/* Bank Breakdown Grid */}
        <h3 className="font-bold text-gray-900 mb-4 px-1 text-lg flex items-center gap-2">
            <PiggyBank size={20} className="text-brand-600" />
            累積存錢桶
        </h3>
        <div className="grid grid-cols-2 gap-4 mb-8">
            {piggyBanks.map((pig) => {
                const Icon = pig.icon;
                const percent = Math.min((pig.amount / pig.total) * 100, 100);
                return (
                    <div key={pig.id} className="glass-card rounded-[1.5rem] p-4 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                        <div className="flex justify-between items-start mb-3 relative z-10">
                            <div className={`p-2 rounded-xl ${pig.bg} ${pig.color} shadow-sm border border-white/50`}>
                                <Icon size={18} />
                            </div>
                            {/* Percentage Badge */}
                            <span className="text-[10px] font-bold text-gray-500 bg-white/50 px-2 py-0.5 rounded-full backdrop-blur-sm border border-white/30">
                                {percent.toFixed(0)}%
                            </span>
                        </div>
                        
                        <div className="relative z-10">
                             <p className="text-xs font-bold text-gray-500 mb-0.5">{pig.label}</p>
                             <p className="text-xl font-black text-gray-900">${pig.amount.toLocaleString()}</p>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-1.5 bg-gray-200/50 rounded-full mt-3 overflow-hidden shadow-inner">
                            <div className={`h-full rounded-full ${pig.bar}`} style={{width: `${percent}%`}}></div>
                        </div>

                        {/* Decorative Blob */}
                        <div className={`absolute -bottom-8 -right-8 w-24 h-24 ${pig.bg} rounded-full blur-2xl opacity-60 group-hover:opacity-80 transition-opacity`}></div>
                    </div>
                );
            })}
        </div>

        {/* Glass Tabs */}
        <div className="flex gap-1 mb-8 glass-panel p-1 rounded-full">
            <button 
                onClick={() => setActiveTab('guide')}
                className={`flex-1 py-2.5 rounded-full font-bold text-sm transition-all relative ${
                    activeTab === 'guide' ? 'text-brand-700 shadow-sm bg-white/80' : 'text-gray-500 hover:bg-white/20'
                }`}
            >
                投資資訊指南
            </button>
            <button 
                onClick={() => setActiveTab('portfolio')}
                className={`flex-1 py-2.5 rounded-full font-bold text-sm transition-all relative ${
                    activeTab === 'portfolio' ? 'text-brand-700 shadow-sm bg-white/80' : 'text-gray-500 hover:bg-white/20'
                }`}
            >
                我的投資組合
            </button>
        </div>

        {activeTab === 'guide' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* 1. Consumption Analysis - Glass Card */}
                <div className="glass-card rounded-[2rem] p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="bg-brand-100/50 p-2 rounded-xl text-brand-600 backdrop-blur-sm border border-brand-200/50">
                            <PieChart size={20} />
                        </div>
                        <h3 className="font-bold text-gray-900">消費行為分析</h3>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 relative filter drop-shadow-xl">
                            <ResponsiveContainer width="100%" height="100%">
                                <RePieChart>
                                    <Pie 
                                        data={spendingData} 
                                        innerRadius={25} 
                                        outerRadius={40} 
                                        paddingAngle={6} 
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {spendingData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </RePieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <span className="text-xs font-bold text-gray-500 bg-white/40 px-1 rounded backdrop-blur-sm">本月</span>
                            </div>
                        </div>
                        <div className="flex-1">
                            <p className="text-sm text-gray-800 leading-relaxed font-medium">
                                您本月在 <span className="font-bold text-amber-600 bg-amber-100/50 px-1.5 py-0.5 rounded border border-amber-200/50">餐飲美食</span> 類別消費最高 (45%)。
                                <br/>
                                <span className="text-xs text-gray-500 mt-2 block opacity-90">建議：投資您熟悉的品牌，將消費轉化為投資！</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* 2. Detailed Recommendations with Embedded Brands */}
                <div>
                    <h3 className="font-bold text-gray-900 mb-5 flex items-center gap-2 px-1 text-lg">
                        <ArrowUpRight className="text-brand-600" size={22} />
                        專屬投資推薦
                    </h3>
                    
                    <div className="grid grid-cols-1 gap-5">
                        {INVESTMENT_RECOMMENDATIONS.map((item) => {
                            const Icon = item.icon;
                            // Find brands related to this recommendation
                            const relatedBrandIds = brandMapping[item.id] || [];
                            const relatedBrands = INVESTMENT_BRANDS.filter(b => relatedBrandIds.includes(b.id));

                            return (
                                <div key={item.id} className="glass-card rounded-[2rem] p-5 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                                    <div className="flex justify-between items-start mb-4 relative z-10">
                                        <div className="flex items-center gap-4">
                                            <div className={`p-3.5 rounded-2xl text-white shadow-lg backdrop-blur-md border border-white/20`} style={{backgroundColor: item.bankColor}}>
                                                <Icon size={24} />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-900 text-lg">{item.title}</h4>
                                                <p className="text-xs text-gray-500 font-bold mt-0.5">{item.category}關聯</p>
                                            </div>
                                        </div>
                                        <span className={`text-[10px] px-3 py-1 rounded-full font-bold border backdrop-blur-md shadow-sm ${
                                            item.riskLevel === '保守' ? 'bg-green-100/40 text-green-700 border-green-200' :
                                            item.riskLevel === '穩健' ? 'bg-blue-100/40 text-blue-700 border-blue-200' :
                                            'bg-orange-100/40 text-orange-700 border-orange-200'
                                        }`}>
                                            {item.riskLevel}型
                                        </span>
                                    </div>
                                    
                                    <p className="text-sm text-gray-700 mb-6 leading-relaxed relative z-10 pl-1 font-medium">
                                        {item.description}
                                    </p>

                                    {/* Embedded Brand Blocks (Found Money Style) */}
                                    {relatedBrands.length > 0 && (
                                        <div className="mb-6 relative z-10">
                                            <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1">
                                                <Layers size={10} /> 您的相關消費
                                            </h5>
                                            <div className="grid grid-cols-2 gap-3">
                                                {relatedBrands.map(brand => (
                                                    <a 
                                                        key={brand.id}
                                                        href={brand.url || '#'}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="bg-white/40 border border-white/50 rounded-xl p-2.5 flex items-center gap-3 hover:bg-white/60 transition-colors shadow-sm"
                                                    >
                                                        <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-xl shrink-0">
                                                            {brand.logo}
                                                        </div>
                                                        <div className="overflow-hidden">
                                                            <p className="font-bold text-gray-900 text-xs truncate">{brand.name}</p>
                                                            <p className="text-[10px] text-brand-600 font-bold truncate">{brand.offer}</p>
                                                        </div>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Bank Link Button - Liquid Gradient */}
                                    <a 
                                        href={item.bankUrl || '#'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold text-white transition-all active:scale-[0.98] shadow-lg relative z-10 border-t border-white/30 hover:brightness-110"
                                        style={{
                                            background: `linear-gradient(135deg, ${item.bankColor}, ${item.bankColor}DD)`
                                        }}
                                    >
                                        <Wallet size={18} />
                                        連結{item.relatedBank}下單
                                        <ExternalLink size={14} className="opacity-70 ml-1" />
                                    </a>

                                    {/* Glass Highlight */}
                                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors"></div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        )}

        {activeTab === 'portfolio' && (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400 glass-card rounded-[2rem] mt-4 border-dashed border-2 border-white/40">
                <div className="bg-white/20 p-6 rounded-full mb-4 shadow-inner-light">
                    <Wallet size={48} className="text-brand-400 opacity-80" />
                </div>
                <p className="font-medium text-gray-600">尚未建立投資組合</p>
                <button 
                    onClick={() => setActiveTab('guide')}
                    className="mt-6 text-white bg-brand-500 px-8 py-3 rounded-full font-bold text-sm shadow-lg shadow-brand-500/30 hover:bg-brand-600 transition-colors border border-white/20"
                >
                    前往指南挑選標的
                </button>
            </div>
        )}

      </div>
    </div>
  );
};

export default Invest;
