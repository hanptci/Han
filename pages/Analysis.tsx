import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { MOCK_TRANSACTIONS } from '../constants';
import { AlertTriangle, ArrowRight } from 'lucide-react';

const Analysis: React.FC = () => {
  // Aggregate data for visualization
  const totalActual = MOCK_TRANSACTIONS.reduce((acc, t) => acc + t.actualRewardAmount, 0);
  const totalPotential = MOCK_TRANSACTIONS.reduce((acc, t) => acc + t.potentialBestRewardAmount, 0);
  const lostAmount = totalPotential - totalActual;
  
  // PDF "Big Mac Index" equivalent: Large Fries (~65 NTD)
  const largeFriesCount = Math.floor(lostAmount / 65);

  const data = [
    {
      name: '實際獲得',
      amount: totalActual,
      color: '#22c55e',
    },
    {
      name: '本應獲得',
      amount: totalPotential,
      color: '#0ea5e9',
    },
  ];

  return (
    <div className="pb-24 px-4 pt-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">回饋分析</h1>

      {/* Hero Loss Card */}
      <div className="bg-white rounded-2xl shadow-md border-l-4 border-alert p-6 mb-8 relative overflow-hidden">
        <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h2 className="text-gray-500 text-sm font-medium">本月潛在損失</h2>
                    <div className="text-4xl font-extrabold text-alert mt-1 tracking-tight">
                        -{Math.floor(lostAmount)} <span className="text-lg text-gray-400 font-medium">元</span>
                    </div>
                </div>
                <div className="bg-alert/10 p-2 rounded-full">
                    <AlertTriangle className="text-alert" size={24} />
                </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3 border border-gray-100 flex items-center gap-3">
                <div className="text-2xl bg-white p-2 rounded-full shadow-sm">🍟</div>
                <p className="text-sm text-gray-600">
                    相當於少吃了 <strong className="text-gray-900 text-lg mx-1">{largeFriesCount}</strong> 份大薯
                    <br />
                    <span className="text-xs text-gray-400 mt-1 block">痛點：理性想省錢，感性覺得「沒差」</span>
                </p>
            </div>
        </div>
        {/* Background Pattern */}
        <div className="absolute right-0 top-0 w-32 h-32 bg-alert opacity-5 rounded-full blur-3xl -mr-10 -mt-10"></div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900">回饋差距</h3>
            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">Optimize</span>
        </div>
        
        <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={70} tick={{fontSize: 12, fontWeight: 500}} />
                    <Tooltip 
                        cursor={{fill: 'transparent'}}
                        contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} 
                    />
                    <Bar dataKey="amount" radius={[0, 4, 4, 0]} barSize={32}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
                若是使用正確卡片，回饋可提升 <span className="text-brand-600 font-bold text-lg">{(totalPotential/totalActual).toFixed(1)} 倍</span>
            </p>
        </div>
      </div>

      {/* Missed Opportunities List */}
      <h3 className="font-bold text-gray-900 mb-3 px-1">錯過的機會</h3>
      <div className="space-y-3">
        {MOCK_TRANSACTIONS.filter(t => t.potentialBestRewardAmount > t.actualRewardAmount).map((t) => (
            <div key={t.id} className="bg-white rounded-xl p-4 shadow-sm flex justify-between items-center border border-transparent hover:border-gray-200 transition-colors">
                <div>
                    <p className="font-bold text-gray-800">{t.merchant}</p>
                    <p className="text-xs text-gray-400">{t.date}</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-right">
                        <p className="text-xs text-gray-400 line-through decoration-alert decoration-2">${t.actualRewardAmount}</p>
                        <p className="text-brand-600 font-bold">+${t.potentialBestRewardAmount}</p>
                    </div>
                    <ArrowRight size={16} className="text-gray-300" />
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default Analysis;