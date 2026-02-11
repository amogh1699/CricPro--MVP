
import React from 'react';
import { UPCOMING_MATCH } from '../constants';

const MatchPrep: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500 pb-20">
      {/* Header Overlay */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1200" 
          className="w-full h-full object-cover brightness-[0.4] grayscale"
          alt="Stadium"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-rcb-dark via-transparent to-black/60"></div>
        <div className="absolute top-0 left-0 right-0 p-5 flex justify-between items-center">
          <i className="fas fa-chevron-left text-xs text-white"></i>
          <div className="text-center">
            <h1 className="text-sm font-header text-white italic tracking-widest uppercase">VS MUMBAI</h1>
            <p className="text-[8px] font-bold text-rcb-red uppercase tracking-[0.3em]">MATCH PREP: GAME 01</p>
          </div>
          <div className="flex space-x-3">
            <i className="fas fa-share-nodes text-xs text-white/60"></i>
            <i className="fas fa-download text-xs text-white/60"></i>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-0 right-0 px-6 text-center">
           <p className="text-[8px] font-bold text-rcb-gold tracking-[0.4em] mb-2">HOME GROUND ADVANTAGE</p>
           <h2 className="text-4xl font-header italic text-white uppercase tracking-tighter leading-none">Wankhede Stadium</h2>
           <div className="flex justify-center space-x-6 mt-4">
              <div className="flex items-center space-x-1.5 opacity-60">
                <i className="fas fa-sun text-[10px] text-rcb-gold"></i>
                <span className="text-[9px] font-black tracking-widest uppercase">CLEAR SKY</span>
              </div>
              <div className="flex items-center space-x-1.5 opacity-60">
                <i className="fas fa-chart-line text-[10px] text-rcb-red"></i>
                <span className="text-[9px] font-black tracking-widest uppercase">AVG: 185</span>
              </div>
              <div className="flex items-center space-x-1.5 opacity-60">
                <i className="fas fa-droplet text-[10px] text-blue-400"></i>
                <span className="text-[9px] font-black tracking-widest uppercase">DEW: L</span>
              </div>
           </div>
        </div>
      </div>

      <div className="px-6 -mt-4 relative z-10 space-y-8">
        {/* Insights Tabs */}
        <div className="flex bg-rcb-charcoal rounded-xl p-1">
          <button className="flex-1 py-2 rounded-lg bg-rcb-red/10 border border-rcb-red/20 text-rcb-red text-[10px] font-black uppercase tracking-widest italic">Batting Insights</button>
          <button className="flex-1 py-2 text-gray-500 text-[10px] font-black uppercase tracking-widest italic">Bowling Insights</button>
        </div>

        {/* Target Bowlers */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-1 h-3 bg-rcb-red"></div>
            <h3 className="text-[10px] font-header tracking-widest italic text-white uppercase">Target Bowlers</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: 'P. CHAWLA', type: 'LEG SPINNER', sr: 'SR vs RHD: 145.2', color: 'rcb-red' },
              { name: 'H. PANDYA', type: 'MEDIUM PACE', sr: 'ER (Death): 11.4', color: 'mi-blue' }
            ].map((b, i) => (
              <div key={i} className="bg-rcb-charcoal/50 border border-white/5 rounded-2xl p-4 space-y-2">
                <div className="flex justify-between items-start">
                  <p className="text-[7px] font-black text-gray-500 tracking-tighter uppercase">{b.type}</p>
                  <i className="fas fa-bullseye text-[8px] text-rcb-red"></i>
                </div>
                <p className="text-sm font-header text-white italic tracking-wide uppercase">{b.name}</p>
                <p className={`text-[8px] font-black uppercase tracking-tighter ${b.color === 'rcb-red' ? 'text-rcb-red' : 'text-mi-blue'}`}>{b.sr}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Field Scoring Gaps (Heatmap - Replicated from Image) */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-1 h-3 bg-rcb-red"></div>
            <h3 className="text-[10px] font-header tracking-widest italic text-white uppercase">FIELD SCORING GAPS</h3>
          </div>
          <div className="relative aspect-square w-full bg-[#121212] rounded-lg border border-white/5 overflow-hidden p-6 flex items-center justify-center">
            {/* Outer Boundary (Dashed) */}
            <div className="absolute inset-4 border border-dashed border-white/10 rounded-[2rem]"></div>
            
            {/* Inner Ring (Solid) */}
            <div className="relative w-4/5 h-4/5 border border-white/5 rounded-[1.5rem] flex items-center justify-center">
              
              {/* Central Pitch */}
              <div className="w-4 h-12 bg-white/20 rounded-sm"></div>

              {/* Red Scoring Zone (Left) */}
              <div className="absolute left-[-15%] top-[45%] w-10 h-10 bg-rcb-red/30 border border-rcb-red rounded-xl"></div>

              {/* Blue Scoring Zones (Top Right and Bottom Left) */}
              <div className="absolute right-[5%] top-[10%] w-14 h-14 bg-mi-blue/40 border border-mi-blue/40 rounded-2xl"></div>
              <div className="absolute left-[5%] bottom-[10%] w-14 h-14 bg-mi-blue/40 border border-mi-blue/40 rounded-2xl"></div>
            </div>

            {/* Label Overlay */}
            <div className="absolute bottom-4 right-4 text-right">
              <p className="text-[7px] font-black text-blue-500 uppercase tracking-widest mb-0.5">PRIMARY ZONE</p>
              <p className="text-[10px] font-black text-white uppercase tracking-tight">EXTRA COVER / POINT</p>
            </div>
          </div>
        </div>

        {/* Risk Assessment */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-1 h-3 bg-rcb-red"></div>
            <h3 className="text-[10px] font-header tracking-widest italic text-white uppercase">Risk Assessment</h3>
          </div>
          <div className="space-y-2">
            {[
              { label: 'POWERPLAY COLLAPSE', risk: 'HIGH RISK', color: 'text-rcb-red' },
              { label: 'MIDDLE OVER SR', risk: 'MODERATE', color: 'text-rcb-gold' },
              { label: 'DEATH FINISHES', risk: 'STABLE', color: 'text-blue-400' }
            ].map((r, i) => (
              <div key={i} className="bg-rcb-charcoal/30 border border-white/5 p-4 rounded-xl flex justify-between items-center">
                 <div className="flex items-center space-x-3">
                   <i className={`fas ${i === 0 ? 'fa-triangle-exclamation' : i === 1 ? 'fa-gauge-high' : 'fa-check'} text-[10px] ${r.color}`}></i>
                   <span className="text-[9px] font-black text-gray-300 tracking-widest uppercase">{r.label}</span>
                 </div>
                 <span className={`text-[8px] font-black uppercase tracking-tighter ${r.color}`}>{r.risk}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Practice Focus */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-1 h-3 bg-rcb-red"></div>
            <h3 className="text-[10px] font-header tracking-widest italic text-white uppercase">Practice Focus</h3>
          </div>
          <div className="space-y-3">
            <div className="bg-rcb-charcoal/50 border border-white/5 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-start space-x-4">
                 <i className="fas fa-bolt-lightning text-rcb-gold mt-1"></i>
                 <div>
                    <p className="text-[10px] font-header text-white italic uppercase tracking-wide">BUMRAH'S IN-SWINGER DRILLS</p>
                    <p className="text-[8px] font-bold text-gray-500 uppercase">BLOCK 10 MINS VS HIGH-SPEED BOWLING MACHINE</p>
                 </div>
              </div>
            </div>
            <div className="bg-rcb-charcoal/50 border border-white/5 p-4 rounded-2xl flex items-center justify-between opacity-60">
              <div className="flex items-start space-x-4">
                 <i className="fas fa-crosshairs text-blue-400 mt-1"></i>
                 <div>
                    <p className="text-[10px] font-header text-white italic uppercase tracking-wide">SWEEP EXECUTION VS SPIN</p>
                    <p className="text-[8px] font-bold text-gray-500 uppercase">SPECIFICALLY FOR CHAWLA'S LEG-BREAK VARIATIONS</p>
                 </div>
              </div>
            </div>
          </div>
        </div>

        <button className="w-full bg-rcb-red py-4 rounded-2xl flex items-center justify-center space-x-3 shadow-xl red-glow">
           <i className="fas fa-play text-[10px] text-white"></i>
           <span className="text-[11px] font-header text-white italic tracking-widest">START DRILLS</span>
        </button>
      </div>
    </div>
  );
};

export default MatchPrep;
