import { motion } from 'framer-motion';
import { Crown, Flame, Trophy, Zap, Skull } from 'lucide-react';
import Header from '../components/layout/Header';

const HALL_OF_FAME = [
  { rank: 1, username: 'xProKillz', power: 12480, award: '👑 Final Boss', wins: 42, avatar: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100', game: 'Warzone' },
  { rank: 2, username: 'LunaFPS', power: 9680, award: '🔥 Global Boss', wins: 28, avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100', game: 'Fortnite' },
  { rank: 3, username: 'NightShade', power: 8750, award: '⚔️ Battle Demon', wins: 31, avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100', game: 'Apex Legends' },
];

const STATS = [
  { label: 'Active Battles', value: '2,841', icon: '⚔️' },
  { label: 'Total Clips', value: '48,293', icon: '🎮' },
  { label: 'Awards Given', value: '129,540', icon: '🏆' },
  { label: 'Online Now', value: '2,153', icon: '🔴' },
];

export default function FinalBoss() {
  return (
    <div className="min-h-screen bg-boss-black pb-20">
      <Header title="Final Boss" />

      {/* Epic hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.15)_0%,transparent_70%)]" />
        <div className="px-4 py-8 text-center relative z-10">
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 12 }}
          >
            <img src="/a22d54e4-cb76-4701-af6b-e07dd543eba1.png" alt="Final Boss" className="h-20 mx-auto mb-4" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-boss mb-2"
          >
            FINAL BOSS
          </motion.h1>
          <p className="text-boss-muted text-sm max-w-xs mx-auto">Only one can be #1. The elite of the elite. The last one standing.</p>
        </div>
      </div>

      {/* Live stats */}
      <div className="px-4 mb-5 grid grid-cols-2 gap-3">
        {STATS.map((s) => (
          <div key={s.label} className="bg-boss-card rounded-xl border border-boss-border p-3 text-center">
            <span className="text-2xl block mb-1">{s.icon}</span>
            <p className="text-white font-black text-lg">{s.value}</p>
            <p className="text-boss-subtle text-[11px] uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Hall of Fame */}
      <div className="px-4 mb-5">
        <div className="flex items-center gap-2 mb-3">
          <Crown size={16} className="text-boss-gold" />
          <h2 className="text-white font-black uppercase tracking-wider text-sm">Hall of Fame</h2>
        </div>
        <div className="space-y-3">
          {HALL_OF_FAME.map((boss, i) => (
            <motion.div
              key={boss.username}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-4 rounded-2xl border overflow-hidden ${i === 0 ? 'border-boss-gold/40 bg-boss-gold/5 shadow-boss-gold' : 'border-boss-border bg-boss-card'}`}
            >
              {i === 0 && (
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.1)_0%,transparent_60%)]" />
              )}
              <div className="flex items-center gap-3 relative z-10">
                <div className="text-2xl font-black w-8 text-center">{['👑', '⚔️', '🔥'][i]}</div>
                <img src={boss.avatar} alt={boss.username} className={`w-12 h-12 rounded-full object-cover border-2 ${i === 0 ? 'border-boss-gold' : 'border-boss-border'}`} />
                <div className="flex-1">
                  <p className={`font-black text-base ${i === 0 ? 'text-boss-gold' : 'text-white'}`}>{boss.username}</p>
                  <p className="text-boss-muted text-xs">{boss.award}</p>
                  <p className="text-boss-subtle text-[11px]">{boss.game}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <Zap size={11} className="text-boss-orange" />
                    <span className={`font-black text-base ${i === 0 ? 'text-boss-gold' : 'text-boss-orange'}`}>{boss.power.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1 justify-end mt-0.5">
                    <Trophy size={10} className="text-boss-muted" />
                    <span className="text-boss-muted text-xs">{boss.wins}W</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Weekly Clip of the Week */}
      <div className="px-4 mb-5">
        <div className="flex items-center gap-2 mb-3">
          <Flame size={16} className="text-boss-orange" />
          <h2 className="text-white font-black uppercase tracking-wider text-sm">Clip of the Week</h2>
        </div>
        <div className="relative rounded-2xl overflow-hidden border border-boss-red/30">
          <img src="https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Clip of the week" className="w-full aspect-video object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-boss-gold text-xs font-black uppercase tracking-widest">🏆 Weekly Champion</span>
            </div>
            <p className="text-white font-black text-lg">INSANE 1v4 Clutch</p>
            <p className="text-boss-muted text-xs">by @xProKillz · 12,480 power · 7 awards</p>
          </div>
        </div>
      </div>

      {/* Become the boss CTA */}
      <div className="px-4 pb-4">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-boss-red-dark to-boss-black border border-boss-red/30 text-center">
          <Skull size={32} className="text-boss-red mx-auto mb-2" />
          <h3 className="text-white font-black text-lg uppercase mb-1">Become the Final Boss</h3>
          <p className="text-boss-muted text-xs mb-4">Upload clips. Win battles. Climb the ranks. One can rule.</p>
          <motion.a href="/upload" whileTap={{ scale: 0.97 }} className="inline-block px-8 py-3 rounded-xl bg-gradient-boss text-white font-black uppercase tracking-wider shadow-boss-glow">
            Enter the Arena
          </motion.a>
        </div>
      </div>
    </div>
  );
}
