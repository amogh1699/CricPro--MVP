
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import MatchPrep from './pages/MatchPrep';
import PracticeLog from './pages/PracticeLog';
import NoticeBoard from './pages/NoticeBoard';
import Notifications from './pages/Notifications';

const Navigation = () => {
  const location = useLocation();
  const tabs = [
    { path: '/', label: 'COMMAND', icon: 'fa-microchip' },
    { path: '/performance', label: 'DATA', icon: 'fa-chart-simple' },
    { path: '/prep', label: 'DRILLS', icon: 'fa-crosshairs' },
    { path: '/notices', label: 'GEAR', icon: 'fa-sliders' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black/95 border-t border-white/5 flex justify-around items-center py-4 px-2 z-50">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path || (tab.path !== '/' && location.pathname.startsWith(tab.path));
        return (
          <Link
            key={tab.path}
            to={tab.path}
            className={`flex flex-col items-center space-y-1 transition-all duration-200 ${isActive ? 'text-rcb-red' : 'text-gray-600 hover:text-gray-400'}`}
          >
            <i className={`fas ${tab.icon} text-sm`}></i>
            <span className="text-[8px] font-bold tracking-widest">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-rcb-dark pb-24 max-w-md mx-auto relative antialiased border-x border-white/5">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/performance" element={<Profile />} />
          <Route path="/prep" element={<MatchPrep />} />
          <Route path="/log" element={<PracticeLog />} />
          <Route path="/notices" element={<NoticeBoard />} />
          <Route path="/notifications" element={<Notifications />} />
        </Routes>
        <Navigation />
      </div>
    </Router>
  );
};

export default App;
