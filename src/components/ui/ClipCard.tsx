import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp, Swords, Bookmark, Share2, Gamepad2, Zap, Trophy } from 'lucide-react';
import { Clip } from '../../types';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

interface ClipCardProps {
  clip: Clip;
  onMemeReact?: (clipId: string) => void;
  showBattleButton?: boolean;
}

// Maps game names to short chips
const GAME_CHIPS: Record<string, { label: string; emoji: string; color: string }> = {
  'Call of Duty: Warzone': { label: 'COD', emoji: '🎯', color: 'bg-green-900/60 text-green-400 border-green-700' },
  'Apex Legends':          { label: 'Apex', emoji: '🔫', color: 'bg-boss-red/20 text-boss-red border-boss-red/40' },
  'Fortnite':              { label: 'Fortnite', emoji: '🛡️', color: 'bg-blue-900/40 text-blue-400 border-blue-700' },
  'Valorant':              { label: 'Valorant', emoji: '⚡', color: 'bg-boss-orange/20 text-boss-orange border-boss-orange/40' },
  'League of Legends':     { label: 'LoL', emoji: '⚔️', color: 'bg-yellow-900/40 text-yellow-400 border-yellow-700' },
  'Counter-Strike 2':      { label: 'CS2', emoji: '💣', color: 'bg-orange-900/40 text-orange-400 border-orange-700' },
  'Minecraft':             { label: 'Minecraft', emoji: '🧱', color: 'bg-lime-900/40 text-lime-400 border-lime-700' },
  'GTA V':                 { label: 'GTA', emoji: '🚗', color: 'bg-yellow-900/40 text-yellow-400 border-yellow-700' },
  'Rocket League':         { label: 'RL', emoji: '🚀', color: 'bg-cyan-900/40 text-cyan-400 border-cyan-700' },
  'Overwatch 2':           { label: 'OW2', emoji: '🦸', color: 'bg-orange-900/40 text-orange-400 border-orange-700' },
};

export default function ClipCard({ clip, onMemeReact, showBattleButton = false }: ClipCardProps) {
  const { user } = useAuth();
  const [upvotes, setUpvotes] = useState(clip.upvotes);
  const [upvoted, setUpvoted] = useState(false);
  const [muted, setMuted] = useState(true);

  const gameChip = GAME_CHIPS[clip.game ?? ''] ?? { label: clip.game ?? '', emoji: '🎮', color: 'bg-boss-glass text-boss-muted border-boss-border' };
  const powerPct = Math.min(100, clip.power_level);

  async function handleUpvote() {
    if (!user) return;
    if (upvoted) {
      await supabase.from('upvotes').delete().eq('clip_id', clip.id).eq('user_id', user.id);
      setUpvotes((v) => v - 1);
    } else {
      await supabase.from('upvotes').insert({ clip_id: clip.id, user_id: user.id });
      setUpvotes((v) => v + 1);
    }
    setUpvoted(!upvoted);
  }

  const fmtNum = (n: number) => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl overflow-hidden border border-boss-border bg-boss-card"
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.6)' }}
    >
      {/* ── TOP META BAR ── */}
      <div className="px-3 py-2 flex items-center gap-2 border-b border-boss-border bg-boss-glass">
        {/* Game chip */}
        <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-black uppercase tracking-wide ${gameChip.color}`}>
          <span>{gameChip.emoji}</span>
          <span>{gameChip.label}</span>
        </div>

        <div className="flex-1" />

        {/* Streak */}
        {clip.streak > 0 && (
          <div className="flex items-center gap-0.5 bg-boss-red/20 border border-boss-red/40 rounded-full px-2 py-0.5">
            <Zap size={9} className="text-boss-red" />
            <span className="text-boss-red text-[10px] font-black">STREAK {clip.streak}</span>
          </div>
        )}

        {/* Award count */}
        {clip.award_count > 0 && (
          <div className="flex items-center gap-0.5 bg-boss-gold/10 border border-boss-gold/30 rounded-full px-2 py-0.5">
            <Trophy size={9} className="text-boss-gold" />
            <span className="text-boss-gold text-[10px] font-black">{clip.award_count}</span>
          </div>
        )}

        {/* Battle badge */}
        {clip.wins > 0 && (
          <div className="flex items-center gap-0.5 bg-boss-glass border border-boss-border rounded-full px-2 py-0.5">
            <Swords size={9} className="text-boss-orange" />
            <span className="text-boss-orange text-[10px] font-black">{clip.wins}W</span>
          </div>
        )}
      </div>

      {/* ── VIDEO ── */}
      <Link to={`/clip/${clip.id}`}>
        <div className="relative aspect-video bg-black cursor-pointer group" onClick={(e) => { e.preventDefault(); setMuted(!muted); }}>
          <video
            src={clip.video_url}
            poster={clip.thumbnail_url ?? undefined}
            muted={muted}
            autoPlay
            loop
            playsInline
            className="w-full h-full object-cover"
          />

          {/* HUD corners */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-boss-orange/50 rounded-tl" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-boss-orange/50 rounded-tr" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-boss-orange/50 rounded-bl" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-boss-orange/50 rounded-br" />

          {/* Unmute */}
          {muted && (
            <div className="absolute inset-0 flex items-end justify-center pb-3">
              <div className="bg-black/70 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1.5 border border-white/10">
                <Gamepad2 size={11} className="text-boss-orange" />
                <span className="text-white text-[11px] font-semibold">Tap to unmute</span>
              </div>
            </div>
          )}

          {/* Power level overlay — top left */}
          <div className="absolute top-2 left-2 flex flex-col gap-0.5 pointer-events-none">
            <div className="bg-black/60 backdrop-blur-sm rounded px-1.5 py-0.5 text-[9px] text-boss-orange font-black uppercase tracking-wider">
              PWR {powerPct}%
            </div>
          </div>

          {/* View count */}
          <div className="absolute top-2 right-2">
            <span className="bg-black/60 backdrop-blur-sm rounded px-1.5 py-0.5 text-[9px] text-boss-muted font-bold">
              {fmtNum(clip.view_count)} views
            </span>
          </div>
        </div>
      </Link>

      {/* ── INFO ── */}
      <div className="px-3 pt-3 pb-1">
        <div className="flex items-start gap-2 mb-2">
          <Link to={`/profile?id=${clip.user_id}`} className="flex-none">
            <img
              src={clip.profiles?.avatar_url ?? ''}
              alt={clip.profiles?.username ?? ''}
              className={`w-8 h-8 rounded-full object-cover border ${clip.profiles?.creator_monetized ? 'border-boss-gold' : 'border-boss-border'}`}
            />
          </Link>
          <div className="flex-1 min-w-0">
            <Link to={`/clip/${clip.id}`}>
              <h3 className="text-boss-text font-bold text-sm leading-snug line-clamp-1 hover:text-boss-orange transition-colors">{clip.title}</h3>
            </Link>
            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
              <Link to={`/profile?id=${clip.user_id}`}>
                <span className="text-boss-muted text-[11px] hover:text-boss-orange transition-colors">@{clip.profiles?.username}</span>
              </Link>
              {clip.profiles?.creator_monetized && (
                <span className="text-[8px] bg-boss-gold/10 border border-boss-gold/30 text-boss-gold px-1.5 py-0.5 rounded-full font-black uppercase tracking-wider">Creator</span>
              )}
            </div>
          </div>
        </div>

        {/* Power bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-boss-subtle text-[9px] font-black uppercase tracking-widest">Power Level</span>
            <span className="text-boss-orange text-[10px] font-black">{powerPct}%</span>
          </div>
          <div className="h-1 bg-boss-border rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${powerPct}%` }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="h-full bg-gradient-boss rounded-full"
            />
          </div>
        </div>
      </div>

      {/* ── ACTIONS ── */}
      <div className="px-3 pb-3 flex items-center gap-1.5">
        {/* Upvote */}
        <motion.button
          whileTap={{ scale: 0.82 }}
          onClick={handleUpvote}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wide transition-all ${
            upvoted
              ? 'bg-boss-red text-white shadow-boss-red'
              : 'bg-boss-glass border border-boss-border text-boss-muted hover:text-boss-red hover:border-boss-red/50'
          }`}
        >
          <ArrowUp size={13} />
          {fmtNum(upvotes)}
        </motion.button>

        {/* React */}
        <motion.button
          whileTap={{ scale: 0.82 }}
          onClick={() => onMemeReact?.(clip.id)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wide bg-boss-glass border border-boss-border text-boss-muted hover:text-boss-orange hover:border-boss-orange/50 transition-all"
        >
          <span>😂</span> React
        </motion.button>

        <div className="flex-1" />

        {showBattleButton && (
          <motion.button
            whileTap={{ scale: 0.82 }}
            className="flex items-center gap-1 px-2.5 py-2 rounded-xl border border-boss-red text-boss-red text-xs font-black uppercase hover:bg-boss-red hover:text-white transition-all"
          >
            <Swords size={11} /> Battle
          </motion.button>
        )}
        <motion.button whileTap={{ scale: 0.82 }} className="w-8 h-8 flex items-center justify-center rounded-xl bg-boss-glass border border-boss-border text-boss-muted hover:text-boss-gold transition-colors">
          <Bookmark size={13} />
        </motion.button>
        <motion.button whileTap={{ scale: 0.82 }} className="w-8 h-8 flex items-center justify-center rounded-xl bg-boss-glass border border-boss-border text-boss-muted hover:text-boss-orange transition-colors">
          <Share2 size={13} />
        </motion.button>
      </div>
    </motion.div>
  );
}
