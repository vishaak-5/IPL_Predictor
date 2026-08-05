import { useState } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import { Activity, UserCheck, BarChart4, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function Dashboard({ darkMode }) {
  // --- FORM STATES ---
  const [role, setRole] = useState('BAT');
  const [team, setTeam] = useState('MI');
  const [basePrice, setBasePrice] = useState(2.0);
  const [matches, setMatches] = useState(14);
  const [runs, setRuns] = useState(450);
  const [strikeRate, setStrikeRate] = useState(140);
  const [wickets, setWickets] = useState(0);
  const [economy, setEconomy] = useState(0);

  // --- SYSTEM STATES ---
  const [predictedPrice, setPredictedPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  // --- ROSTER STATES ---
  const [purse, setPurse] = useState(120.00);
  const [roster, setRoster] = useState([]);
  const [actualPaid, setActualPaid] = useState(2.0);

  // --- RADAR DNA COMPUTATION ---
  const radarData = [
    { subject: 'Run Volume', val: Math.min((runs / 750) * 100, 100) },
    { subject: 'Strike Rate', val: Math.min((strikeRate / 190) * 100, 100) },
    { subject: 'Lethality (W)', val: Math.min((wickets / 28) * 100, 100) },
    { subject: 'Economy', val: economy > 0 ? Math.max(100 - ((economy - 6) * 15), 10) : 0 },
    { subject: 'Availability', val: Math.min((matches / 16) * 100, 100) }
  ];

  // --- FETCH PREDICTION FROM FLASK ---
  const runEngine = async () => {
    setLoading(true);
    setErrorMsg('');
    const payload = {
      role, team, base_price: basePrice, matches,
      total_runs: runs, strike_rate: strikeRate, 
      total_wickets: wickets, economy_rate: economy,
      batting_avg: 30, highest_score: 80, bowling_avg: 25, bowling_sr: 20 // Defaults to satisfy matrix
    };

    try {
      // Connects to your local python terminal
      const response = await fetch('https://ipl-ai-engine.onrender.com/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      
      if (data.success) {
        setPredictedPrice(data.price_cr);
        setActualPaid(data.price_cr);
      } else {
        setErrorMsg("Model Error: " + data.error);
      }
    } catch (err) {
      setErrorMsg("Connection Refused: Verify Flask backend is running on port 5000.");
    }
    setLoading(false);
  };

  // --- DRAFT LOGIC ---
  const handleDraft = () => {
    if (actualPaid > purse) {
      setErrorMsg("PURSE EXHAUSTED. DRAFT DENIED.");
      return;
    }
    const newPlayer = { name: `Target_Agent_${roster.length + 1}`, role, target: predictedPrice, paid: actualPaid };
    setRoster([...roster, newPlayer]);
    setPurse(prev => parseFloat((prev - actualPaid).toFixed(2)));
    setPredictedPrice(null); 
  };

  const inputClass = `w-full p-2.5 mt-1.5 rounded font-mono text-sm border focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all ${
    darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-300'
  }`;
  const labelClass = "text-[10px] font-black uppercase tracking-widest opacity-60";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-slide-up">
      
      {/* LEFT COLUMN: DATA ENTRY */}
      <div className={`lg:col-span-4 p-6 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-lg'}`}>
        <h2 className="text-sm font-black mb-6 tracking-widest flex items-center gap-2 text-amber-500 uppercase">
          <Activity size={18} /> Performance Input
        </h2>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Specialism</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className={inputClass}>
                <option value="BAT">BATTER</option>
                <option value="BOWL">BOWLER</option>
                <option value="AR">ALL-ROUNDER</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Franchise</label>
              <select value={team} onChange={(e) => setTeam(e.target.value)} className={inputClass}>
                <option value="MI">MI</option><option value="CSK">CSK</option><option value="RCB">RCB</option><option value="KKR">KKR</option>
                <option value="SRH">SRH</option><option value="DC">DC</option><option value="RR">RR</option><option value="GT">GT</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div><label className={labelClass}>Base (Cr)</label><input type="number" step="0.25" value={basePrice} onChange={(e)=>setBasePrice(parseFloat(e.target.value))} className={inputClass} /></div>
            <div><label className={labelClass}>Matches</label><input type="number" value={matches} onChange={(e)=>setMatches(parseInt(e.target.value))} className={inputClass} /></div>
          </div>

          <div className={`border-t pt-4 mt-4 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
            <h4 className="text-[10px] font-black tracking-widest text-emerald-500 mb-3 uppercase">2024 VECTORS</h4>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={labelClass}>Total Runs</label><input type="number" value={runs} onChange={(e)=>setRuns(parseInt(e.target.value))} className={inputClass} /></div>
              <div><label className={labelClass}>Strike Rate</label><input type="number" value={strikeRate} onChange={(e)=>setStrikeRate(parseFloat(e.target.value))} className={inputClass} /></div>
              <div><label className={labelClass}>Wickets</label><input type="number" value={wickets} onChange={(e)=>setWickets(parseInt(e.target.value))} className={inputClass} /></div>
              <div><label className={labelClass}>Economy</label><input type="number" step="0.1" value={economy} onChange={(e)=>setEconomy(parseFloat(e.target.value))} className={inputClass} /></div>
            </div>
          </div>

          {errorMsg && <div className="text-xs font-bold text-red-500 bg-red-500/10 p-3 rounded flex gap-2 items-center"><AlertTriangle size={14}/> {errorMsg}</div>}

          <button onClick={runEngine} disabled={loading} className="w-full mt-4 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black uppercase tracking-widest text-xs rounded transition-all disabled:opacity-50 disabled:animate-pulse shadow-lg shadow-amber-500/20">
            {loading ? 'Processing Tensors...' : 'Run ML Valuation'}
          </button>
        </div>
      </div>

      {/* CENTER COLUMN: PREDICTION & RADAR */}
      <div className="lg:col-span-4 space-y-6">
        <div className={`p-6 rounded-xl border text-center flex flex-col items-center justify-center min-h-[220px] transition-all ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-lg'}`}>
          <h3 className="text-[10px] font-black tracking-widest opacity-60 uppercase mb-4">Target Valuation</h3>
          
          {predictedPrice !== null ? (
            <div className="w-full animate-slide-up">
              <div className="text-5xl font-black text-amber-500 mb-2 drop-shadow-md">₹ {predictedPrice.toFixed(2)} <span className="text-xl text-slate-500">Cr</span></div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-black tracking-widest border border-emerald-500/20 mb-6 uppercase">
                <ShieldCheck size={12} /> Optimal Range
              </div>
              
              <div className="flex gap-2 max-w-[200px] mx-auto">
                <input type="number" step="0.1" value={actualPaid} onChange={(e) => setActualPaid(parseFloat(e.target.value))} className={`flex-1 p-2 rounded text-center font-mono text-sm border focus:outline-none ${darkMode ? 'bg-slate-950 border-slate-700 text-amber-500' : 'bg-slate-100 border-slate-300'}`} />
                <button onClick={handleDraft} className="px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-widest rounded transition-colors">Draft</button>
              </div>
            </div>
          ) : (
            <p className="text-xs font-medium text-slate-500 italic">Awaiting telemetry input...</p>
          )}
        </div>

        <div className={`p-6 rounded-xl border h-[300px] flex flex-col ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-lg'}`}>
          <h3 className="text-[10px] font-black tracking-widest opacity-60 uppercase mb-2 flex items-center gap-2"><BarChart4 size={14}/> Player DNA Profile</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke={darkMode ? "#1E293B" : "#E2E8F0"} />
                <PolarAngleAxis dataKey="subject" tick={{ fill: darkMode ? '#64748B' : '#475569', fontSize: 10, fontWeight: 700 }} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#020617' : '#FFFFFF', border: 'none', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold' }} itemStyle={{ color: '#F59E0B' }}/>
                <Radar name="DNA Match" dataKey="val" stroke="#F59E0B" strokeWidth={2} fill="#F59E0B" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: PURSE & ROSTER */}
      <div className={`lg:col-span-4 p-6 rounded-xl border flex flex-col ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-lg'}`}>
        <h2 className="text-sm font-black mb-4 tracking-widest flex items-center gap-2 text-blue-500 uppercase">
          <UserCheck size={18} /> Active Roster
        </h2>
        
        <div className="mb-6">
          <div className="flex justify-between text-[10px] font-black tracking-widest mb-2 uppercase">
            <span className="opacity-60">Remaining Purse</span>
            <span className={purse < 20 ? 'text-red-500' : 'text-amber-500'}>₹ {purse.toFixed(2)} Cr</span>
          </div>
          <div className={`w-full rounded-full h-1.5 overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
            <div className={`h-full transition-all duration-700 ease-out ${purse < 20 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${(purse / 120) * 100}%` }}></div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
          {roster.length > 0 ? roster.map((p, idx) => (
            <div key={idx} className={`p-3 rounded-lg border flex justify-between items-center transition-all animate-slide-up ${darkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div>
                <div className="font-bold text-sm text-amber-500">{p.name}</div>
                <div className="font-mono text-[9px] uppercase tracking-widest opacity-50 mt-1">Class: {p.role}</div>
              </div>
              <div className="text-right font-mono">
                <div className="font-bold text-sm">₹ {p.paid.toFixed(2)}</div>
                <div className={`text-[9px] font-bold tracking-wider mt-1 ${p.paid > p.target ? 'text-red-500' : 'text-emerald-500'}`}>
                  TRG: ₹{p.target.toFixed(2)}
                </div>
              </div>
            </div>
          )) : (
            <div className="h-full flex items-center justify-center text-xs font-medium text-slate-500 italic text-center opacity-70">
              Roster empty.<br/>Execute drafts to populate matrix.
            </div>
          )}
        </div>
      </div>

    </div>
  );
}