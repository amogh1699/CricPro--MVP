
import React from 'react';

const Notifications: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500 p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-sm font-header text-white italic tracking-[0.2em] uppercase">Alerts</h1>
           <p className="text-[8px] font-bold text-rcb-red tracking-widest uppercase">4 UNREAD NOTIFICATIONS</p>
        </div>
        <button className="text-[9px] font-black text-gray-500 uppercase tracking-widest italic">MARK ALL AS READ</button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-white/5 pb-4">
         {['ALL', 'PRACTICE', 'MATCHES', 'FITNESS'].map((t, i) => (
           <button key={t} className={`flex-1 py-1.5 rounded-lg text-[8px] font-black tracking-widest uppercase italic ${i === 0 ? 'bg-rcb-red/10 text-rcb-red border border-rcb-red/20' : 'text-gray-500'}`}>
              {t}
           </button>
         ))}
      </div>

      {/* Notification List */}
      <div className="space-y-6">
        {/* Urgent Alert */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
             <p className="text-[7px] font-black text-rcb-red tracking-widest uppercase flex items-center">
               <span className="w-1 h-1 rounded-full bg-rcb-red mr-1.5"></span> URGENT ALERT
             </p>
             <span className="text-[7px] font-bold text-gray-600">JUST NOW</span>
          </div>
          <div className="bg-rcb-charcoal border border-white/5 p-5 rounded-2xl space-y-4">
             <div>
               <h3 className="text-sm font-header text-white italic uppercase tracking-wide">Match Countdown</h3>
               <p className="text-[10px] text-gray-400 mt-1 italic">Match starting soon. Prepare your kit and check tactical notes.</p>
             </div>
             
             <div className="flex justify-center space-x-4 py-2">
                <div className="text-center">
                   <p className="text-xl font-header text-white italic">02</p>
                   <p className="text-[7px] text-gray-600 font-bold uppercase">H</p>
                </div>
                <div className="text-center">
                   <p className="text-xl font-header text-white italic">45</p>
                   <p className="text-[7px] text-gray-600 font-bold uppercase">M</p>
                </div>
                <div className="text-center">
                   <p className="text-xl font-header text-white italic">12</p>
                   <p className="text-[7px] text-gray-600 font-bold uppercase">S</p>
                </div>
             </div>

             <button className="w-full bg-rcb-red py-3 rounded-xl text-[10px] font-header text-white italic tracking-widest uppercase">
                MATCH CENTER →
             </button>
          </div>
        </div>

        {/* Practice Reminder */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
             <p className="text-[7px] font-black text-gray-500 tracking-widest uppercase">PRACTICE</p>
             <span className="text-[7px] font-bold text-gray-600">15M AGO</span>
          </div>
          <div className="bg-rcb-charcoal/40 border border-white/5 p-5 rounded-2xl flex items-start space-x-4">
             <div className="w-10 h-10 rounded-xl bg-rcb-red/5 border border-rcb-red/10 flex items-center justify-center flex-shrink-0">
                <i className="fas fa-cricket-bat-ball text-rcb-red text-sm"></i>
             </div>
             <div className="flex-1 space-y-1">
                <h3 className="text-xs font-header text-white italic uppercase tracking-wide">Morning Drills Reminder</h3>
                <p className="text-[10px] text-gray-500 leading-snug italic">Session starts in 15 mins at Pitch 4. Focus on high-intensity...</p>
                <p className="text-[9px] font-black text-rcb-red italic tracking-widest pt-1 uppercase">VIEW TRAINING PLAN →</p>
             </div>
          </div>
        </div>

        {/* Fitness Alert */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
             <p className="text-[7px] font-black text-gray-500 tracking-widest uppercase">FITNESS</p>
             <span className="text-[7px] font-bold text-gray-600">1H AGO</span>
          </div>
          <div className="bg-rcb-charcoal/40 border border-white/5 p-5 rounded-2xl flex items-start space-x-4">
             <div className="w-10 h-10 rounded-xl bg-rcb-gold/5 border border-rcb-gold/10 flex items-center justify-center flex-shrink-0">
                <i className="fas fa-heart-pulse text-rcb-gold text-sm"></i>
             </div>
             <div className="flex-1 space-y-1">
                <h3 className="text-xs font-header text-white italic uppercase tracking-wide">Recovery Nudge</h3>
                <p className="text-[10px] text-gray-500 leading-snug italic">Recovery session missed. Log your resting heart rate and hydration levels now.</p>
                <div className="pt-2">
                   <button className="bg-white/5 border border-white/10 px-4 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest text-gray-400">OPEN FITNESS TRACKER</button>
                </div>
             </div>
          </div>
        </div>

        {/* Insights Alert */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
             <p className="text-[7px] font-black text-gray-500 tracking-widest uppercase">INSIGHTS</p>
             <span className="text-[7px] font-bold text-gray-600">4H AGO</span>
          </div>
          <div className="bg-rcb-charcoal/40 border border-white/5 p-5 rounded-2xl flex items-start space-x-4">
             <div className="w-10 h-10 rounded-xl bg-blue-400/5 border border-blue-400/10 flex items-center justify-center flex-shrink-0">
                <i className="fas fa-chart-pie text-blue-400 text-sm"></i>
             </div>
             <div className="flex-1 space-y-1">
                <h3 className="text-xs font-header text-white italic uppercase tracking-wide">New Performance Analysis</h3>
                <p className="text-[10px] text-gray-500 leading-snug italic">Deep-dive analysis available for your last sprint session. Acceleration metrics have improved by 4%.</p>
                <div className="pt-2">
                   <button className="bg-white/5 border border-white/10 px-4 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest text-gray-400">VIEW ANALYTICS</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
