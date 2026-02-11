
import React, { useState } from 'react';

const PracticeLog: React.FC = () => {
  const [type, setType] = useState<'Batting' | 'Bowling' | 'Fitness'>('Batting');
  const [confidence, setConfidence] = useState(4);

  return (
    <div className="animate-in fade-in duration-500 p-6 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-start">
        <i className="fas fa-chevron-left text-xs text-white/40"></i>
        <div className="text-center">
          <h1 className="text-sm font-header text-white italic tracking-[0.2em] uppercase">Log Session</h1>
          <p className="text-[8px] font-bold text-gray-600 uppercase tracking-widest mt-1">TODAY, 4:30 PM</p>
        </div>
        <i className="fas fa-calendar-alt text-xs text-white/40"></i>
      </div>

      <div className="space-y-8">
        {/* Activity Type */}
        <div className="space-y-4">
          <p className="text-[10px] font-header text-gray-500 tracking-[0.2em] italic uppercase">Activity Type</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'Batting', icon: 'fa-bat-ball' },
              { id: 'Bowling', icon: 'fa-baseball' },
              { id: 'Fitness', icon: 'fa-dumbbell' }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setType(t.id as any)}
                className={`flex flex-col items-center justify-center py-6 rounded-2xl border transition-all ${
                  type === t.id ? 'bg-rcb-red/10 border-rcb-red text-rcb-red' : 'bg-rcb-charcoal/40 border-white/5 text-gray-600'
                }`}
              >
                <i className={`fas ${t.icon} text-lg mb-3`}></i>
                <span className="text-[8px] font-black uppercase tracking-widest">{t.id}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Duration */}
        <div className="space-y-4">
          <p className="text-[10px] font-header text-gray-500 tracking-[0.2em] italic uppercase">Duration (Mins)</p>
          <div className="flex items-center justify-between bg-rcb-charcoal/40 border border-white/5 rounded-2xl p-4">
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
               <i className="fas fa-minus"></i>
            </button>
            <div className="flex items-baseline space-x-2">
               <span className="text-4xl font-header text-rcb-red italic leading-none">45</span>
               <span className="text-[10px] font-header text-gray-500 italic uppercase">Min</span>
            </div>
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
               <i className="fas fa-plus"></i>
            </button>
          </div>
          <div className="flex justify-between space-x-2">
             {['15m', '30m', '60m', '90m'].map(m => (
               <button key={m} className="flex-1 py-2 bg-white/5 rounded-lg border border-white/5 text-[9px] font-bold text-gray-500">{m}</button>
             ))}
          </div>
        </div>

        {/* Confidence Rating */}
        <div className="space-y-4">
          <p className="text-[10px] font-header text-gray-500 tracking-[0.2em] italic uppercase">Confidence Rating</p>
          <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setConfidence(n)}
                className={`flex-1 py-4 rounded-xl border font-header italic text-sm transition-all ${
                  confidence === n ? 'bg-rcb-red border-rcb-red text-white' : 'bg-rcb-charcoal/40 border-white/5 text-gray-600'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <div className="flex justify-between px-1">
             <span className="text-[8px] font-bold text-gray-600 uppercase tracking-widest">LOW</span>
             <span className="text-[8px] font-bold text-gray-600 uppercase tracking-widest">HIGH</span>
          </div>
        </div>

        {/* Session Notes */}
        <div className="space-y-4">
          <p className="text-[10px] font-header text-gray-500 tracking-[0.2em] italic uppercase">Session Notes</p>
          <textarea 
            rows={4}
            className="w-full bg-rcb-charcoal/40 border border-white/5 rounded-2xl p-4 text-xs italic text-gray-400 focus:border-rcb-red outline-none resize-none"
            placeholder="How did it go? Technical focus, feelings, weather..."
          ></textarea>
        </div>

        <button className="w-full bg-rcb-red py-4 rounded-2xl flex items-center justify-center space-x-3 shadow-xl red-glow">
           <i className="fas fa-save text-[10px] text-white"></i>
           <span className="text-[11px] font-header text-white italic tracking-widest">SAVE LOG ENTRY</span>
        </button>
      </div>
    </div>
  );
};

export default PracticeLog;
