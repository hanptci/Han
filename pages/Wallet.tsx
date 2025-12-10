
import React, { useState } from 'react';
import { Utensils, Car, ShoppingBag, ChevronRight, X, ShoppingCart, Target, CreditCard, Banknote, AlertCircle, AlertTriangle, ShieldCheck, PieChart, Edit2, Check, Zap, Sparkles, ChevronLeft, Calendar, Coffee, Gamepad2, Receipt, Wand2, Loader2, ArrowRight } from 'lucide-react';
import { ResponsiveContainer, PieChart as RePieChart, Pie, Cell, Tooltip } from 'recharts';

const Wallet: React.FC = () => {
  const [spendingGoal, setSpendingGoal] = useState(1500);
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [tempGoal, setTempGoal] = useState(spendingGoal.toString());

  // AI Quick Add State
  const [quickAddText, setQuickAddText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [quickAddResult, setQuickAddResult] = useState<{
      merchant: string;
      amount: number;
      category: string;
      suggestedCard: string;
      reward: string;
  } | null>(null);

  // New Data for Donut Chart based on screenshot style
  const expenseData = [
    { name: '餐飲美食', value: 450, color: '#f43f5e', icon: Utensils }, // Pink/Red
    { name: '交通運輸', value: 200, color: '#f97316', icon: Car }, // Orange
    { name: '購物消費', value: 300, color: '#eab308', icon: ShoppingBag }, // Yellow
    { name: '娛樂休閒', value: 150, color: '#10b981', icon: Gamepad2 }, // Emerald
    { name: '生活帳單', value: 100, color: '#0ea5e9', icon: Receipt }, // Sky
  ];

  const totalExpense = expenseData.reduce((acc, cur) => acc + cur.value, 0);
  const currentSpending = totalExpense;
  const goalPercentage = (currentSpending / spendingGoal) * 100;
  
  const handleSaveGoal = () => {
      const val = parseInt(tempGoal);
      if (!isNaN(val) && val > 0) {
          setSpendingGoal(val);
      }
      setIsEditingGoal(false);
  };

  const handleQuickAdd = () => {
      if (!quickAddText.trim()) return;
      setIsAnalyzing(true);
      setQuickAddResult(null);

      // Simulate AI Analysis
      setTimeout(() => {
          setIsAnalyzing(false);
          // Mock logic based on keywords
          let res = {
              merchant: '未知商家',
              amount: 0,
              category: '其他',
              suggestedCard: 'Cube 卡',
              reward: '0.3%'
          };

          const text = quickAddText.toLowerCase();
          const amountMatch = text.match(/\d+/);
          const amount = amountMatch ? parseInt(amountMatch[0]) : 0;

          if (text.includes('mos') || text.includes('摩斯') || text.includes('dinner') || text.includes('lunch')) {
              res = { merchant: '摩斯漢堡', amount: amount || 200, category: '餐飲美食', suggestedCard: 'Cube 卡 (樂饗購)', reward: '3%' };
          } else if (text.includes('uber') || text.includes('taxi')) {
              res = { merchant: 'Uber', amount: amount || 300, category: '交通運輸', suggestedCard: 'Cube 卡 (趣旅行)', reward: '3%' };
          } else if (text.includes('uniqlo') || text.includes('clothes')) {
              res = { merchant: 'Uniqlo', amount: amount || 1500, category: '購物消費', suggestedCard: 'Cube 卡 (樂饗購)', reward: '3%' };
          } else {
               res = { merchant: text.replace(/\d+/g, '').trim(), amount: amount, category: '一般消費', suggestedCard: 'Line Pay 卡', reward: '1%' };
          }
          setQuickAddResult(res);
      }, 1500);
  };

  // Determine Status
  let statusColor = 'from-brand-400 to-brand-600'; // Default Green/Teal
  let statusTextColor = 'text-brand-600';
  let statusBgColor = 'bg-brand-200';
  let StatusIcon = ShieldCheck;
  let statusMessage = "預算控制良好";

  if (goalPercentage >= 100) {
    statusColor = 'from-red-500 to-red-600';
    statusTextColor = 'text-alert';
    statusBgColor = 'bg-red-100';
    StatusIcon = AlertCircle;
    statusMessage = "已超出預算上限";
  } else if (goalPercentage >= 80) {
    statusColor = 'from-amber-400 to-amber-500';
    statusTextColor = 'text-amber-600';
    statusBgColor = 'bg-amber-100';
    StatusIcon = AlertTriangle;
    statusMessage = "接近預算邊緣";
  }

  return (
    <div className="pb-32 min-h-screen">
      {/* Glass Header */}
      <div className="px-6 pt-12 pb-4 sticky top-0 z-40 backdrop-blur-md bg-white/5 border-b border-white/10">
         <h1 className="text-2xl font-bold text-gray-900 drop-shadow-sm">信用卡</h1>
      </div>

      <div className="pt-6 space-y-8">

        {/* AI Quick Bookkeeping Section */}
        <div className="px-6">
            <h3 className="font-bold text-gray-900 mb-4 text-lg px-1 flex items-center gap-2">
                <Sparkles size={18} className="text-brand-500" />
                AI 快速記帳
            </h3>
            
            <div className="glass-card rounded-[2rem] p-1.5 flex items-center gap-2 mb-4 relative z-20">
                <div className="flex-1">
                    <input 
                        type="text" 
                        value={quickAddText}
                        onChange={(e) => setQuickAddText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleQuickAdd()}
                        placeholder="輸入消費 (例: 摩斯漢堡 200)"
                        className="w-full bg-transparent border-none focus:ring-0 text-sm font-medium text-gray-800 placeholder-gray-400 px-4 py-3"
                    />
                </div>
                <button 
                    onClick={handleQuickAdd}
                    disabled={isAnalyzing || !quickAddText}
                    className="bg-brand-500 text-white p-3 rounded-xl shadow-lg shadow-brand-500/30 hover:bg-brand-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isAnalyzing ? <Loader2 size={20} className="animate-spin" /> : <Wand2 size={20} />}
                </button>
            </div>

            {/* Analysis Result Card */}
            {quickAddResult && (
                <div className="glass-card rounded-[2rem] p-5 animate-in slide-in-from-top-4 duration-500 border-l-4 border-l-brand-500">
                    <div className="flex justify-between items-start mb-3">
                        <div>
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">AI 辨識結果</p>
                            <h4 className="font-black text-xl text-gray-900">{quickAddResult.merchant}</h4>
                        </div>
                        <span className="text-2xl font-black text-brand-600">${quickAddResult.amount}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md font-bold border border-gray-200">
                            {quickAddResult.category}
                        </span>
                        <ArrowRight size={12} className="text-gray-300" />
                        <span className="text-[10px] bg-brand-100 text-brand-700 px-2 py-0.5 rounded-md font-bold border border-brand-200">
                            自動歸帳
                        </span>
                    </div>

                    <div className="bg-white/40 rounded-xl p-3 border border-white/50 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <CreditCard size={18} className="text-brand-600" />
                            <div>
                                <p className="text-xs text-gray-500 font-bold">建議卡別</p>
                                <p className="text-sm font-bold text-gray-800">{quickAddResult.suggestedCard}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="block text-sm font-black text-brand-600">+{quickAddResult.reward}</span>
                            <span className="text-[10px] text-gray-400 font-bold">預計回饋</span>
                        </div>
                    </div>
                    
                    <div className="mt-3 flex gap-2">
                        <button 
                            onClick={() => { setQuickAddText(''); setQuickAddResult(null); }}
                            className="flex-1 bg-brand-600 text-white py-2 rounded-lg text-xs font-bold shadow-md hover:bg-brand-700 transition-colors"
                        >
                            確認並記帳
                        </button>
                        <button 
                             onClick={() => setQuickAddResult(null)}
                             className="px-3 py-2 rounded-lg text-xs font-bold text-gray-500 hover:bg-gray-100 transition-colors"
                        >
                            取消
                        </button>
                    </div>
                </div>
            )}
        </div>
        
        {/* Monthly Spending Goal - Interactive */}
        <div className="px-6">
            <h3 className="font-bold text-gray-900 mb-4 text-lg px-1">本月消費儀表板</h3>
            <div className="glass-card rounded-[2rem] p-6 relative overflow-hidden">
                {/* Background Glow based on status */}
                <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] -mr-20 -mt-20 opacity-20 pointer-events-none ${
                    goalPercentage >= 100 ? 'bg-red-500' : goalPercentage >= 80 ? 'bg-amber-500' : 'bg-brand-500'
                }`}></div>

                <div className="flex justify-between items-center mb-6 relative z-10">
                    <div className="flex items-center gap-3 text-gray-600">
                        <div className={`p-2 rounded-xl ${statusBgColor} ${statusTextColor} shadow-sm border border-white/50`}>
                             <Target size={20} />
                        </div>
                        <div>
                            <span className="font-bold text-sm block text-gray-500">目標上限</span>
                            
                            {isEditingGoal ? (
                                <div className="flex items-center gap-2 mt-1">
                                    <input 
                                        type="number" 
                                        value={tempGoal}
                                        onChange={(e) => setTempGoal(e.target.value)}
                                        className="w-24 bg-white/50 border border-brand-300 rounded-lg px-2 py-1 text-xl font-black text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
                                        autoFocus
                                    />
                                    <button onClick={handleSaveGoal} className="bg-brand-500 text-white p-1 rounded-full shadow-lg">
                                        <Check size={16} />
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2 mt-1 group cursor-pointer" onClick={() => setIsEditingGoal(true)}>
                                    <span className="font-black text-xl text-gray-900 border-b border-transparent group-hover:border-gray-300 transition-colors">
                                        ${spendingGoal.toLocaleString()}
                                    </span>
                                    <Edit2 size={14} className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            )}
                        </div>
                    </div>
                    <div className={`flex flex-col items-end ${statusTextColor}`}>
                        <StatusIcon size={24} className="mb-1 drop-shadow-sm" />
                        <span className="text-[10px] font-bold bg-white/40 px-2 py-0.5 rounded-full backdrop-blur-md border border-white/40">
                            {statusMessage}
                        </span>
                    </div>
                </div>
                
                <div className="relative pt-1 z-10">
                    <div className="flex mb-2 items-center justify-between">
                        <div>
                            <span className={`text-xs font-bold inline-block py-1 px-2 uppercase rounded-lg ${statusTextColor} bg-white/40 backdrop-blur-md border border-white/30`}>
                                目前支出
                            </span>
                        </div>
                        <div className="text-right">
                            <span className={`text-lg font-black inline-block ${statusTextColor}`}>
                                {Math.round(goalPercentage)}%
                            </span>
                        </div>
                    </div>
                    <div className="overflow-hidden h-4 mb-4 text-xs flex rounded-full bg-gray-100/50 shadow-inner border border-white/30">
                        <div style={{ width: `${Math.min(goalPercentage, 100)}%` }} className={`shadow-lg flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r ${statusColor} transition-all duration-1000 ease-out relative`}>
                            {/* Shimmer effect */}
                            <div className="absolute top-0 left-0 w-full h-full bg-white/20 animate-pulse"></div>
                        </div>
                    </div>
                </div>
                
                <div className="flex justify-between items-center text-xs font-medium border-t border-white/30 pt-4 mt-2">
                    <span className="text-gray-500">已消費 <strong className="text-gray-900">${currentSpending.toLocaleString()}</strong></span>
                    <span className="text-gray-500">剩餘 <strong className={`${goalPercentage >= 100 ? 'text-alert' : 'text-brand-600'}`}>${Math.max(spendingGoal - currentSpending, 0).toLocaleString()}</strong></span>
                </div>
            </div>
        </div>

        {/* Expenditure Analysis (Donut Chart) - Redesigned */}
        <div className="px-6">
            <h3 className="font-bold text-gray-900 mb-4 text-lg px-1">消費分析</h3>
            <div className="glass-card rounded-[2rem] overflow-hidden relative">
                
                {/* Date Header */}
                <div className="bg-white/40 border-b border-white/30 p-4 flex justify-between items-center backdrop-blur-md">
                     <button className="p-1 rounded-full hover:bg-white/50 text-gray-500"><ChevronLeft size={20} /></button>
                     <div className="font-bold text-gray-800 text-lg flex items-center gap-2">
                        2025年 12月
                     </div>
                     <button className="p-1 rounded-full hover:bg-white/50 text-gray-500"><ChevronRight size={20} /></button>
                </div>

                <div className="p-6">
                    {/* Donut Chart */}
                    <div className="h-64 w-full relative mb-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <RePieChart>
                                <Pie 
                                    data={expenseData} 
                                    innerRadius={70} 
                                    outerRadius={100} 
                                    paddingAngle={3} 
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {expenseData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} style={{filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.1))'}} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{borderRadius: '12px', border: 'none', background: 'rgba(255,255,255,0.8)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} 
                                />
                            </RePieChart>
                        </ResponsiveContainer>
                        {/* Center Text */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">總支出</span>
                            <span className="text-3xl font-black text-gray-800">${totalExpense.toLocaleString()}</span>
                        </div>
                    </div>

                    {/* Grid Legend */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        {expenseData.map((item, index) => {
                            const percent = ((item.value / totalExpense) * 100).toFixed(1);
                            return (
                                <div key={index} className="flex items-center justify-between p-2 rounded-xl hover:bg-white/30 transition-colors">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-md shadow-sm" style={{backgroundColor: item.color}}></div>
                                        <span className="text-sm font-bold text-gray-700">{item.name}</span>
                                    </div>
                                    <span className="text-sm font-bold text-gray-900">{percent}%</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Expenditure Details List */}
                <div className="border-t border-white/30 bg-white/20">
                    <div className="p-4 flex justify-between items-center border-b border-white/20">
                        <h4 className="font-bold text-gray-800">支出明細</h4>
                        <button className="text-xs text-brand-600 font-bold bg-white/40 px-2 py-1 rounded-lg">查看全部</button>
                    </div>
                    <div className="divide-y divide-white/20">
                        {expenseData.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div key={index} className="p-4 flex items-center justify-between hover:bg-white/40 transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2.5 rounded-full text-white shadow-sm group-hover:scale-110 transition-transform" style={{backgroundColor: item.color}}>
                                            <Icon size={18} />
                                        </div>
                                        <span className="font-bold text-gray-800">{item.name}</span>
                                    </div>
                                    <span className="font-black text-gray-900">${item.value.toLocaleString()}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </div>

        {/* Best Recommendations - Enhanced Redesign */}
        <div className="px-6 pt-4">
            <h3 className="font-bold text-gray-900 mb-4 text-lg px-1 flex items-center gap-2">
                <Sparkles size={18} className="text-amber-500" />
                最佳使用推薦
            </h3>
            
            <div className="space-y-4">
                {/* Card 1: Dining - Enhanced */}
                <div className="glass-card rounded-[2rem] p-1 relative overflow-hidden group cursor-pointer transition-transform duration-300 hover:-translate-y-1">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-white/40 to-purple-50/50 opacity-100"></div>
                    <div className="relative p-5 z-10">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-gray-900 text-white flex items-center justify-center shadow-lg shadow-gray-900/30 group-hover:scale-105 transition-transform">
                                    <Utensils size={24} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h4 className="font-black text-gray-900 text-lg">餐飲：黑卡</h4>
                                        <span className="bg-gray-100 text-gray-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-gray-200">
                                            Cube
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-500 font-medium">王品、瓦城、Uber Eats...</p>
                                </div>
                            </div>
                            
                            <div className="text-right">
                                <span className="block text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-brand-600 to-brand-800 drop-shadow-sm">5%</span>
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">回饋</span>
                            </div>
                        </div>
                        
                        {/* Action Bar */}
                        <div className="mt-4 pt-3 border-t border-gray-200/30 flex justify-between items-center">
                            <span className="text-xs font-bold text-gray-700 flex items-center gap-1.5 bg-white/40 px-2 py-1 rounded-lg">
                                <Zap size={12} className="fill-amber-400 text-amber-400" />
                                立即切換權益
                            </span>
                            <div className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center text-gray-400 group-hover:text-brand-600 group-hover:bg-brand-50 transition-colors">
                                <ChevronRight size={18} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 2: Transport - Enhanced */}
                <div className="glass-card rounded-[2rem] p-1 relative overflow-hidden group cursor-pointer transition-transform duration-300 hover:-translate-y-1">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-white/40 to-teal-50/50 opacity-100"></div>
                     <div className="relative p-5 z-10">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/30 group-hover:scale-105 transition-transform">
                                    <Car size={24} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h4 className="font-black text-gray-900 text-lg">交通：綠卡</h4>
                                        <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                                            Cube
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-500 font-medium">高鐵、Uber、加油...</p>
                                </div>
                            </div>
                            
                            <div className="text-right">
                                <span className="block text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-emerald-500 to-emerald-700 drop-shadow-sm">3%</span>
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">回饋</span>
                            </div>
                        </div>

                        {/* Action Bar */}
                         <div className="mt-4 pt-3 border-t border-gray-200/30 flex justify-between items-center">
                            <span className="text-xs font-bold text-gray-700 flex items-center gap-1.5 bg-white/40 px-2 py-1 rounded-lg">
                                <Zap size={12} className="fill-amber-400 text-amber-400" />
                                綁定行動支付
                            </span>
                            <div className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center text-gray-400 group-hover:text-emerald-600 group-hover:bg-emerald-50 transition-colors">
                                <ChevronRight size={18} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Wallet;
