import React, { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from 'recharts';
import { ArrowUpRight, TrendingUp, Target, DollarSign, BrainCircuit, ScanSearch, Settings, Maximize } from 'lucide-react';

// Replicating the distinct color palette from the reference image
const colors = {
  bg: '#0D1117',
  glass: 'rgba(23, 29, 39, 0.9)',
  border: '#2A3445',
  teal: '#40E0D0',
  cyan: '#22D3EE',
  emerald: '#10B981',
  orange: '#F97316',
  white: '#F1F5F9',
  gray: '#94A3B8',
};

// Mock data reflecting the complex telemetry of the reference image
const budgetData = [
  { name: 'Auction Start', spent: 0, balance: 100 },
  { name: 'Player 1', spent: 14.5, balance: 85.5 },
  { name: 'Player 2', spent: 22.1, balance: 63.4 },
  { name: 'Player 3', spent: 39.8, balance: 23.6 },
  { name: 'Player 4', spent: 58.2, balance: -1.8 },
];

const playerRadarData = [
  { subject: 'Impact Index', A: 120, B: 110, fullMark: 150 },
  { subject: 'Pressure Rating', A: 98, B: 130, fullMark: 150 },
  { subject: 'Consistency', A: 86, B: 130, fullMark: 150 },
  { subject: 'T20 Skillset', A: 99, B: 100, fullMark: 150 },
  { subject: 'Market Demand', A: 85, B: 90, fullMark: 150 },
];

// 1. "Glassmorphism" panel base: Inspired by the reference image's UI panels.
const GlassPanel = ({ title, children, icon: Icon, value }) => (
  <div className={`p-5 rounded-2xl border ${value ? 'border-[#3D4F6E]' : 'border-[#2A3445]'} bg-[${colors.glass}] shadow-lg`}>
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        {Icon && <Icon className={`size-5 text-[${colors.emerald}] opacity-80`} />}
        <h2 className={`text-xs uppercase tracking-widest text-[${colors.gray}]`}>{title}</h2>
      </div>
      {value && <span className={`text-3xl font-mono text-[${colors.teal}]`}>{value}</span>}
    </div>
    {children}
  </div>
);

const IPLWarRoomDashboard = () => {
  const [stats, setStats] = useState({ runs: 2800, sr: 138.5, wickets: 45, economy: 8.2 });
  const [valuation, setValuation] = useState(null);
  const [error, setError] = useState('');

  // 2. Budget gauges (top row from image): Premium visuals.
  const budgetGauges = useMemo(() => [
    { title: 'Current Team Size', value: '11', max: '25', change: '+2', color: colors.orange },
    { title: 'Total Purse (CR)', value: '100.0', max: '100.0', change: '0', color: colors.teal },
    { title: 'Available Funds (CR)', value: '23.4', max: '100.0', change: '-12.8%', color: colors.emerald },
    { title: 'Remaining Slots', value: '14', max: '25', change: '+3', color: colors.gray },
  ], []);

  // Use the same prediction logic as before
  const runPrediction = async () => {
    setError('');
    setValuation(null);
    const runValues = [stats.runs, stats.sr, stats.wickets, stats.economy];
    if (runValues.some(v => isNaN(v) || v === "")) {
      setError("❌ System Alert: Input Telemetry Incomplete.");
      return;
    }
    const input_data = {
      features: runValues.map(Number),
      model: 'random_forest'
    };

    try {
      // Switch this URL to your live Render backend when you are ready.
      const response = await fetch('https://ipl-ai-engine.onrender.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input_data),
      });

      if (!response.ok) {
        throw new Error(`System Error (API ${response.status})`);
      }
      const result = await response.json();
      const finalVal = result.random_forest_valuation || "ALERT: Telemetry Error";
      setValuation(finalVal);

    } catch (err) {
      setError(`⚠️ Network Link Severed: ${err.message}`);
    }
  };

  return (
    <div className={`min-h-screen bg-[${colors.bg}] text-[${colors.white}] p-6 md:p-8 grid-bg font-sans`}>
      {/* 3. Global Telemetry Header */}
      <header className="flex items-center justify-between pb-8 mb-8 border-b border-[#2A3445]">
        <div className="flex items-center gap-3">
          <BrainCircuit className="size-8 text-[#5EEAD4]" />
          <div className="flex items-baseline gap-2">
            <h1 className="text-3xl font-light tracking-tight text-[#EEF2F7]">IPL<span className='font-normal text-[${colors.orange}]'> Predictor</span></h1>
            <span className={`text-[${colors.gray}] text-xs`}>COMMAND WAR ROOM</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className={`text-xs text-[${colors.gray}] font-mono`}>GLOBAL SYSTEM ONLINE</span>
          <Settings className={`size-5 text-[${colors.gray}] opacity-50 cursor-pointer hover:opacity-100 transition`} />
          <Maximize className={`size-5 text-[${colors.gray}] opacity-50 cursor-pointer hover:opacity-100 transition`} />
        </div>
      </header>

      {/* 4. Telemetry Input & Valuation Panel */}
      <GlassPanel title="Input Telemetry: T20 Profiles" icon={ScanSearch}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { id: 'runs', label: 'T20 RUNS (Total)', unit: 'PTS' },
            { id: 'sr', label: 'STRIKE RATE (Career)', unit: 'R/100B' },
            { id: 'wickets', label: 'WICKETS (Career)', unit: 'W' },
            { id: 'economy', label: 'ECONOMY (AVG)', unit: 'R/O' },
          ].map((field) => (
            <div key={field.id} className="relative">
              <label htmlFor={field.id} className="block text-xs uppercase tracking-wider text-[#A0AEC0] mb-2">{field.label}</label>
              <input
                id={field.id}
                type="number"
                value={stats[field.id]}
                onChange={(e) => setStats(prev => ({ ...prev, [field.id]: e.target.value }))}
                className={`w-full p-3 font-mono text-xl border ${valuation ? 'border-[#3D4F6E]' : 'border-[#2A3445]'} rounded-xl bg-[${colors.bg}] text-[${colors.teal}] focus:ring-2 focus:ring-[${colors.orange}] focus:border-[${colors.orange}] outline-none transition`}
                placeholder="---"
              />
              <span className={`absolute right-3 bottom-3 text-xs font-mono text-[${colors.gray}]`}>{field.unit}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-6 mt-8 p-4 border border-[#3D4F6E] bg-[${colors.glass}] rounded-2xl">
          <button
            onClick={runPrediction}
            className={`flex-1 py-4 flex items-center justify-center gap-3 bg-[${colors.orange}] hover:bg-[#EA580C] text-[${colors.white}] font-bold rounded-xl transition-all shadow-md active:scale-95`}
          >
            <TrendingUp className="size-5" />
            RUN ML VALUATION (RANDOM FOREST)
          </button>
          <div className='flex-none w-px h-16 border-l border-[#3D4F6E]' />
          <div className="flex-1">
            <h3 className={`text-xs uppercase tracking-widest text-[${colors.gray}] mb-1`}>ML Prediction Outcome</h3>
            {valuation && <div className={`text-5xl font-extralight tracking-tighter text-[${colors.teal}] animate-slide-up`}>{valuation}<span className='text-3xl'> CR</span></div>}
            {error && <div className={`text-sm text-red-400 mt-2`}>{error}</div>}
          </div>
        </div>
      </GlassPanel>

      <div className="h-10" />

      {/* 5. Squad Analytics (Bottom grid from reference image) */}
      <main className="grid grid-cols-1 xl:grid-cols-[1fr,2fr] gap-8">
        
        {/* Left Column: Budget Telemetry & Advanced Stats Radar */}
        <div className="space-y-8">
          <GlassPanel title="Budget Performance" icon={DollarSign}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {budgetGauges.map((gauge) => (
                <div key={gauge.title} className={`p-4 rounded-xl border border-[#2A3445] bg-[${colors.bg}]`}>
                  <div className={`flex items-center justify-between`}>
                    <span className="text-xs text-[${colors.gray}]">{gauge.title}</span>
                    <span className={`text-[${gauge.color}] text-3xl font-mono`}>{gauge.value}</span>
                  </div>
                  <div className="w-full h-1 bg-[#1A202C] rounded-full mt-2 relative overflow-hidden">
                    <div className="absolute top-0 left-0 h-full rounded-full" style={{ width: `${(Number(gauge.value) / Number(gauge.max)) * 100}%`, background: gauge.color }} />
                    <div className="absolute top-0 left-0 h-full w-full opacity-10" style={{ background: gauge.color, animation: 'neonPulse 2s infinite ease-in-out' }} />
                  </div>
                  <div className="flex items-center justify-between mt-1 text-xs font-mono text-[${colors.gray}] opacity-70">
                    <span>MAX: {gauge.max}</span>
                    <span className={`flex items-center gap-1 ${gauge.change.includes('+') ? `text-[${colors.teal}]` : `text-[${colors.orange}]`}`}>{gauge.change} <Target className='size-3'/></span>
                  </div>
                </div>
              ))}
            </div>
          </GlassPanel>

          {/* Radar Chart (Data Advanced section of the image) */}
          <GlassPanel title="Player Skillset Analysis (Advanced Data)" icon={ArrowUpRight}>
            <div className="h-64 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={playerRadarData}>
                  <PolarGrid stroke="#2A3445" />
                  <PolarAngleAxis dataKey="subject" stroke="#94A3B8" fontSize={10} tickLine={false} />
                  <PolarRadiusAxis angle={30} domain={[0, 150]} stroke="#2A3445" tickLine={false} axisLine={false} />
                  <Radar name="Candidate" dataKey="A" stroke={colors.orange} fill={colors.orange} fillOpacity={0.2} strokeWidth={2} />
                  <Radar name="League Average" dataKey="B" stroke={colors.teal} fill={colors.teal} fillOpacity={0.05} strokeWidth={1} strokeDasharray="3 3" />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }}/>
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </GlassPanel>
        </div>

        {/* Right Column: Trend Analytics & Executive Table */}
        <div className="space-y-8">
          <GlassPanel title="Auction Spend Trend" icon={TrendingUp}>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={budgetData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={colors.orange} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={colors.orange} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1A202C" />
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} axisLine={false} unit=" CR" />
                  <Tooltip contentStyle={{ background: '#1A202C', borderColor: colors.border, borderRadius: '8px', color: colors.white }} itemStyle={{ color: colors.orange }} cursor={{ stroke: colors.orange }} />
                  <Area type="monotone" dataKey="spent" stroke={colors.orange} fillOpacity={1} fill="url(#colorSpent)" strokeWidth={3}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassPanel>

          <GlassPanel title="Executive Squad Drafted (Top Picks)" icon={Target}>
            <div className="space-y-4 pt-2">
              {[
                { name: 'KUMAR SANGAKKARA (LHB)', price: '22.1 Cr', role: 'WK / WK-BT' },
                { name: 'CHRIS GAYLE (LHB)', price: '14.5 Cr', role: 'AL' },
                { name: 'SHANE WATSON (RHB)', price: '11.8 Cr', role: 'AL' },
              ].map((p) => (
                <div key={p.name} className="flex items-center justify-between p-3 border-b border-[#2A3445] hover:bg-[#1A202C]/50 rounded-lg transition-colors">
                  <div className="flex flex-col">
                    <span className={`text-sm text-[${colors.white}]`}>{p.name}</span>
                    <span className={`text-xs text-[${colors.gray}]`}>{p.role}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xl font-mono text-[${colors.teal}]`}>{p.price}</span>
                    <button className="text-red-500 text-xs px-3 py-1 bg-red-950/40 rounded-full hover:bg-red-950/60 transition">DRAFT</button>
                  </div>
                </div>
              ))}
              <div className="flex items-center justify-between p-3 border border-dashed border-[#3D4F6E] bg-[${colors.bg}] rounded-xl">
                 <div className="flex flex-col">
                    <span className={`text-sm text-[${colors.gray}]`}>CANDIDATE PRED. VALUE</span>
                    <span className={`text-xs text-[${colors.gray}]`}>Valuation ID: RF_01</span>
                  </div>
                  {valuation ? <div className="flex items-center gap-3">
                    <span className={`text-2xl font-mono text-[${colors.orange}]`}>{valuation} Cr</span>
                    <button className="text-white text-xs px-3 py-1 bg-[#EA580C] rounded-full hover:bg-[#EA580C]/80 transition">DRAFT</button>
                  </div> : <span className={`text-xs text-[${colors.gray}]`}>VALUATION PENDING</span>}
              </div>
            </div>
          </GlassPanel>
        </div>

      </main>
    </div>
  );
};

export default IPLWarRoomDashboard;