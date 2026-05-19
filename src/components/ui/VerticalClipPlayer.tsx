import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Volume2, VolumeX, Swords, Share2, Trophy, Gamepad2, Zap } from 'lucide-react';
import MemeModal from './MemeModal';
import AwardBadge from './AwardBadge';
import { Clip, AWARDS } from '../../types';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

interface VerticalClipPlayerProps {
  clip: Clip;
  active: boolean; // only play when this card is visible
  onMemeReact?: () => void;
}

const GAME_CHIPS: Record<string, { label: string; emoji: string }> = {
  'Call of Duty: Warzone': { label: 'COD',      emoji: '🎯' },
  'Apex Legends':          { label: 'Apex',     emoji: '🔫' },
  'Fortnite':              { label: 'Fortnite', emoji: '🛡️' },
  'Valorant':              { label: 'Valorant', emoji: '⚡' },
  'League of Legends':     { label: 'LoL',      emoji: '⚔️' },
  'Counter-Strike 2':      { label: 'CS2',      emoji: '💣' },
  'Minecraft':             { label: 'MC',       emoji: '🧱' },
  'GTA V':                 { label: 'GTA',      emoji: '🚗' },
  'Rocket League':         { label: 'RL',       emoji: '🚀' },
  'Overwatch 2':           { label: 'OW2',      emoji: '🦸' },
};

export default function VerticalClipPlayer({ clip, active, onMemeReact }: VerticalClipPlayerProps) {
  const { user } = useAuth();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [upvotes, setUpvotes] = useState(clip.upvotes);
  const [upvoted, setUpvoted] = useState(false);
  const [memeOpen, setMemeOpen] = useState(false);
  const [awardOpen, setAwardOpen] = useState(false);
  const [showUnmuteTip, setShowUnmuteTip] = useState(true);
  const [doubleTapFlash, setDoubleTapFlash] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const tapTimer = useRef<ReturnType<typeof setTimeout>>();

  const gameChip = GAME_CHIPS[clip.game ?? ''] ?? { label: (clip.game ?? '').split(':')[0] || 'Game', emoji: '🎮' };

  // Play/pause based on visibility
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (active) {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [active]);

  // Hide unmute tip after 3s
  useEffect(() => {
    if (active) {
      const t = setTimeout(() => setShowUnmuteTip(false), 3000);
      return () => clearTimeout(t);
    }
  }, [active]);

  function toggleMute() {
    setMuted((m) => !m);
    setShowUnmuteTip(false);
  }

  // Double-tap to upvote
  function handleVideoTap() {
    setTapCount((c) => c + 1);
    clearTimeout(tapTimer.current);
    tapTimer.current = setTimeout(() => {
      setTapCount(0);
    }, 300);
  }

  useEffect(() => {
    if (tapCount >= 2) {
      setTapCount(0);
      setDoubleTapFlash(true);
      setTimeout(() => setDoubleTapFlash(false), 700);
      if (!upvoted) handleUpvote();
    }
  }, [tapCount]);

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
    <div className="relative w-full h-full bg-black overflow-hidden select-none">
      {/* ── VIDEO ── */}
      <video
        ref={videoRef}
        src={clip.video_url}
        poster={clip.thumbnail_url ?? undefined}
        muted={muted}
        loop
        playsInline
        preload="auto"
        onClick={handleVideoTap}
        className="absolute inset-0 w-full h-full object-cover cursor-pointer"
      />

      {/* Double-tap heart flash */}
      <AnimatePresence>
        {doubleTapFlash && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
          >
            <span className="text-8xl drop-shadow-lg">⬆️</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HUD corner marks */}
      <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-boss-orange/50 pointer-events-none z-10" />
      <div className="absolute top-3 right-14 w-5 h-5 border-t-2 border-r-2 border-boss-orange/50 pointer-events-none z-10" />
      <div className="absolute bottom-24 left-3 w-5 h-5 border-b-2 border-l-2 border-boss-orange/50 pointer-events-none z-10" />

      {/* ── TOP BAR ── */}
      <div className="absolute top-0 left-0 right-0 z-10 pt-safe px-4 pt-3 flex items-center justify-between"
        style={{ background: 'linear-gradient(180deg,rgba(0,0,0,0.7) 0%,transparent 100%)' }}>
        {/* Game chip */}
        <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-sm border border-white/10 rounded-full px-2.5 py-1">
          <span className="text-sm">{gameChip.emoji}</span>
          <span className="text-white text-[11px] font-black uppercase tracking-wide">{gameChip.label}</span>
          <Gamepad2 size={10} className="text-boss-orange" />
        </div>

        {/* Streak + Awards */}
        <div className="flex items-center gap-1.5">
          {clip.streak > 0 && (
            <div className="flex items-center gap-1 bg-boss-red/80 backdrop-blur-sm rounded-full px-2 py-0.5">
              <Zap size={9} className="text-white" />
              <span className="text-white text-[10px] font-black">STREAK {clip.streak}</span>
            </div>
          )}
          {clip.award_count > 0 && (
            <div className="flex items-center gap-1 bg-boss-gold/80 backdrop-blur-sm rounded-full px-2 py-0.5">
              <Trophy size={9} className="text-black" />
              <span className="text-black text-[10px] font-black">{clip.award_count}</span>
            </div>
          )}
        </div>
      </div>

      {/* ── RIGHT ACTION BAR ── */}
      <div className="absolute right-3 bottom-28 z-10 flex flex-col items-center gap-5">

        {/* Creator avatar */}
        <Link to={`/profile?id=${clip.user_id}`} onClick={(e) => e.stopPropagation()}>
          <div className="relative">
            <div className={`w-11 h-11 rounded-full overflow-hidden border-2 ${clip.profiles?.creator_monetized ? 'border-boss-gold' : 'border-white/60'}`}>
              <img
                src={clip.profiles?.avatar_url ?? ''}
                alt={clip.profiles?.username ?? ''}
                className="w-full h-full object-cover bg-boss-glass"
              />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-boss flex items-center justify-center shadow-boss-red">
              <span className="text-white text-[10px] font-black">+</span>
            </div>
          </div>
        </Link>

        {/* Upvote */}
        <motion.button whileTap={{ scale: 0.75 }} onClick={(e) => { e.stopPropagation(); handleUpvote(); }} className="flex flex-col items-center gap-1">
          <div className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${upvoted ? 'bg-boss-red shadow-boss-red' : 'bg-black/50 backdrop-blur-sm border border-white/20'}`}>
            <ArrowUp size={22} className={upvoted ? 'text-white' : 'text-white'} />
          </div>
          <span className="text-white text-[11px] font-black drop-shadow">{fmtNum(upvotes)}</span>
        </motion.button>

        {/* Meme React */}
        <motion.button whileTap={{ scale: 0.75 }} onClick={(e) => { e.stopPropagation(); setMemeOpen(true); onMemeReact?.(); }} className="flex flex-col items-center gap-1">
          <div className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center">
            <span className="text-2xl leading-none">😂</span>
          </div>
          <span className="text-white text-[11px] font-black drop-shadow">React</span>
        </motion.button>

        {/* Award */}
        <motion.button whileTap={{ scale: 0.75 }} onClick={(e) => { e.stopPropagation(); setAwardOpen(true); }} className="flex flex-col items-center gap-1">
          <div className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center">
            <Trophy size={22} className="text-boss-gold" />
          </div>
          <span className="text-white text-[11px] font-black drop-shadow">Award</span>
        </motion.button>

        {/* Battle */}
        <motion.button whileTap={{ scale: 0.75 }} className="flex flex-col items-center gap-1">
          <div className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-sm border border-boss-red/40 flex items-center justify-center">
            <Swords size={20} className="text-boss-red" />
          </div>
          <span className="text-white text-[11px] font-black drop-shadow">Battle</span>
        </motion.button>

        {/* Share */}
        <motion.button whileTap={{ scale: 0.75 }} className="flex flex-col items-center gap-1">
          <div className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center">
            <Share2 size={20} className="text-white" />
          </div>
          <span className="text-white text-[11px] font-black drop-shadow">Share</span>
        </motion.button>
      </div>

      {/* ── BOTTOM INFO ── */}
      <div className="absolute bottom-0 left-0 right-16 z-10 px-4 pb-24 pt-16"
        style={{ background: 'linear-gradient(0deg,rgba(0,0,0,0.85) 0%,rgba(0,0,0,0.4) 70%,transparent 100%)' }}>

        {/* Creator name + follow */}
        <div className="flex items-center gap-2 mb-2">
          <Link to={`/profile?id=${clip.user_id}`} onClick={(e) => e.stopPropagation()}>
            <span className="text-white font-black text-sm">@{clip.profiles?.username}</span>
          </Link>
          {clip.profiles?.creator_monetized && (
            <span className="text-[8px] bg-boss-gold/20 border border-boss-gold/40 text-boss-gold px-1.5 py-0.5 rounded-full font-black uppercase">Creator</span>
          )}
        </div>

        {/* Title */}
        <p className="text-white font-bold text-sm leading-snug line-clamp-2 mb-2">{clip.title}</p>

        {/* Awards row */}
        {clip.award_count > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {AWARDS.slice(0, Math.min(clip.award_count, 3)).map((a) => (
              <AwardBadge key={a.name} name={a.name} emoji={a.emoji} rarity={a.rarity} size="sm" />
            ))}
          </div>
        )}

        {/* Support creator */}
        {clip.profiles?.creator_monetized && clip.profiles?.support_cashapp && (
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 bg-boss-gold/20 border border-boss-gold/40 rounded-full px-3 py-1.5"
          >
            <span className="text-boss-gold text-sm animate-pulse">💸</span>
            <span className="text-boss-gold text-[11px] font-black uppercase tracking-wide">Support Creator</span>
          </motion.button>
        )}

        {/* Power level bar */}
        <div className="mt-3">
          <div className="flex justify-between text-[9px] mb-1">
            <span className="text-white/50 font-bold uppercase tracking-widest">Power Level</span>
            <span className="text-boss-orange font-black">{clip.power_level}%</span>
          </div>
          <div className="h-0.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${clip.power_level}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-boss rounded-full"
            />
          </div>
        </div>
      </div>

      {/* ── MUTE TOGGLE ── */}
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={(e) => { e.stopPropagation(); toggleMute(); }}
        className="absolute top-14 right-4 z-20 w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm border border-white/15 flex items-center justify-center"
      >
        {muted ? <VolumeX size={16} className="text-white" /> : <Volume2 size={16} className="text-boss-orange" />}
      </motion.button>

      {/* ── UNMUTE TIP ── */}
      <AnimatePresence>
        {showUnmuteTip && muted && active && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute top-[60px] left-1/2 -translate-x-1/2 z-20 bg-black/70 backdrop-blur-sm border border-white/15 rounded-full px-4 py-2 flex items-center gap-2 pointer-events-none"
          >
            <VolumeX size={13} className="text-boss-orange" />
            <span className="text-white text-[11px] font-semibold whitespace-nowrap">Tap to unmute</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <MemeModal open={memeOpen} onClose={() => setMemeOpen(false)} onSelect={() => {}} />

      {/* Award picker sheet */}
      <AnimatePresence>
        {awardOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setAwardOpen(false)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 28 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-boss-dark border-t border-boss-border rounded-t-3xl max-h-[70vh] overflow-y-auto no-scrollbar">
              <div className="max-w-lg mx-auto px-5 pt-5 pb-8">
                <div className="w-10 h-1 bg-boss-border rounded-full mx-auto mb-4" />
                <h3 className="text-white font-black text-lg uppercase mb-1">Give an Award</h3>
                <p className="text-boss-subtle text-xs mb-4">Awards boost clip visibility and ranking.</p>
                <div className="grid grid-cols-2 gap-2">
                  {AWARDS.map((a) => (
                    <motion.button key={a.name} whileTap={{ scale: 0.92 }} onClick={() => setAwardOpen(false)}
                      className="flex items-center gap-2 p-3 rounded-xl bg-boss-glass border border-boss-border hover:border-boss-gold transition-colors">
                      <span className="text-2xl">{a.emoji}</span>
                      <div className="text-left min-w-0">
                        <p className="text-white text-xs font-bold leading-tight truncate">{a.name}</p>
                        <AwardBadge name="" emoji="" rarity={a.rarity} size="sm" />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
