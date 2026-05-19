import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trophy, Users, Share2 } from 'lucide-react';
import { Battle } from '../types';
import { useAuth } from '../contexts/AuthContext';

const MOCK_BATTLE: Battle = {
  id: '1', creator_id: '1', battle_title: 'Clutch Masters: Who wins?',
  clip_a_id: '1', clip_b_id: '2', votes_a: 847, votes_b: 532,
  winner_clip_id: null, battle_status: 'active', created_at: '',
  clip_a: {
    id: '1', user_id: '1', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', title: 'INSANE 1v4 Clutch',
    description: 'They never saw it coming', game: 'Warzone',
    thumbnail_url: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=600',
    upvotes: 2450, wins: 18, losses: 3, streak: 5, power_level: 78, award_count: 7, view_count: 12400, created_at: '',
    duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
    video_width: null, video_height: null,
    profiles: { id: '1', username: 'xProKillz', avatar_url: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100', bio: '', creator_monetized: true, monetization_plan: 'free', subscription_status: 'active', stripe_customer_id: '', support_cashapp: '$xProKillz', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: 'xProKillz', support_youtube: '', support_tiktok: '', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
  },
  clip_b: {
    id: '2', user_id: '2', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', title: 'Shadow Strike Triple Kill',
    description: 'Stealth mode activated', game: 'Apex Legends',
    thumbnail_url: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=600',
    upvotes: 1890, wins: 14, losses: 5, streak: 3, power_level: 65, award_count: 4, view_count: 8900, created_at: '',
    duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
    video_width: null, video_height: null,
    profiles: { id: '2', username: 'NightShade', avatar_url: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100', bio: '', creator_monetized: false, monetization_plan: 'free', subscription_status: 'inactive', stripe_customer_id: '', support_cashapp: '', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: '', support_youtube: '', support_tiktok: '', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
  },
};

const VOTE_CATEGORIES = [
  { id: 'winner', label: 'Which clip wins?' },
  { id: 'funniest', label: 'Funniest clip?' },
  { id: 'clutch', label: 'Hardest clutch?' },
  { id: 'fail', label: 'Best fail?' },
  { id: 'savage', label: 'Most savage?' },
];

export default function BattleDetail() {
  useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [battle] = useState<Battle>(MOCK_BATTLE);
  const [votesA, setVotesA] = useState(MOCK_BATTLE.votes_a);
  const [votesB, setVotesB] = useState(MOCK_BATTLE.votes_b);
  const [voted, setVoted] = useState<'a' | 'b' | null>(null);
  const [category, setCategory] = useState('winner');
  const [mutedA, setMutedA] = useState(true);
  const [mutedB, setMutedB] = useState(true);
  const [showWinner, setShowWinner] = useState(false);

  const total = votesA + votesB;
  const pctA = total > 0 ? Math.round((votesA / total) * 100) : 50;
  const pctB = 100 - pctA;

  async function handleVote(side: 'a' | 'b') {
    if (voted) return;
    if (!user) { navigate('/login'); return; }
    if (side === 'a') setVotesA((v) => v + 1);
    else setVotesB((v) => v + 1);
    setVoted(side);
    setShowWinner(true);
    setTimeout(() => setShowWinner(false), 2000);
  }

  return (
    <div className="min-h-screen bg-boss-black pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-boss-dark/95 backdrop-blur-md border-b border-boss-border">
        <div className="flex items-center gap-3 px-4 h-14">
          <button onClick={() => navigate(-1)} className="w-9 h-9 flex items-center justify-center rounded-full bg-boss-card border border-boss-border">
            <ArrowLeft size={16} className="text-boss-muted" />
          </button>
          <h1 className="flex-1 text-white font-black text-sm uppercase truncate">{battle.battle_title}</h1>
          <div className="flex items-center gap-1 text-boss-muted text-xs">
            <Users size={12} />
            <span>{total.toLocaleString()}</span>
          </div>
          <button className="w-9 h-9 flex items-center justify-center rounded-full bg-boss-card border border-boss-border text-boss-muted">
            <Share2 size={15} />
          </button>
        </div>
      </div>

      {/* Live badge */}
      <div className="px-4 py-2 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-boss-red animate-pulse" />
        <span className="text-boss-red text-xs font-black uppercase tracking-widest">Live Battle</span>
      </div>

      {/* Vote category */}
      <div className="px-4 mb-3 overflow-x-auto no-scrollbar flex gap-2">
        {VOTE_CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            className={`flex-none px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border ${category === c.id ? 'bg-boss-red border-boss-red text-white shadow-boss-red' : 'bg-boss-card border-boss-border text-boss-muted'}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* VS clips */}
      <div className="px-3 grid grid-cols-[1fr_auto_1fr] gap-2 items-start mb-4">
        {/* Clip A */}
        <div className="flex flex-col gap-2">
          <div className="relative rounded-2xl overflow-hidden bg-boss-card border border-boss-border cursor-pointer" onClick={() => setMutedA(!mutedA)}>
            <video src={battle.clip_a?.video_url} poster={battle.clip_a?.thumbnail_url ?? undefined} muted={mutedA} autoPlay loop playsInline className="w-full aspect-[9/16] object-cover" />
            {mutedA && <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/60 rounded-full px-2 py-0.5 text-white text-[10px]">Tap to unmute</div>}
            {voted === 'a' && (
              <div className="absolute inset-0 border-2 border-boss-red rounded-2xl flex items-center justify-center bg-boss-red/10">
                <Trophy size={32} className="text-boss-red" />
              </div>
            )}
          </div>
          <div className="text-center">
            <p className="text-white text-xs font-bold leading-tight">{battle.clip_a?.title}</p>
            <p className="text-boss-muted text-[11px]">@{battle.clip_a?.profiles?.username}</p>
            {voted && <p className="text-boss-red font-black text-xl mt-1">{pctA}%</p>}
          </div>
          {!voted && (
            <motion.button whileTap={{ scale: 0.94 }} onClick={() => handleVote('a')} className="py-2.5 rounded-xl bg-boss-red text-white font-black text-sm uppercase shadow-boss-red">
              Vote This ↑
            </motion.button>
          )}
        </div>

        {/* VS */}
        <div className="flex flex-col items-center pt-8 gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-boss flex items-center justify-center shadow-boss-glow">
            <span className="text-white font-black text-xs">VS</span>
          </div>
        </div>

        {/* Clip B */}
        <div className="flex flex-col gap-2">
          <div className="relative rounded-2xl overflow-hidden bg-boss-card border border-boss-border cursor-pointer" onClick={() => setMutedB(!mutedB)}>
            <video src={battle.clip_b?.video_url} poster={battle.clip_b?.thumbnail_url ?? undefined} muted={mutedB} autoPlay loop playsInline className="w-full aspect-[9/16] object-cover" />
            {mutedB && <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/60 rounded-full px-2 py-0.5 text-white text-[10px]">Tap to unmute</div>}
            {voted === 'b' && (
              <div className="absolute inset-0 border-2 border-boss-orange rounded-2xl flex items-center justify-center bg-boss-orange/10">
                <Trophy size={32} className="text-boss-orange" />
              </div>
            )}
          </div>
          <div className="text-center">
            <p className="text-white text-xs font-bold leading-tight">{battle.clip_b?.title}</p>
            <p className="text-boss-muted text-[11px]">@{battle.clip_b?.profiles?.username}</p>
            {voted && <p className="text-boss-orange font-black text-xl mt-1">{pctB}%</p>}
          </div>
          {!voted && (
            <motion.button whileTap={{ scale: 0.94 }} onClick={() => handleVote('b')} className="py-2.5 rounded-xl bg-boss-orange text-white font-black text-sm uppercase shadow-boss-orange">
              Vote This ↑
            </motion.button>
          )}
        </div>
      </div>

      {/* Vote bar */}
      {voted && (
        <div className="px-4 mb-4">
          <div className="h-3 rounded-full overflow-hidden bg-boss-border flex">
            <motion.div initial={{ width: '50%' }} animate={{ width: `${pctA}%` }} transition={{ duration: 0.8 }} className="h-full bg-boss-red rounded-l-full" />
            <motion.div initial={{ width: '50%' }} animate={{ width: `${pctB}%` }} transition={{ duration: 0.8 }} className="h-full bg-boss-orange rounded-r-full" />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-boss-red text-xs font-bold">{votesA.toLocaleString()} votes</span>
            <span className="text-boss-orange text-xs font-bold">{votesB.toLocaleString()} votes</span>
          </div>
        </div>
      )}

      {/* Winner animation */}
      <AnimatePresence>
        {showWinner && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: -50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -50 }}
            className="fixed top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 text-center pointer-events-none"
          >
            <div className="bg-boss-dark border-2 border-boss-gold rounded-3xl px-8 py-4 shadow-boss-gold">
              <p className="text-boss-gold font-black text-xl uppercase">Vote Cast!</p>
              <p className="text-white text-sm">⚡ Visibility Boosted</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
