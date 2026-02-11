
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PLAYER_DATA, UPCOMING_MATCH } from '../constants';
import { GoogleGenAI } from "@google/genai";

const Dashboard: React.FC = () => {
  const [insight, setInsight] = useState("TACTICAL MESSAGE DEPLOYING...");

  useEffect(() => {
    const fetchInsight = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `Tactical advice for ${PLAYER_DATA.name} vs Mumbai at Wankhede. Debutant all-rounder. 12 words max.`
        });
        setInsight(response.text?.toUpperCase() || "FOCUS ON NATURAL SWING. WANKHEDE PITCH OFFERS EARLY BOUNCE.");
      } catch (err) {
        setInsight("FOCUS ON NATURAL SWING. WANKHEDE PITCH OFFERS EARLY BOUNCE.");
      }
    };
    fetchInsight();
  }, []);

  return (
    <div className="animate-in fade-in duration-500">
      {/* Pilot ID Header */}
      <div className="bg-[#0A0A0A] px-5 py-4 border-b border-white/5 flex justify-between items-center sticky top-0 z-10">
        <div>
          <p className="text-[9px] font-header text-blue-400 tracking-widest">COMMAND CENTER</p>
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 rounded-full bg-rcb-red animate-pulse"></div>
            <h1 className="text-xs font-header text-white tracking-wider">PILOT ID: {PLAYER_DATA.name.toUpperCase()}</h1>
          </div>
          <p className="text-[8px] font-bold text-rcb-gold tracking-tighter mt-0.5 opacity-80 uppercase">
            CLASS OF 2024 | DOMESTIC TO PRO
          </p>
        </div>
        <Link to="/notifications" className="p-2 bg-white/5 rounded-full">
          <i className="fas fa-bell text-xs text-white"></i>
        </Link>
      </div>

      <div className="p-5 space-y-6">
        {/* Live System Banner */}
        <div className="flex justify-center">
          <div className="bg-rcb-red/10 border border-rcb-red/20 px-4 py-1 rounded-full flex items-center space-x-2">
            <span className="w-1 h-1 rounded-full bg-rcb-red"></span>
            <span className="text-[9px] font-black tracking-widest text-rcb-red italic uppercase">LIVE SYSTEM</span>
          </div>
        </div>

        {/* Next Mission Deployment */}
        <div className="space-y-4">
          <p className="text-center text-[10px] font-header text-gray-500 tracking-[0.3em]">NEXT MISSION DEPLOYMENT</p>
          <div className="flex items-center justify-between px-4">
            <div className="text-center">
              <p className="text-2xl font-header text-rcb-red italic">BLR</p>
              <p className="text-[8px] font-bold text-gray-600 uppercase">Challengers</p>
            </div>
            <p className="text-xs font-header text-white italic">VS</p>
            <div className="text-center">
              <p className="text-2xl font-header text-mi-blue italic">MUM</p>
              <p className="text-[8px] font-bold text-gray-600 uppercase">Indians</p>
            </div>
          </div>

          {/* Countdown Grid */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: '02', unit: 'DAYS' },
              { val: '14', unit: 'HOURS' },
              { val: '35', unit: 'MINUTES' }
            ].map((t, i) => (
              <div key={i} className="bg-rcb-charcoal border border-white/5 rounded-xl p-3 text-center">
                <p className="text-2xl font-header text-white italic leading-none">{t.val}</p>
                <p className="text-[8px] font-black text-gray-500 tracking-tighter mt-1">{t.unit}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-[9px] font-bold text-gray-500 uppercase tracking-widest">Wankhede Stadium, Mumbai</p>
        </div>

        {/* Telemetry Sections */}
        <div className="space-y-4">
          {/* Batting Telemetry */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <i className="fas fa-bat-ball text-rcb-red text-[10px]"></i>
              <h3 className="text-[10px] font-header text-white tracking-widest italic">BATTING TELEMETRY</h3>
            </div>
            <div className="bg-rcb-charcoal/50 border border-white/5 rounded-2xl p-4 space-y-4">
              <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">CAMP PRACTICE MATCH</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[8px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">LG AVG</p>
                  <div className="flex items-baseline space-x-2">
                    <p className="text-xl font-header text-rcb-red italic">48.5</p>
                    <span className="text-[8px] font-bold text-green-500">+1.2%</span>
                  </div>
                </div>
                <div>
                  <p className="text-[8px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">STRIKE RATE</p>
                  <div className="flex items-baseline space-x-2">
                    <p className="text-xl font-header text-white italic">142.0</p>
                    <span className="text-[8px] font-bold text-green-500">+1.5%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bowling Metrics */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <i className="fas fa-baseball text-rcb-red text-[10px]"></i>
              <h3 className="text-[10px] font-header text-white tracking-widest italic">BOWLING METRICS</h3>
            </div>
            <div className="bg-rcb-charcoal/50 border border-white/5 rounded-2xl p-4 space-y-4">
              <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">CAMP PRACTICE MATCH</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[8px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">TOTAL WKTS</p>
                  <p className="text-xl font-header text-rcb-red italic">12</p>
                </div>
                <div>
                  <p className="text-[8px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">ECONOMY</p>
                  <div className="flex items-baseline space-x-2">
                    <p className="text-xl font-header text-white italic">7.2</p>
                    <span className="text-[8px] font-bold text-white/20">A.B</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Strategic Insight */}
        <div className="bg-rcb-red/5 border border-rcb-red/20 rounded-2xl p-5 space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <i className="fas fa-microchip text-4xl text-rcb-red"></i>
          </div>
          <div className="flex items-center space-x-2">
            <i className="fas fa-brain text-rcb-red text-[10px]"></i>
            <h4 className="text-[9px] font-header text-rcb-red tracking-widest italic">AI STRATEGIC INSIGHT</h4>
          </div>
          <p className="text-xs font-header text-white leading-relaxed italic uppercase tracking-tight">
            Tactical Message: <span className="text-gray-400">{insight}</span>
          </p>
          <div className="pt-2 border-t border-white/5 flex justify-between items-center">
            <p className="text-[7px] font-bold text-gray-600 uppercase tracking-widest">INTELLIGENCE SOURCE: NEXUS CORE</p>
            <i className="fas fa-chevron-right text-[8px] text-gray-600"></i>
          </div>
        </div>

        {/* Primary CTAs */}
        <div className="flex space-x-3 pt-4">
          <Link to="/prep" className="flex-1 bg-rcb-red py-4 rounded-xl flex flex-col items-center justify-center space-y-1 shadow-lg red-glow">
            <i className="fas fa-shield-halved text-sm text-white"></i>
            <span className="text-[9px] font-header text-white italic tracking-widest">PREPARE FOR DEBUT</span>
          </Link>
          <Link to="/log" className="flex-1 bg-rcb-charcoal border border-white/10 py-4 rounded-xl flex flex-col items-center justify-center space-y-1">
            <i className="fas fa-pen-to-square text-sm text-rcb-red"></i>
            <span className="text-[9px] font-header text-white italic tracking-widest">LOG TRAINING</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
