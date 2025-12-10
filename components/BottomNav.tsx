import React from 'react';
import { Home, CreditCard, TrendingUp, User, Sparkles } from 'lucide-react';
import { AppRoute } from '../types';

interface BottomNavProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentRoute, onNavigate }) => {
  const navItems = [
    { id: AppRoute.HOME, icon: Home, label: '首頁' },
    { id: AppRoute.WALLET, icon: CreditCard, label: '信用卡' },
    { id: AppRoute.ASSISTANT, icon: Sparkles, label: 'AI助理', isFloating: true },
    { id: AppRoute.INVEST, icon: TrendingUp, label: '投資' },
    { id: AppRoute.PROFILE, icon: User, label: '個人' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none pb-6 px-4">
        
        {/* Floating AI Button (Positioned absolutely relative to the viewport bottom) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
            <button
                onClick={() => onNavigate(AppRoute.ASSISTANT)}
                className={`w-18 h-18 rounded-full flex flex-col items-center justify-center shadow-glow transition-all duration-300 hover:-translate-y-1 active:scale-95 border border-white/60 backdrop-blur-md relative overflow-hidden group ${
                    currentRoute === AppRoute.ASSISTANT 
                    ? 'bg-gradient-to-b from-brand-400 to-brand-600 scale-110' 
                    : 'bg-gradient-to-b from-white/90 to-white/40'
                }`}
                style={{ width: '4.5rem', height: '4.5rem' }} // Explicit sizing
            >
                {/* Shine effect */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/80 to-transparent rounded-full opacity-60"></div>
                
                <Sparkles 
                    size={24} 
                    className={`relative z-10 drop-shadow-sm transition-colors mb-0.5 ${
                        currentRoute === AppRoute.ASSISTANT ? 'text-white animate-pulse' : 'text-brand-600'
                    }`} 
                    fill={currentRoute === AppRoute.ASSISTANT ? "currentColor" : "none"}
                />
                <span className={`text-[10px] font-bold leading-none relative z-10 ${
                     currentRoute === AppRoute.ASSISTANT ? 'text-white' : 'text-brand-800'
                }`}>AI助理</span>
            </button>
        </div>

        {/* Glass Dock Bar */}
        <div className="glass-panel rounded-[2rem] h-20 w-full max-w-sm mx-auto shadow-2xl pointer-events-auto bg-white/10 border border-white/40 backdrop-blur-2xl relative z-40">
            <div className="grid grid-cols-5 h-full items-end pb-2">
                {navItems.map((item) => {
                    if (item.isFloating) {
                        return <div key={item.id} className="w-full" />; // Empty placeholder for center
                    }

                    const Icon = item.icon;
                    const isActive = currentRoute === item.id;
                    return (
                        <div key={item.id} className="flex justify-center h-full">
                            <button
                                onClick={() => onNavigate(item.id)}
                                className={`flex flex-col items-center justify-center w-full h-full transition-all duration-300 group`}
                            >
                                <div className={`relative p-1.5 transition-all duration-300 rounded-xl mb-0.5 ${
                                    isActive ? '-translate-y-1' : ''
                                }`}>
                                    <Icon 
                                        size={22} 
                                        strokeWidth={isActive ? 2.5 : 2}
                                        className={`filter drop-shadow-sm transition-colors ${
                                            isActive ? 'text-brand-600 fill-brand-100/50' : 'text-gray-500 group-hover:text-gray-700'
                                        }`}
                                    />
                                    {isActive && (
                                        <span className="absolute -top-1 right-0 w-1.5 h-1.5 bg-brand-500 rounded-full shadow-[0_0_8px_rgba(20,184,166,0.8)]"></span>
                                    )}
                                </div>
                                <span className={`text-[10px] font-bold transition-all leading-none ${
                                    isActive ? 'text-brand-700 opacity-100 scale-105' : 'text-gray-500 opacity-100'
                                }`}>
                                    {item.label}
                                </span>
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    </div>
  );
};

export default BottomNav;