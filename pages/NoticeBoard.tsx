
import React from 'react';

const NoticeBoard: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500 p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex items-center space-x-2">
           <i className="fas fa-bullhorn text-rcb-red text-xs"></i>
           <h1 className="text-sm font-header text-white italic tracking-[0.2em] uppercase">Team Board</h1>
        </div>
        <i className="fas fa-bell text-xs text-white/40"></i>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2">
         {['ALL', 'MATCHES', 'TRAINING'].map((t, i) => (
           <button key={t} className={`px-4 py-1.5 rounded-full text-[9px] font-black tracking-widest uppercase italic border ${i === 0 ? 'bg-rcb-red border-rcb-red text-white' : 'bg-rcb-charcoal border-white/5 text-gray-500'}`}>
              {t}
           </button>
         ))}
      </div>

      {/* Pinned Announcements */}
      <div className="space-y-4">
        <p className="text-[8px] font-bold text-gray-500 tracking-[0.4em] uppercase">PINNED ANNOUNCEMENTS</p>
        <div className="bg-rcb-charcoal/80 border-l-2 border-rcb-red p-5 rounded-r-2xl space-y-3">
          <div className="flex items-center space-x-2">
             <span className="text-[7px] font-black bg-rcb-red text-white px-1.5 py-0.5 rounded italic">MANDATORY</span>
             <span className="text-[7px] font-black bg-white/5 text-gray-500 px-1.5 py-0.5 rounded">FIXED</span>
          </div>
          <h3 className="text-sm font-header text-white italic uppercase tracking-wide">Pre-Match Tactical Briefing - Sunday</h3>
          <p className="text-[10px] text-gray-400 leading-relaxed italic">Attendance is compulsory for all active squad members. 14:00 SHARP in Room 4A. Full travel kit required.</p>
          <div className="flex items-center space-x-4 pt-2">
             <div className="flex items-center space-x-1 opacity-40">
                <i className="fas fa-clock text-[8px]"></i>
                <span className="text-[8px] font-bold uppercase">14:00 TODAY</span>
             </div>
             <div className="flex items-center space-x-1 opacity-40">
                <i className="fas fa-location-dot text-[8px]"></i>
                <span className="text-[8px] font-bold uppercase">MEETING ROOM 4A</span>
             </div>
          </div>
        </div>
      </div>

      {/* Recent Notices */}
      <div className="space-y-4 pt-4">
        <div className="flex justify-between items-center">
           <p className="text-[8px] font-bold text-gray-500 tracking-[0.4em] uppercase">RECENT NOTICES</p>
           <span className="text-[7px] text-gray-600 font-bold">Last updated: 2m ago</span>
        </div>
        
        <div className="space-y-3">
          {[
            { tag: 'RECOVERY', title: 'RECOVERY SESSION UPDATE', content: 'Tomorrow\'s recovery session moved to 10:30 AM at the Hydrotherapy Center. Bring swimwear and team tracksuits.', time: 'STAFF • 42M AGO' },
            { tag: 'MATCH', title: 'MATCH VENUE CHANGE', content: 'Away game against North City relocated to the Regional Stadium due to pitch conditions at the original venue.', time: 'URGENT • 2H AGO', color: 'bg-rcb-red/10' },
            { tag: 'STAFF', title: 'DIETARY GUIDELINES - GW22', content: 'Carbohydrate loading phase starts tonight. Refer to individual nutrition plans for dinner portions.', time: 'PERFORMANCE CHEF • 5H AGO' }
          ].map((n, i) => (
            <div key={i} className={`bg-rcb-charcoal/40 border border-white/5 p-5 rounded-2xl space-y-3 ${n.color || ''}`}>
              <div className="flex items-center justify-between">
                 <span className="text-[7px] font-black border border-white/10 text-gray-500 px-1.5 py-0.5 rounded uppercase">{n.tag}</span>
                 <span className="text-[7px] font-bold text-gray-600 uppercase tracking-tighter">{n.time}</span>
              </div>
              <h4 className="text-xs font-header text-white italic uppercase tracking-wide">{n.title}</h4>
              <p className="text-[10px] text-gray-500 leading-snug italic">{n.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NoticeBoard;
