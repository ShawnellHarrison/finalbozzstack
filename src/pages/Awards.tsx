import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, X, Zap, Lock } from 'lucide-react';
import Header from '../components/layout/Header';
import AwardBadge from '../components/ui/AwardBadge';
import { AWARDS } from '../types';

const AWARD_WINNERS = [
  { award: AWARDS[0], username: 'xProKillz', clip: 'INSANE 1v4 Clutch', game: 'COD', avatar: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100', thumb: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { award: AWARDS[1], username: 'LunaFPS', clip: 'Final Zone Masterclass', game: 'Fortnite', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100', thumb: 'https://images.pexels.com/photos/1174746/pexels-photo-1174746.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { award: AWARDS[2], username: 'NightShade', clip: 'Shadow Strike Triple Kill', game: 'Apex', avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100', thumb: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { award: AWARDS[3], username: 'xProKillz', clip: 'INSANE 1v4 Clutch', game: 'COD', avatar: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100', thumb: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { award: AWARDS[4], username: 'ClutchQueen', clip: 'Impossible Outplay 1v5', game: 'Valorant', avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100', thumb: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { award: AWARDS[5], username: 'LunaFPS', clip: 'Final Zone Masterclass', game: 'Fortnite', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100', thumb: 'https://images.pexels.com/photos/1174746/pexels-photo-1174746.jpeg?auto=compress&cs=tinysrgb&w=300' },
];

const rarityOrder: Record<string, number> = { mythic: 0, legendary: 1, epic: 2, rare: 3, common: 4 };

const rarityMeta: Record<string, { color: string; bar: string; label: string }> = {
  mythic:    { color: 'text-boss-orange',  bar: 'bg-gradient-fire',  label: '🔴 MYTHIC' },
  legendary: { color: 'text-boss-gold',    bar: 'bg-gradient-gold',  label: '🟡 LEGENDARY' },
  epic:      { color: 'text-boss-red',     bar: 'bg-boss-red',       label: '🟠 EPIC' },
  rare:      { color: 'text-blue-400',     bar: 'bg-blue-500',       label: '🔵 RARE' },
  common:    { color: 'text-amber-400',    bar: 'bg-amber-600',      label: '🟤 COMMON' },
};

export default function Awards() {
  const [selected, setSelected] = useState<typeof AWARD_WINNERS[0] | null>(null);

  return (
    <div className="min-h-screen bg-boss-black pb-20">
      <Header title="Gaming Awards" />

      {/* ── HERO ── */}
      <div className="relative overflow-hidden px-4 py-5">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,215,0,0.8) 1px,transparent 1px),linear-gradient(90deg,rgba(255,215,0,0.8) 1px,transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-boss-gold to-transparent" />

        <div className="relative text-center">
          <motion.div initial={{ scale: 0, rotate: -15 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 12 }}>
            <Trophy size={56} className="text-boss-gold mx-auto mb-3 animate-float" />
          </motion.div>
          <h2 className="text-white font-black text-2xl uppercase tracking-widest mb-1">Award Vault</h2>
          <p className="text-boss-muted text-sm">Gaming Oscars · Esports MVP · Clip Legends</p>

          {/* Rarity legend */}
          <div className="flex items-center justify-center gap-3 mt-4">
            {(['mythic', 'legendary', 'epic', 'rare', 'common'] as const).map((r) => (
              <div key={r} className="flex flex-col items-center gap-1">
                <div className={`w-4 h-4 rounded ${rarityMeta[r].bar}`} />
                <span className={`text-[8px] font-black uppercase ${rarityMeta[r].color}`}>{r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── AWARD CATALOG ── */}
      <div className="px-4 mb-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-4 bg-gradient-boss rounded-full" />
          <h3 className="text-boss-text text-xs font-black uppercase tracking-widest">All Awards</h3>
        </div>
        <div className="grid grid-cols-1 gap-2">
          {AWARDS.sort((a, b) => rarityOrder[a.rarity] - rarityOrder[b.rarity]).map((award, i) => {
            const meta = rarityMeta[award.rarity];
            return (
              <motion.div
                key={award.name}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-boss-card border border-boss-border relative overflow-hidden"
              >
                {/* Left rarity stripe */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${meta.bar} rounded-l-xl`} />

                <div className="pl-2 text-3xl">{award.emoji}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-white font-black text-sm">{award.name}</span>
                    <span className={`text-[9px] font-black ${meta.color} uppercase`}>{meta.label}</span>
                  </div>
                  <p className="text-boss-subtle text-xs">{award.description}</p>
                </div>
                <Lock size={12} className="text-boss-border flex-none" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── RECENT WINNERS ── */}
      <div className="px-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-4 bg-gradient-gold rounded-full" />
          <h3 className="text-boss-text text-xs font-black uppercase tracking-widest">Recent Winners</h3>
        </div>
        <div className="space-y-2">
          {AWARD_WINNERS.map((w, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(w)}
              className="flex items-center gap-3 p-3 rounded-xl bg-boss-card border border-boss-border cursor-pointer hover:border-boss-gold/40 transition-colors"
            >
              <div className="relative flex-none">
                <img src={w.thumb} alt={w.clip} className="w-14 h-10 rounded-lg object-cover" />
                <div className="absolute -top-1.5 -right-1.5 text-xl leading-none">{w.award.emoji}</div>
                <div className="absolute bottom-0.5 left-0.5">
                  <span className="bg-black/70 text-[8px] font-black text-boss-muted px-1 rounded uppercase">🎮 {w.game}</span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-xs font-bold line-clamp-1">{w.clip}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <img src={w.avatar} alt={w.username} className="w-4 h-4 rounded-full" />
                  <span className="text-boss-muted text-[11px]">@{w.username}</span>
                </div>
              </div>
              <AwardBadge name={w.award.name} emoji={w.award.emoji} rarity={w.award.rarity} size="sm" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── AWARD DETAIL MODAL ── */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md" />
            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.75 }}
              transition={{ type: 'spring', damping: 18 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6"
            >
              <div className="w-full max-w-sm bg-boss-dark rounded-3xl border border-boss-gold/40 overflow-hidden"
                style={{ boxShadow: '0 0 60px rgba(255,215,0,0.15)' }}>

                {/* Scan line top */}
                <div className="h-px bg-gradient-to-r from-transparent via-boss-gold to-transparent" />

                <div className="p-6 text-center relative overflow-hidden">
                  {/* Grid bg */}
                  <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,215,0,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,215,0,1) 1px,transparent 1px)', backgroundSize: '20px 20px' }} />

                  <button onClick={() => setSelected(null)} className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-xl bg-boss-glass border border-boss-border text-boss-muted z-10">
                    <X size={14} />
                  </button>

                  <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', delay: 0.1 }} className="relative z-10">
                    <span className="text-8xl block mb-3">{selected.award.emoji}</span>
                  </motion.div>

                  <div className="relative z-10">
                    <p className="text-boss-gold text-[10px] font-black uppercase tracking-widest mb-1">🏆 ACHIEVEMENT UNLOCKED</p>
                    <h3 className="text-white font-black text-2xl uppercase mb-2">{selected.award.name}</h3>
                    <AwardBadge name="" emoji="" rarity={selected.award.rarity} size="sm" />
                    <p className="text-boss-muted text-sm mt-3">{selected.award.description}</p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-boss-glass border border-boss-border mb-4">
                    <div className="relative">
                      <img src={selected.thumb} alt={selected.clip} className="w-12 h-9 rounded-lg object-cover" />
                      <span className="absolute bottom-0.5 left-0.5 text-[8px] bg-black/70 text-boss-muted px-1 rounded font-bold">🎮 {selected.game}</span>
                    </div>
                    <div>
                      <p className="text-white text-xs font-bold">{selected.clip}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <img src={selected.avatar} alt="" className="w-4 h-4 rounded-full" />
                        <span className="text-boss-muted text-[11px]">@{selected.username}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-center">
                    <Zap size={14} className="text-boss-orange" />
                    <span className="text-boss-gold text-xs font-black uppercase tracking-wider">Clip Visibility Boosted</span>
                    <Zap size={14} className="text-boss-orange" />
                  </div>
                </div>

                <div className="h-px bg-gradient-to-r from-transparent via-boss-gold to-transparent" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
