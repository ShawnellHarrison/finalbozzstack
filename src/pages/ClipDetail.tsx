import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUp, Share2, Bookmark, Swords, ExternalLink } from 'lucide-react';
import AwardBadge from '../components/ui/AwardBadge';
import MemeModal from '../components/ui/MemeModal';
import { Clip, AWARDS, MEME_REACTIONS } from '../types';
import { useAuth } from '../contexts/AuthContext';

const MOCK_CLIP: Clip = {
  id: '1', user_id: '1', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
  thumbnail_url: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=600',
  title: 'INSANE 1v4 Clutch — No scope triple kill', description: 'They never saw it coming. 4 enemies, 1 mag, zero hesitation.',
  game: 'Call of Duty: Warzone', upvotes: 2450, wins: 18, losses: 3, streak: 5, power_level: 78, award_count: 7, view_count: 12400, created_at: '',
  duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
  video_width: null, video_height: null,
  profiles: { id: '1', username: 'xProKillz', avatar_url: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=200', bio: 'Pro gamer. Final Boss energy.', creator_monetized: true, monetization_plan: 'free', subscription_status: 'active', stripe_customer_id: '', support_cashapp: '$xProKillz', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: 'xProKillz', support_youtube: 'xProKillz', support_tiktok: '@xProKillz', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
};

const MOCK_REACTIONS = [
  { meme_type: 'final_boss', username: 'NightShade', avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100' },
  { meme_type: 'hes_him', username: 'LunaFPS', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100' },
  { meme_type: 'insane', username: 'ClutchQueen', avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100' },
  { meme_type: 'bro_cooked', username: 'Ghost94', avatar: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100' },
];

export default function ClipDetail() {
  useParams();
  const navigate = useNavigate();
  useAuth();
  const [clip] = useState<Clip>(MOCK_CLIP);
  const [upvotes] = useState(MOCK_CLIP.upvotes);
  const [upvoted, setUpvoted] = useState(false);
  const [muted, setMuted] = useState(true);
  const [memeOpen, setMemeOpen] = useState(false);
  const [reactions, setReactions] = useState(MOCK_REACTIONS);
  const [awardOpen, setAwardOpen] = useState(false);

  const powerPct = Math.min(100, clip.power_level);
  const supportLinks = [
    { key: 'support_cashapp', label: 'Cash App', icon: '💵', val: clip.profiles?.support_cashapp },
    { key: 'support_twitch', label: 'Twitch', icon: '🟣', val: clip.profiles?.support_twitch },
    { key: 'support_youtube', label: 'YouTube', icon: '▶️', val: clip.profiles?.support_youtube },
    { key: 'support_tiktok', label: 'TikTok', icon: '🎵', val: clip.profiles?.support_tiktok },
  ].filter((l) => l.val);

  return (
    <div className="min-h-screen bg-boss-black pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-boss-dark/95 backdrop-blur-md border-b border-boss-border">
        <div className="flex items-center gap-3 px-4 h-14">
          <button onClick={() => navigate(-1)} className="w-9 h-9 flex items-center justify-center rounded-full bg-boss-card border border-boss-border">
            <ArrowLeft size={16} className="text-boss-muted" />
          </button>
          <h1 className="flex-1 text-white font-black text-sm truncate">{clip.title}</h1>
          <button className="w-9 h-9 flex items-center justify-center rounded-full bg-boss-card border border-boss-border text-boss-muted">
            <Share2 size={15} />
          </button>
        </div>
      </div>

      {/* Video */}
      <div className="relative bg-black cursor-pointer" onClick={() => setMuted(!muted)}>
        <video src={clip.video_url} poster={clip.thumbnail_url ?? undefined} muted={muted} autoPlay loop playsInline className="w-full aspect-video object-cover" />
        {muted && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-white text-xs font-semibold">Tap to unmute</span>
          </div>
        )}
        {clip.streak > 0 && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-boss-red/90 rounded-full px-2 py-0.5">
            <span className="text-white text-[11px] font-bold">🔥 STREAK {clip.streak}</span>
          </div>
        )}
      </div>

      <div className="px-4 py-4">
        {/* Creator */}
        <div className="flex items-center gap-3 mb-3">
          <img src={clip.profiles?.avatar_url ?? ''} alt={clip.profiles?.username ?? ''} className="w-10 h-10 rounded-full border-2 border-boss-gold" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-sm">@{clip.profiles?.username}</span>
              {clip.profiles?.creator_monetized && (
                <span className="text-[9px] bg-boss-gold/20 border border-boss-gold/40 text-boss-gold px-1.5 py-0.5 rounded-full font-black uppercase">Creator</span>
              )}
            </div>
            <span className="text-boss-muted text-xs">{clip.game}</span>
          </div>
          <button className="px-3 py-1.5 rounded-xl border border-boss-border text-boss-muted text-xs font-bold">Follow</button>
        </div>

        {/* Title & description */}
        <h2 className="text-white font-black text-lg mb-1">{clip.title}</h2>
        <p className="text-boss-muted text-sm mb-3">{clip.description}</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          {[
            { label: 'Upvotes', value: upvotes.toLocaleString() },
            { label: 'Views', value: `${(clip.view_count / 1000).toFixed(1)}k` },
            { label: 'Wins', value: clip.wins },
          ].map(({ label, value }) => (
            <div key={label} className="bg-boss-card rounded-xl p-2 border border-boss-border text-center">
              <p className="text-white font-black text-base">{value}</p>
              <p className="text-boss-subtle text-[10px] uppercase">{label}</p>
            </div>
          ))}
        </div>

        {/* Power level */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-boss-subtle font-bold uppercase tracking-wider">Power Level</span>
            <span className="text-boss-orange font-bold">{powerPct}%</span>
          </div>
          <div className="h-2 bg-boss-border rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${powerPct}%` }} transition={{ duration: 0.8 }} className="h-full bg-gradient-to-r from-boss-red to-boss-orange rounded-full" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mb-4">
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setUpvoted(!upvoted)} className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm transition-all ${upvoted ? 'bg-boss-red text-white shadow-boss-red' : 'bg-boss-card border border-boss-border text-boss-muted'}`}>
            <ArrowUp size={16} /> {upvotes.toLocaleString()}
          </motion.button>
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setMemeOpen(true)} className="flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm bg-boss-card border border-boss-border text-boss-muted">
            😂 React
          </motion.button>
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setAwardOpen(true)} className="flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm bg-boss-card border border-boss-border text-boss-gold">
            🏆 Award
          </motion.button>
        </div>

        <div className="flex gap-2 mb-5">
          <motion.button whileTap={{ scale: 0.9 }} className="flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm border border-boss-red text-boss-red">
            <Swords size={15} /> Battle
          </motion.button>
          <motion.button whileTap={{ scale: 0.9 }} className="w-12 py-3 rounded-xl flex items-center justify-center bg-boss-card border border-boss-border text-boss-muted">
            <Bookmark size={15} />
          </motion.button>
        </div>

        {/* Awards */}
        {clip.award_count > 0 && (
          <div className="mb-4">
            <h3 className="text-boss-muted text-xs font-black uppercase tracking-wider mb-2">Awards</h3>
            <div className="flex flex-wrap gap-2">
              {AWARDS.slice(0, clip.award_count).map((a) => (
                <AwardBadge key={a.name} name={a.name} emoji={a.emoji} rarity={a.rarity} size="sm" />
              ))}
            </div>
          </div>
        )}

        {/* Support creator */}
        {clip.profiles?.creator_monetized && supportLinks.length > 0 && (
          <div className="mb-4 p-4 rounded-2xl bg-boss-card border border-boss-gold/30">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-boss-gold font-black text-sm animate-pulse">💸 Support this Creator</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {supportLinks.map((l) => (
                <motion.a key={l.key} href="#" whileTap={{ scale: 0.94 }} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-boss-border text-boss-text text-xs font-bold">
                  <span>{l.icon}</span>
                  <span>{l.label}</span>
                  <ExternalLink size={10} className="ml-auto text-boss-subtle" />
                </motion.a>
              ))}
            </div>
          </div>
        )}

        {/* Meme reactions */}
        <div className="mb-4">
          <h3 className="text-boss-muted text-xs font-black uppercase tracking-wider mb-3">Reactions</h3>
          <div className="space-y-2">
            {reactions.map((r, i) => {
              const meme = MEME_REACTIONS.find((m) => m.type === r.meme_type);
              if (!meme) return null;
              return (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-boss-border last:border-0">
                  <img src={r.avatar} alt={r.username} className="w-7 h-7 rounded-full" />
                  <span className="text-boss-muted text-xs">@{r.username}</span>
                  <div className="ml-auto flex items-center gap-1.5 bg-boss-card rounded-full px-3 py-1 border border-boss-border">
                    <span className="text-base">{meme.emoji}</span>
                    <span className="text-boss-text text-xs font-bold">{meme.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <MemeModal open={memeOpen} onClose={() => setMemeOpen(false)} onSelect={(m) => setReactions((prev) => [{ meme_type: m.type, username: 'You', avatar: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100' }, ...prev])} />

      {/* Award picker */}
      <AnimatePresence>
        {awardOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setAwardOpen(false)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, y: '100%' }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: '100%' }} transition={{ type: 'spring', damping: 25 }} className="fixed bottom-0 left-0 right-0 z-50 bg-boss-dark border-t border-boss-border rounded-t-3xl pb-safe">
              <div className="max-w-lg mx-auto px-5 pt-5 pb-6">
                <h3 className="text-white font-black text-lg uppercase mb-1">Give an Award</h3>
                <p className="text-boss-subtle text-xs mb-4">Awards boost clip visibility and prestige.</p>
                <div className="grid grid-cols-2 gap-2">
                  {AWARDS.map((a) => (
                    <motion.button key={a.name} whileTap={{ scale: 0.92 }} onClick={() => setAwardOpen(false)} className="flex items-center gap-2 p-3 rounded-xl bg-boss-card border border-boss-border hover:border-boss-gold transition-colors">
                      <span className="text-2xl">{a.emoji}</span>
                      <div className="text-left">
                        <p className="text-white text-xs font-bold leading-tight">{a.name}</p>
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
