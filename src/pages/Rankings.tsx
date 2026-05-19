import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Zap, Crown } from 'lucide-react';
import Header from '../components/layout/Header';

const PERIODS = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'alltime', label: 'All Time' },
];

const RANKINGS = [
  { rank: 1, username: 'xProKillz', avatar: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100', power: 12480, wins: 42, streak: 5, badge: '👑', tier: 'Final Boss', game: 'Warzone' },
  { rank: 2, username: 'NightShade', avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100', power: 10250, wins: 31, streak: 3, badge: '⚔️', tier: 'Battle Demon', game: 'Apex Legends' },
  { rank: 3, username: 'LunaFPS', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100', power: 9680, wins: 28, streak: 2, badge: '🎯', tier: 'Clutch God', game: 'Fortnite' },
  { rank: 4, username: 'ClutchQueen', avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100', power: 8590, wins: 22, streak: 1, badge: '🔥', tier: 'Rising Boss', game: 'Valorant' },
  { rank: 5, username: 'Ghost94', avatar: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100', power: 7890, wins: 19, streak: 4, badge: '💀', tier: 'Fatality', game: 'CS2' },
  { rank: 6, username: 'SniperKing', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100', power: 7120, wins: 16, streak: 0, badge: '🧊', tier: 'Ice Cold', game: 'Warzone' },
  { rank: 7, username: 'Zexify', avatar: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100', power: 6540, wins: 14, streak: 2, badge: '🚀', tier: 'Rising Boss', game: 'Fortnite' },
  { rank: 8, username: 'Vortex', avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100', power: 6120, wins: 11, streak: 1, badge: '🤘', tier: 'Crowd Fav', game: 'Apex Legends' },
];

const tierColors: Record<string, string> = {
  'Final Boss': 'text-boss-gold',
  'Battle Demon': 'text-boss-red-bright',
  'Clutch God': 'text-boss-orange',
  default: 'text-boss-muted',
};

export default function Rankings() {
  const [period, setPeriod] = useState('weekly');

  return (
    <div className="min-h-screen bg-boss-black pb-20">
      <Header title="Rankings" />

      {/* Period tabs */}
      <div className="px-4 py-3 flex gap-2">
        {PERIODS.map((p) => (
          <motion.button
            key={p.id}
            whileTap={{ scale: 0.92 }}
            onClick={() => setPeriod(p.id)}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border ${period === p.id ? 'bg-gradient-boss text-white border-transparent shadow-boss-red' : 'bg-boss-card text-boss-muted border-boss-border'}`}
          >
            {p.label}
          </motion.button>
        ))}
      </div>

      {/* Top 3 Podium */}
      <div className="px-4 mb-4">
        <div className="bg-gradient-to-r from-boss-red-dark via-boss-black to-boss-gold-dark rounded-2xl border border-boss-border p-4">
          <div className="flex items-end justify-center gap-4">
            {/* 2nd */}
            <div className="flex flex-col items-center">
              <img src={RANKINGS[1].avatar} alt={RANKINGS[1].username} className="w-12 h-12 rounded-full border-2 border-blue-500 mb-1" />
              <span className="text-white text-xs font-bold">{RANKINGS[1].username}</span>
              <span className="text-blue-400 text-[10px]">{RANKINGS[1].power.toLocaleString()}</span>
              <div className="w-16 h-8 bg-blue-500/20 border border-blue-500/40 rounded-t-lg mt-1 flex items-center justify-center">
                <span className="text-blue-400 font-black text-sm">2</span>
              </div>
            </div>
            {/* 1st */}
            <div className="flex flex-col items-center -mb-2">
              <Crown size={20} className="text-boss-gold mb-1 animate-float" />
              <img src={RANKINGS[0].avatar} alt={RANKINGS[0].username} className="w-16 h-16 rounded-full border-2 border-boss-gold shadow-boss-gold mb-1" />
              <span className="text-boss-gold text-sm font-black">{RANKINGS[0].username}</span>
              <span className="text-boss-gold text-[10px]">{RANKINGS[0].power.toLocaleString()}</span>
              <div className="w-16 h-12 bg-boss-gold/20 border border-boss-gold/40 rounded-t-lg mt-1 flex items-center justify-center">
                <Crown size={18} className="text-boss-gold" />
              </div>
            </div>
            {/* 3rd */}
            <div className="flex flex-col items-center">
              <img src={RANKINGS[2].avatar} alt={RANKINGS[2].username} className="w-12 h-12 rounded-full border-2 border-boss-orange mb-1" />
              <span className="text-white text-xs font-bold">{RANKINGS[2].username}</span>
              <span className="text-boss-orange text-[10px]">{RANKINGS[2].power.toLocaleString()}</span>
              <div className="w-16 h-6 bg-boss-orange/20 border border-boss-orange/40 rounded-t-lg mt-1 flex items-center justify-center">
                <span className="text-boss-orange font-black text-sm">3</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full list */}
      <div className="px-4 space-y-2">
        {RANKINGS.map((r, i) => (
          <motion.div
            key={r.username}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            className={`flex items-center gap-3 p-3 rounded-xl bg-boss-card border ${i === 0 ? 'border-boss-gold/40 shadow-boss-gold' : 'border-boss-border'}`}
          >
            <span className={`w-6 text-center font-black text-sm ${i === 0 ? 'text-boss-gold' : i === 1 ? 'text-blue-400' : i === 2 ? 'text-boss-orange' : 'text-boss-subtle'}`}>{r.rank}</span>
            <img src={r.avatar} alt={r.username} className="w-10 h-10 rounded-full object-cover" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-white font-bold text-sm">{r.username}</span>
                <span className="text-sm">{r.badge}</span>
              </div>
              <span className={`text-[11px] font-bold ${tierColors[r.tier] || tierColors.default}`}>{r.tier}</span>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                <Zap size={10} className="text-boss-orange" />
                <span className="text-boss-orange font-black text-sm">{r.power.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1 justify-end">
                <Trophy size={10} className="text-boss-muted" />
                <span className="text-boss-muted text-xs">{r.wins}W</span>
                {r.streak > 0 && (
                  <span className="text-boss-red text-[10px] font-bold ml-1">🔥{r.streak}</span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="px-4 mt-4 pb-4 text-center">
        <p className="text-boss-subtle text-xs">Rankings update every 24 hours</p>
      </div>
    </div>
  );
}
