import React, { useState } from 'react';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, ResponsiveContainer, Tooltip 
} from 'recharts';
import { 
  Activity, ArrowUpRight, TrendingUp, Cpu, 
  Wifi, Sliders, ChevronDown, CheckCircle2 
} from 'lucide-react';
import { predictPrice } from './api';

// The model also needs these, but this screen has no inputs for them.
const ASSUMED_STATS = {
  role: 'AR', base_price: 2, matches: 100,
  batting_avg: 30, highest_score: 80, bowling_avg: 25, bowling_sr: 20
};

// Telemetry mock datasets accurately matching the reference HUD visual
const stepLineData = [
  { step: '1', val: 30 },
  { step: '2', val: 45 },
  { step: '3', val: 78 },
  { step: '4', val: 120 },
  { step: '5', val: 165 },
];

const peakGraphData = [
  { x: '100', v1: 20, v2: 10 },
  { x: '200', v1: 35, v2: 15 },
  { x: '300', v1: 25, v2: 12 },
  { x: '400', v1: 85, v2: 40 },
  { x: '500', v1: 45, v2: 30 },
  { x: '600', v1: 95, v2: 50 },
];

const waveGraphData = [
  { time: '1', p: 40 },
  { time: '2', p: 32 },
  { time: '3', p: 65 },
  { time: '4', p: 48 },
  { time: '5', p: 70 },
  { time: '6', p: 55 },
  { time: '7', p: 85 },
  { time: '8', p: 60 },
];

const equalizerData = [
  { id: '1', cyan: 40, green: 70, red: 20 },
  { id: '2', cyan: 65, green: 45, red: 30 },
  { id: '3', cyan: 30, green: 85, red: 55 },
  { id: '4', cyan: 80, green: 60, red: 25 },
  { id: '5', cyan: 55, green: 90, red: 40 },
  { id: '6', cyan: 90, green: 35, red: 65 },
  { id: '7', cyan: 45, green: 75, red: 30 },
  { id: '8', cyan: 70, green: 50, red: 45 },
];

export default function Dashboard() {
  const [stats, setStats] = useState({
    runs: 2850,
    sr: 142.5,
    wickets: 32,
    economy: 7.85
  });
  const [valuation, setValuation] = useState('--');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    try {
      const price = await predictPrice({
        ...ASSUMED_STATS,
        total_runs: parseFloat(stats.runs) || 0,
        strike_rate: parseFloat(stats.sr) || 0,
        total_wickets: parseFloat(stats.wickets) || 0,
        economy_rate: parseFloat(stats.economy) || 0
      });
      setValuation(price.toFixed(2));
    } catch (err) {
      setValuation('--');
      setError('Prediction failed. The server may be waking up; try again in a minute.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#06080B] text-slate-200 p-3 md:p-6 font-mono select-none">
      
      {/* HUD Physical Frame Edge */}
      <div className="max-w-[1400px] mx-auto rounded-3xl border-2 border-[#1E293B]/60 bg-[#090D14] p-4 md:p-6 shadow-[0_0_50px_rgba(0,0,0,0.9)] relative overflow-hidden">
        
        {/* Subtle Ambient Cockpit Glows */}
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* 1. Cockpit Top Bar */}
        <header className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-cyan-400/50 flex items-center justify-center bg-cyan-950/20 shadow-[0_0_12px_rgba(34,211,238,0.3)]">
              <Activity className="size-4 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <h1 className="text-sm font-semibold tracking-widest text-slate-100 uppercase">
                CRICKET Statistics
              </h1>
              <span className="text-[10px] text-slate-500">SYSTEM TELEMETRY // WAR ROOM ACTIVE</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span className="flex items-center gap-1">50 coms SH <ChevronDown className="size-3" /></span>
            <Wifi className="size-3.5 text-cyan-400" />
            <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center text-[9px] font-bold shadow-[0_0_8px_rgba(52,211,153,0.3)]">
              11
            </div>
          </div>
        </header>

        {/* 2. Top Dashboard Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-4">
          
          {/* Top Left: Input Stats & Dot-Graph (5 cols) */}
          <div className="lg:col-span-5 rounded-xl border border-slate-800/80 bg-[#0B1019]/90 p-4 relative flex flex-col justify-between">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[11px] tracking-wider text-slate-400 font-bold">TELEMETRY INPUTS</span>
              <span className="text-[10px] text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded bg-emerald-950/30">
                LIVE SYNC
              </span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-center">
              {/* Stat input fields styled as dark cockpit dials */}
              <div className="col-span-6 space-y-2 text-xs">
                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-0.5">
                    <span>T20 RUNS</span>
                    <span className="text-cyan-400 font-bold">{stats.runs}</span>
                  </div>
                  <input
                    type="number"
                    value={stats.runs}
                    onChange={(e) => setStats({ ...stats, runs: e.target.value })}
                    className="w-full bg-[#05080E] border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-0.5">
                    <span>STRIKE RATE</span>
                    <span className="text-emerald-400 font-bold">{stats.sr}</span>
                  </div>
                  <input
                    type="number"
                    value={stats.sr}
                    onChange={(e) => setStats({ ...stats, sr: e.target.value })}
                    className="w-full bg-[#05080E] border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-0.5">
                    <span>WICKETS</span>
                    <span className="text-cyan-400 font-bold">{stats.wickets}</span>
                  </div>
                  <input
                    type="number"
                    value={stats.wickets}
                    onChange={(e) => setStats({ ...stats, wickets: e.target.value })}
                    className="w-full bg-[#05080E] border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-0.5">
                    <span>ECONOMY</span>
                    <span className="text-amber-400 font-bold">{stats.economy}</span>
                  </div>
                  <input
                    type="number"
                    value={stats.economy}
                    onChange={(e) => setStats({ ...stats, economy: e.target.value })}
                    className="w-full bg-[#05080E] border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:border-amber-500 focus:outline-none font-mono"
                  />
                </div>
              </div>

              {/* Dot Step Curve Chart */}
              <div className="col-span-6 h-36">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stepLineData}>
                    <Line 
                      type="monotone" 
                      dataKey="val" 
                      stroke="#06B6D4" 
                      strokeWidth={2}
                      dot={{ r: 3, fill: '#06B6D4', strokeWidth: 1, stroke: '#FFFFFF' }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
                <div className="text-[9px] text-slate-500 flex justify-between px-1">
                  <span>10</span><span>20</span><span>30</span><span>40</span>
                </div>
              </div>
            </div>

            <button
              onClick={handlePredict}
              disabled={loading}
              className="mt-3 w-full py-2 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-slate-950 font-bold text-xs rounded uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)] transition"
            >
              <Cpu className="size-3.5" />
              {loading ? 'COMPUTING TENSOR...' : 'EXECUTE PREDICTION MATRIX'}
            </button>
            {error && <p role="alert" className="mt-2 text-xs text-red-400">{error}</p>}
          </div>

          {/* Top Center: 2378 / Prediction Counter Dial (3 cols) */}
          <div className="lg:col-span-3 rounded-xl border border-slate-800/80 bg-[#0B1019]/90 p-4 relative flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="text-[10px] tracking-wider text-slate-400">OUTPUT VALUATION</span>
              <span className="text-[9px] text-slate-500">RF // ENGINE</span>
            </div>

            <div className="flex items-center gap-3 my-2">
              {/* Glowing circular gauge badge */}
              <div className="relative w-12 h-12 rounded-full border-2 border-emerald-500/30 flex items-center justify-center bg-emerald-950/20">
                <span className="text-[11px] font-bold text-emerald-400">86%</span>
                <div className="absolute inset-0 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin duration-1000" />
              </div>
              <div>
                <div className="text-3xl font-extrabold text-emerald-400 tracking-tight drop-shadow-[0_0_12px_rgba(52,211,153,0.5)]">
                  ₹{valuation} <span className="text-base text-emerald-300 font-normal">CR</span>
                </div>
                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                  <ArrowUpRight className="size-3 text-emerald-400" /> TARGET VALUATION
                </div>
              </div>
            </div>

            {/* Sub telemetry rows */}
            <div className="space-y-1 text-[11px] border-t border-slate-800/80 pt-2 text-slate-400">
              <div className="flex justify-between">
                <span>↑ 5.50</span>
                <span className="text-emerald-400 font-bold">09%</span>
              </div>
              <div className="flex justify-between">
                <span>S edian sm</span>
                <span className="text-emerald-400 font-bold">50.%</span>
              </div>
              <div className="flex justify-between">
                <span>29SIGB</span>
                <span className="text-emerald-400 font-bold">46.%</span>
              </div>
            </div>
          </div>

          {/* Top Right: Trajectory Peak Graph (4 cols) */}
          <div className="lg:col-span-4 rounded-xl border border-slate-800/80 bg-[#0B1019]/90 p-4 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="text-[10px] tracking-wider text-slate-400">CARMEETMANCICS</span>
              <span className="text-[9px] text-emerald-400">1410.4%</span>
            </div>

            <div className="h-32 w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={peakGraphData}>
                  <defs>
                    <linearGradient id="neonGreen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="v1" 
                    stroke="#34D399" 
                    strokeWidth={2} 
                    fill="url(#neonGreen)" 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="v2" 
                    stroke="#06B6D4" 
                    strokeWidth={1.5} 
                    dot={false} 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="flex justify-between text-[9px] text-slate-500 border-t border-slate-800/80 pt-1">
              <span>100</span><span>200</span><span>300</span><span>400</span><span>500</span>
            </div>
          </div>

        </div>

        {/* 3. Bottom Dashboard Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Bottom Left: Data Analytics List (3 cols) */}
          <div className="lg:col-span-3 rounded-xl border border-slate-800/80 bg-[#0B1019]/90 p-4 text-xs space-y-3">
            <div className="text-[10px] tracking-wider text-slate-400">DATA ANALYTICS</div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">MAMIEllon</span>
                <span className="text-cyan-400">22%</span>
              </div>
              <div className="flex justify-between text-base font-bold text-slate-200">
                <span>134.600</span>
                <span className="text-emerald-400">3.50</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>3232.33and</span>
                <span className="text-emerald-400">53%</span>
              </div>
            </div>

            <div className="border-t border-slate-800/80 pt-2 space-y-1 text-[11px]">
              <div className="text-emerald-400 text-[10px] font-bold">ADUNICE</div>
              <div className="flex justify-between text-slate-400">
                <span>P.23A/N001</span>
                <span className="text-emerald-400 font-bold">3430</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>4.2834</span>
                <span className="text-slate-400">31</span>
              </div>
            </div>
          </div>

          {/* Bottom Center-Left: Neon Green Wave Chart (3 cols) */}
          <div className="lg:col-span-3 rounded-xl border border-slate-800/80 bg-[#0B1019]/90 p-4 flex flex-col justify-between">
            <div className="text-[10px] tracking-wider text-slate-400">SIGNAL CONTOUR</div>
            <div className="h-28 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={waveGraphData}>
                  <Line 
                    type="natural" 
                    dataKey="p" 
                    stroke="#10B981" 
                    strokeWidth={2}
                    dot={{ r: 2.5, fill: '#EF4444', strokeWidth: 1, stroke: '#EF4444' }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 border-t border-slate-800/80 pt-1">
              <span className="flex items-center gap-1 text-cyan-400">● 5E 1%</span>
              <span className="flex items-center gap-1 text-amber-400">● Recsm 07%</span>
            </div>
          </div>

          {/* Bottom Center-Right: Segmented Equalizer Bars (3 cols) */}
          <div className="lg:col-span-3 rounded-xl border border-slate-800/80 bg-[#0B1019]/90 p-4 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="text-[10px] tracking-wider text-slate-400">FREQ MATRIX</span>
              <span className="text-[9px] text-emerald-400">100</span>
            </div>
            <div className="h-28 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={equalizerData} barGap={1}>
                  <Bar dataKey="cyan" fill="#06B6D4" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="green" fill="#10B981" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="red" fill="#EF4444" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-between text-[9px] text-slate-500 border-t border-slate-800/80 pt-1">
              <span>20</span><span>40</span><span>60</span><span>80</span>
            </div>
          </div>

          {/* Bottom Right: DATA ADVANCED Arc Gauge (3 cols) */}
          <div className="lg:col-span-3 rounded-xl border border-slate-800/80 bg-[#0B1019]/90 p-4 flex flex-col justify-between relative overflow-hidden">
            <div className="text-[10px] tracking-wider text-slate-400">DATA ANAMANCES</div>
            
            {/* Speedometer Arc Gauge */}
            <div className="relative flex flex-col items-center justify-center my-1">
              <svg className="w-32 h-18 overflow-visible" viewBox="0 0 120 70">
                {/* Arc Background */}
                <path
                  d="M 10 65 A 50 50 0 0 1 110 65"
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Arc Glowing Foreground */}
                <path
                  d="M 10 65 A 50 50 0 0 1 95 30"
                  fill="none"
                  stroke="#06B6D4"
                  strokeWidth="8"
                  strokeLinecap="round"
                  className="drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                />
              </svg>
              <div className="absolute top-7 text-center">
                <div className="text-2xl font-black text-cyan-400 tracking-wider">10</div>
              </div>
            </div>

            <div className="flex justify-between text-[10px] border-t border-slate-800/80 pt-1">
              <span className="text-slate-400">C% <span className="text-emerald-400 font-bold ml-1">38.0%</span></span>
              <span className="text-emerald-400 font-bold">99.%</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}