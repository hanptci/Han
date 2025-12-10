
import React, { useState } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import { Home } from './pages/Home';
import Assistant from './pages/Assistant';
import Wallet from './pages/Wallet';
import Invest from './pages/Invest';
import Profile from './pages/Profile';
import BottomNav from './components/BottomNav';
import { AppRoute } from './types';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);

  const renderPage = () => {
    switch (currentRoute) {
      case AppRoute.HOME:
        return <Home 
          onGoToAssistant={() => setCurrentRoute(AppRoute.ASSISTANT)}
        />;
      case AppRoute.WALLET:
        return <Wallet />;
      case AppRoute.ASSISTANT:
        return <Assistant />;
      case AppRoute.INVEST:
        return <Invest />;
      case AppRoute.PROFILE:
        return <Profile />;
      default:
        return <Home 
          onGoToAssistant={() => setCurrentRoute(AppRoute.ASSISTANT)}
        />;
    }
  };

  return (
    <>
      {/* Global Liquid Background - Vibrant Aurora */}
      <div className="liquid-blobs">
        <div className="blob bg-cyan-400 w-96 h-96 top-0 -left-20 filter blur-[80px] animate-blob opacity-50"></div>
        <div className="blob bg-violet-400 w-96 h-96 top-20 -right-20 filter blur-[80px] animate-blob animation-delay-2000 opacity-50"></div>
        <div className="blob bg-fuchsia-400 w-96 h-96 -bottom-32 left-20 filter blur-[80px] animate-blob animation-delay-4000 opacity-50"></div>
      </div>

      <div className="antialiased text-gray-900 max-w-md mx-auto min-h-screen relative overflow-hidden">
          {renderPage()}
          <BottomNav currentRoute={currentRoute} onNavigate={setCurrentRoute} />
      </div>
    </>
  );
};

export default App;
