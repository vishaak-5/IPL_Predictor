import { useState } from 'react';
import { Activity, AlertTriangle, Cpu } from 'lucide-react';
import { predictPrice } from './api';

const TEAMS = ['CSK', 'DC', 'GT', 'KKR', 'LSG', 'MI', 'PBKS', 'RCB', 'RR', 'SRH'];
const ROLES = { BAT: 'Batter', BOWL: 'Bowler', AR: 'All-rounder' };

// Every number the model takes, named as the API expects.
const STAT_GROUPS = [
  { title: 'Career', fields: [['base_price', 'Base price (₹ Cr)'], ['matches', 'Matches']] },
  {
    title: 'Batting',
    fields: [['total_runs', 'Runs'], ['batting_avg', 'Average'], ['strike_rate', 'Strike rate'], ['highest_score', 'Highest score']]
  },
  {
    title: 'Bowling',
    fields: [['total_wickets', 'Wickets'], ['bowling_avg', 'Average'], ['economy_rate', 'Economy'], ['bowling_sr', 'Strike rate']]
  }
];

const EXAMPLE_PLAYER = {
  role: 'BAT', team: 'MI', base_price: 2, matches: 14,
  total_runs: 450, batting_avg: 35, strike_rate: 140, highest_score: 80,
  total_wickets: 0, bowling_avg: 0, economy_rate: 0, bowling_sr: 0
};

export default function Dashboard({ darkMode }) {
  const [player, setPlayer] = useState(EXAMPLE_PLAYER);
  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (field, value) => {
    setPlayer({ ...player, [field]: value });
    setPrice(null); // the old price no longer matches the inputs
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setPrice(null);
    try {
      setPrice(await predictPrice(player));
    } catch {
      setError('Prediction failed. The server may be waking up; try again in a minute.');
    } finally {
      setLoading(false);
    }
  };

  const panel = `p-6 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-lg'}`;
  const input = `w-full p-2.5 mt-1.5 rounded font-mono text-sm border focus:outline-none focus:ring-1 focus:ring-amber-500 ${
    darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-300'
  }`;
  const label = 'block text-xs font-bold opacity-80';
  const heading = 'text-xs font-black uppercase tracking-widest text-emerald-500 mb-3';

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-6 animate-slide-up">
      <form onSubmit={handlePredict} className={`lg:col-span-8 ${panel}`}>
        <h1 className="text-sm font-black mb-6 tracking-widest flex items-center gap-2 text-amber-500 uppercase">
          <Activity size={18} /> Player statistics
        </h1>

        <fieldset disabled={loading} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <label className={label}>
              Role
              <select value={player.role} onChange={(e) => update('role', e.target.value)} className={input}>
                {Object.entries(ROLES).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
              </select>
            </label>
            <label className={label}>
              Team
              <select value={player.team} onChange={(e) => update('team', e.target.value)} className={input}>
                {TEAMS.map((team) => <option key={team}>{team}</option>)}
              </select>
            </label>
          </div>

          {STAT_GROUPS.map(({ title, fields }) => (
            <div key={title}>
              <h2 className={heading}>{title}</h2>
              <div className={`grid grid-cols-2 gap-4 ${fields.length > 2 ? 'md:grid-cols-4' : ''}`}>
                {fields.map(([field, name]) => (
                  <label key={field} className={label}>
                    {name}
                    <input
                      type="number" min="0" step="any" required
                      value={player[field]}
                      onChange={(e) => update(field, e.target.value)}
                      className={input}
                    />
                  </label>
                ))}
              </div>
            </div>
          ))}

          <button
            type="submit"
            className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black uppercase tracking-widest text-xs rounded transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Cpu size={16} /> {loading ? 'Predicting...' : 'Predict price'}
          </button>
        </fieldset>

        {error && (
          <p role="alert" className="mt-4 text-xs font-bold text-red-500 bg-red-500/10 p-3 rounded flex gap-2 items-center">
            <AlertTriangle size={14} /> {error}
          </p>
        )}
      </form>

      <section aria-live="polite" className={`lg:col-span-4 text-center flex flex-col items-center justify-center min-h-[220px] ${panel}`}>
        <h2 className="text-xs font-black tracking-widest opacity-80 uppercase mb-4">Predicted auction price</h2>
        {price === null ? (
          <p className="text-sm opacity-70">{loading ? 'Predicting...' : 'Enter the statistics and select Predict price.'}</p>
        ) : (
          <p className="text-5xl font-black text-amber-500">₹{price.toFixed(2)} <span className="text-xl">Cr</span></p>
        )}
        <p className="mt-6 text-xs opacity-70">Estimated by a random forest regression model.</p>
      </section>
    </div>
  );
}
