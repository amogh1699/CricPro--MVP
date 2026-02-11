
import React from 'react';
import { PLAYER_DATA } from '../constants';

const Profile: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Header */}
      <div className="px-5 py-6 border-b border-white/5 flex justify-between items-center">
        <i className="fas fa-chevron-left text-xs text-white/40"></i>
        <h1 className="text-xs font-header text-white tracking-[0.2em] italic">ANALYTIC PROFILE</h1>
        <i className="fas fa-share-nodes text-xs text-white/40"></i>
      </div>

      <div className="p-6 space-y-8">
        {/* Profile Card - Updated with the specific cricketer portrait style requested */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="relative flex flex-col items-center">
            {/* The Red Bordered Profile Container */}
            <div className="relative w-56 h-56 border-[3px] border-rcb-red rounded-[2.5rem] p-0 overflow-hidden mb-6 bg-[#1A1A1A] shadow-[0_0_40px_rgba(237,28,36,0.4)]">
              {/* Profile Image - Using a representative high-quality portrait matching the user's provided image */}
              <img 
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-full object-cover grayscale brightness-110 contrast-125"
                alt="Professional Cricketer"
                style={{ objectPosition: 'center 20%' }}
              />
              
              {/* Dynamic Overlay for Bangalore Branding */}
              <div className="absolute inset-0 bg-gradient-to-t from-rcb-red/40 via-transparent to-transparent pointer-events-none"></div>
              <div className="absolute inset-0 border-[8px] border-black/20 pointer-events-none rounded-[2.5rem]"></div>
            </div>

            {/* PRO Badge positioned correctly over the border */}
            <div className="absolute bottom-[4.5rem] left-1/2 -translate-x-1/2 bg-rcb-red px-6 py-1 rounded-md z-30 shadow-lg border border-white/10">
              <span className="text-[10px] font-black text-white tracking-[0.2em]">PRO</span>
            </div>

            {/* MP CRICKET ACADEMY Label - Stylized Banner */}
            <div className="bg-[#FFD700] px-6 py-2 rounded-sm shadow-[0_4px_15px_rgba(233,175,0,0.5)] mb-2 transform -skew-x-12 border-x border-black/10 z-10">
              <span className="text-[11px] font-black text-black tracking-tight block skew-x-12 uppercase">MP Cricket Academy</span>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-header italic text-white leading-none tracking-tighter uppercase">{PLAYER_DATA.name}</h2>
            <div className="flex flex-col items-center space-y-1 mt-2">
              <span className="text-[10px] font-bold text-rcb-red uppercase tracking-widest italic">{PLAYER_DATA.role.toUpperCase()}</span>
              <div className="flex flex-col items-center space-y-0.5">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest italic">MADHYA PRADESH RANJI TEAM</span>
                <div className="flex items-center space-x-2">
                  <span className="text-[9px] font-black text-rcb-gold uppercase tracking-widest italic">BANGALORE STRIKERS</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Selector Visual */}
        <div className="flex border-b border-white/5">
          <div className="flex-1 text-center py-2 border-b-2 border-rcb-red">
            <span className="text-[9px] font-black tracking-widest uppercase text-rcb-red">DOMESTIC</span>
          </div>
          <div className="flex-1 text-center py-2 opacity-30">
            <span className="text-[9px] font-black tracking-widest uppercase">IPL</span>
          </div>
        </div>

        {/* Batting Performance Section */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-1 h-3 bg-rcb-red"></div>
            <h3 className="text-[10px] font-header tracking-widest italic text-white uppercase">Batting Performance</h3>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {[
              { val: '4,000', label: 'RUNS' },
              { val: '32.5', label: 'AVG' },
              { val: '180.0', label: 'SR' }
            ].map((s, i) => (
              <div key={i} className="bg-rcb-charcoal/30 p-4 border border-white/5 rounded-xl text-center">
                <p className="text-lg font-header text-rcb-red italic leading-none">{s.val}</p>
                <p className="text-[7px] font-bold text-gray-600 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bowling Performance Section */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-1 h-3 bg-rcb-red"></div>
            <h3 className="text-[10px] font-header tracking-widest italic text-white uppercase">Bowling Performance</h3>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {[
              { val: '42', label: 'WICKETS' },
              { val: '24.8', label: 'AVG' },
              { val: '7.42', label: 'ECON' }
            ].map((s, i) => (
              <div key={i} className="bg-rcb-charcoal/30 p-4 border border-white/5 rounded-xl text-center">
                <p className="text-lg font-header text-rcb-red italic leading-none">{s.val}</p>
                <p className="text-[7px] font-bold text-gray-600 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Advanced Insights */}
        <div className="bg-rcb-charcoal/50 border border-white/5 rounded-2xl p-6 space-y-6">
          <div className="flex items-center space-x-2">
             <i className="fas fa-bolt-lightning text-rcb-red text-[10px]"></i>
             <h3 className="text-[10px] font-header text-white italic tracking-widest uppercase">AI Advanced Insights</h3>
          </div>
          
          <div className="space-y-5">
            <div>
              <p className="text-[9px] font-bold text-rcb-gold uppercase tracking-widest mb-2 italic">Strengths</p>
              <ul className="space-y-2">
                <li className="text-[10px] text-gray-300 flex items-start">
                   <span className="text-rcb-red mr-2">•</span> Exceptional ability in exploiting powerplay bounce with aggressive pulls.
                </li>
                <li className="text-[10px] text-gray-300 flex items-start">
                   <span className="text-rcb-red mr-2">•</span> High technical stability when managing debut pressure in knockout matches.
                </li>
              </ul>
            </div>

            <div className="h-[1px] bg-white/5"></div>

            <div>
              <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2 italic">Vulnerabilities</p>
              <ul className="space-y-2">
                <li className="text-[10px] text-gray-400 flex items-start">
                   <span className="text-gray-600 mr-2">•</span> Tendency to over-commit on front foot against disciplined bounce early on.
                </li>
                <li className="text-[10px] text-gray-400 flex items-start">
                   <span className="text-gray-600 mr-2">•</span> Performance drop-off observed when adrenaline spikes during pressure overs.
                </li>
              </ul>
            </div>

            <div className="h-[1px] bg-white/5"></div>

            <div>
              <p className="text-[9px] font-bold text-rcb-red uppercase tracking-widest mb-2 italic">Key Focus Areas</p>
              <p className="text-[10px] text-gray-300 leading-relaxed italic uppercase">
                Focus on controlled aggression during powerplay to capitalize on bounce. Implement breathing techniques to regulate heart rate during high-pressure debut scenarios.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
