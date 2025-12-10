
import React from 'react';
import { User, Settings, CreditCard, Bell, Shield, LogOut, ChevronRight, Receipt, Zap, Globe, Ticket } from 'lucide-react';

const Profile: React.FC = () => {
  const menuItems = [
    { icon: CreditCard, label: '我的卡片管理', desc: '已綁定 4 張信用卡' },
    { icon: Bell, label: '通知設定', desc: '每日省錢提醒' },
    { icon: Shield, label: '隱私與安全', desc: 'Face ID 已啟用' },
  ];

  const carriers = [
    { name: '信用卡', icon: CreditCard, connected: true, color: 'text-blue-500', bg: 'bg-blue-100' },
    { name: '悠遊卡', icon: Ticket, connected: true, color: 'text-orange-500', bg: 'bg-orange-100' },
    { name: '一卡通', icon: Ticket, connected: false, color: 'text-gray-400', bg: 'bg-gray-100' },
    { name: 'iCash 2.0', icon:  CreditCard, connected: true, color: 'text-red-500', bg: 'bg-red-100' },
    { name: '公共事業', icon: Zap, connected: false, color: 'text-gray-400', bg: 'bg-gray-100' },
    { name: '跨境電商', icon: Globe, connected: false, color: 'text-gray-400', bg: 'bg-gray-100' },
  ];

  return (
    <div className="pb-32 min-h-screen">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 backdrop-blur-md bg-white/5 sticky top-0 z-40 border-b border-white/10">
         <h1 className="text-2xl font-bold text-gray-900 drop-shadow-sm">個人</h1>
      </div>

      <div className="px-6 pt-6">
        
        {/* User Card - Premium Dark Frosted Glass */}
        <div className="rounded-[2.5rem] p-8 text-white shadow-2xl mb-8 flex items-center gap-6 relative overflow-hidden bg-gray-900/80 backdrop-blur-2xl border border-white/10">
            <div className="w-20 h-20 rounded-full p-0.5 bg-gradient-to-tr from-brand-300 to-purple-400 shadow-glow">
                <div className="w-full h-full bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-3xl font-bold text-white border border-white/20">
                    K
                </div>
            </div>
            <div className="relative z-10">
                <h2 className="text-2xl font-bold tracking-tight mb-1">Kai-Neng 楷能</h2>
                <p className="text-gray-300 text-sm font-medium">高雄 / 台北通勤族</p>
                <div className="flex gap-2 mt-4">
                    <span className="text-[10px] bg-brand-400/20 border border-brand-400/40 px-3 py-1 rounded-full backdrop-blur-md text-brand-200 font-bold uppercase tracking-wider shadow-sm">
                        Lv.3 省錢達人
                    </span>
                </div>
            </div>
            
            {/* Liquid Decoration inside card */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/20 rounded-full blur-[50px] -mr-20 -mt-20 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/20 rounded-full blur-[40px] -ml-10 -mb-10"></div>
        </div>

        {/* Stats Row - Glass Blocks */}
        <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="glass-card p-5 rounded-[2rem] text-center hover:-translate-y-1 transition-transform border-t-2 border-t-brand-200/50">
                <p className="text-gray-500 text-xs mb-1 font-bold uppercase tracking-widest">本月已省下</p>
                <p className="text-3xl font-black text-brand-600 drop-shadow-sm">$1,250</p>
            </div>
            <div className="glass-card p-5 rounded-[2rem] text-center hover:-translate-y-1 transition-transform border-t-2 border-t-alert/30">
                <p className="text-gray-500 text-xs mb-1 font-bold uppercase tracking-widest">避開地雷</p>
                <p className="text-3xl font-black text-alert drop-shadow-sm">3 次</p>
            </div>
        </div>

        {/* Carrier Integration Section - NEW */}
        <div className="glass-card rounded-[2rem] p-6 mb-8 relative overflow-hidden">
             {/* Header */}
             <div className="flex justify-between items-center mb-2 relative z-10">
                <h3 className="font-bold text-gray-900 flex items-center gap-2 text-lg">
                    <div className="bg-blue-100 p-1.5 rounded-lg text-blue-600">
                        <Receipt size={20} />
                    </div>
                    載具歸戶
                </h3>
                <span className="text-[10px] bg-brand-100 text-brand-700 px-3 py-1 rounded-full font-bold border border-brand-200">
                    已連結 3 項
                </span>
            </div>

            <p className="text-xs text-gray-500 mb-6 leading-relaxed font-medium relative z-10">
                讓載具從<span className="font-bold text-gray-700 mx-0.5">「存發票」</span>進化成<span className="font-bold text-brand-600 mx-0.5">「財務洞察」</span>的入口，AI 自動分析您的消費版圖。
            </p>

            <div className="grid grid-cols-3 gap-3 relative z-10">
                {carriers.map((carrier, idx) => {
                    const Icon = carrier.icon;
                    return (
                        <div key={idx} className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all ${
                            carrier.connected 
                                ? 'bg-white/60 border-brand-100 shadow-sm' 
                                : 'bg-gray-50/50 border-transparent opacity-60 grayscale hover:grayscale-0'
                        }`}>
                            <div className={`p-2.5 rounded-full mb-2 ${carrier.connected ? carrier.bg : 'bg-gray-200'}`}>
                                <Icon size={20} className={carrier.connected ? carrier.color : 'text-gray-500'} />
                            </div>
                            <span className="text-[10px] font-bold text-gray-700">{carrier.name}</span>
                            {carrier.connected && (
                                <span className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full border border-white"></span>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Background Blob */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-400/10 rounded-full blur-2xl"></div>
        </div>

        {/* Menu - Ultra Glass List */}
        <div className="glass-card rounded-[2rem] overflow-hidden shadow-glass divide-y divide-white/20">
            {menuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                    <div key={index} className="flex items-center justify-between p-5 hover:bg-white/20 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-5">
                            <div className="bg-white/40 p-3 rounded-2xl text-gray-600 group-hover:text-brand-600 group-hover:bg-brand-50/50 transition-colors shadow-sm backdrop-blur-sm">
                                <Icon size={22} />
                            </div>
                            <div>
                                <p className="font-bold text-gray-800 text-sm group-hover:text-brand-700 transition-colors">{item.label}</p>
                                <p className="text-xs text-gray-500 font-medium">{item.desc}</p>
                            </div>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-brand-100/50 transition-colors">
                            <ChevronRight size={18} className="text-gray-400 group-hover:text-brand-500" />
                        </div>
                    </div>
                );
            })}
        </div>

        <button className="w-full mt-8 flex items-center justify-center gap-2 text-gray-500 hover:text-alert py-4 text-sm font-bold transition-colors glass-input rounded-2xl hover:bg-white/50">
            <LogOut size={18} />
            登出帳號
        </button>

      </div>
    </div>
  );
};

export default Profile;
