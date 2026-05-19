import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Gamepad2, Swords, Trophy, ChevronRight } from 'lucide-react';
import Header from '../components/layout/Header';
import FeedTabs from '../components/ui/FeedTabs';
import ClipCard from '../components/ui/ClipCard';
import BattleCard from '../components/ui/BattleCard';
import MemeModal from '../components/ui/MemeModal';
import { Clip, Battle } from '../types';

const TABS = [
  { id: 'trending',  label: 'Trending',      emoji: '🔥' },
  { id: 'battles',   label: 'Battles',        emoji: '⚔️' },
  { id: 'clips',     label: 'Clips',          emoji: '🎮' },
  { id: 'finalboss', label: 'Final Boss',     emoji: '👑' },
  { id: 'memes',     label: 'Meme Reactions', emoji: '😂' },
  { id: 'awards',    label: 'Award Winners',  emoji: '🏆' },
];

const GAME_CHIPS = [
  { label: 'COD',       emoji: '🎯', color: 'border-green-600   text-green-400' },
  { label: 'Apex',      emoji: '🔫', color: 'border-boss-red    text-boss-red' },
  { label: 'Fortnite',  emoji: '🛡️', color: 'border-blue-500   text-blue-400' },
  { label: 'Valorant',  emoji: '⚡', color: 'border-boss-orange text-boss-orange' },
  { label: 'Minecraft', emoji: '🧱', color: 'border-lime-500    text-lime-400' },
  { label: 'GTA',       emoji: '🚗', color: 'border-yellow-500  text-yellow-400' },
  { label: '2K',        emoji: '🏀', color: 'border-orange-500  text-orange-400' },
  { label: 'FIFA',      emoji: '⚽', color: 'border-emerald-500 text-emerald-400' },
  { label: 'Retro',     emoji: '🕹️', color: 'border-pink-500   text-pink-400' },
  { label: 'Indie',     emoji: '👾', color: 'border-cyan-500    text-cyan-400' },
];

const MOCK_CLIPS: Clip[] = [
  {
    id: '1', user_id: '1', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail_url: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'INSANE 1v4 Clutch — No scope triple kill', description: 'They never saw it coming', game: 'Call of Duty: Warzone',
    upvotes: 2450, wins: 18, losses: 3, streak: 5, power_level: 78, award_count: 7, view_count: 12400, created_at: '',
    duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
    video_width: null, video_height: null,
    profiles: { id: '1', username: 'xProKillz', avatar_url: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100', bio: '', creator_monetized: true, monetization_plan: 'free', subscription_status: 'active', stripe_customer_id: '', support_cashapp: '$xProKillz', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: 'xProKillz', support_youtube: '', support_tiktok: '', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
  },
  {
    id: '2', user_id: '2', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail_url: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Shadow Strike — Triple Kill in 3 seconds', description: 'Stealth mode activated', game: 'Apex Legends',
    upvotes: 1890, wins: 14, losses: 5, streak: 3, power_level: 65, award_count: 4, view_count: 8900, created_at: '',
    duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
    video_width: null, video_height: null,
    profiles: { id: '2', username: 'NightShade', avatar_url: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100', bio: '', creator_monetized: false, monetization_plan: 'free', subscription_status: 'inactive', stripe_customer_id: '', support_cashapp: '', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: '', support_youtube: '', support_tiktok: '', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
  },
  {
    id: '3', user_id: '3', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail_url: 'https://images.pexels.com/photos/1174746/pexels-photo-1174746.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Final Zone Masterclass — Won with 1HP', description: 'Last man standing', game: 'Fortnite',
    upvotes: 3100, wins: 22, losses: 2, streak: 8, power_level: 92, award_count: 11, view_count: 18700, created_at: '',
    duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
    video_width: null, video_height: null,
    profiles: { id: '3', username: 'LunaFPS', avatar_url: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100', bio: '', creator_monetized: true, monetization_plan: 'free', subscription_status: 'active', stripe_customer_id: '', support_cashapp: '', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: 'LunaFPS', support_twitch: 'LunaFPS', support_youtube: 'LunaFPS', support_tiktok: '@LunaFPS', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
  },
];

const MOCK_BATTLES: Battle[] = [
  {
    id: '1', creator_id: '1', battle_title: 'Clutch Masters: Who wins?',
    clip_a_id: '1', clip_b_id: '2', votes_a: 847, votes_b: 532,
    winner_clip_id: null, battle_status: 'active', created_at: '',
    clip_a: MOCK_CLIPS[0], clip_b: MOCK_CLIPS[1],
  },
  {
    id: '2', creator_id: '3', battle_title: 'Sniper vs Rusher — Vote!',
    clip_a_id: '3', clip_b_id: '1', votes_a: 421, votes_b: 893,
    winner_clip_id: null, battle_status: 'active', created_at: '',
    clip_a: MOCK_CLIPS[2], clip_b: MOCK_CLIPS[0],
  },
];

const LIVE_STATS = [
  { label: 'Live Battles', value: '284',  icon: '⚔️' },
  { label: 'Clips Today',  value: '1.2k', icon: '🎮' },
  { label: 'Online',       value: '2.1k', icon: '🔴' },
];

export default function Arena() {
  const [activeTab, setActiveTab] = useState('trending');
  const [memeTarget, setMemeTarget] = useState<string | null>(null);
  const [activeChip, setActiveChip] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-boss-black pb-20">
      <Header showSearch />

      {/* ── HERO ── */}
      <div className="relative overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,60,0,0.8) 1px,transparent 1px),linear-gradient(90deg,rgba(255,60,0,0.8) 1px,transparent 1px)', backgroundSize: '32px 32px' }} />

        {/* Red top glow */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-boss-red to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-hud" />

        <div className="relative z-10 px-4 pt-5 pb-4">

          {/* Live status bar */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 bg-boss-glass border border-boss-red/30 rounded-full px-3 py-1.5">
              <span className="w-2 h-2 rounded-full bg-boss-red animate-pulse" />
              <span className="text-boss-red text-[11px] font-black uppercase tracking-widest">Live Gaming Arena</span>
            </div>
            <div className="flex items-center gap-1 text-boss-subtle text-[11px]">
              <Gamepad2 size={11} className="text-boss-orange" />
              <span>2,153 online</span>
            </div>
          </div>

          {/* Main headline */}
          <div className="mb-4">
            <h1 className="text-4xl font-black uppercase leading-none tracking-tight mb-1">
              <span className="text-boss-text">GAMING</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-boss">CLIP ARENA</span>
            </h1>
            <p className="text-boss-muted text-sm font-semibold">Upload clips. Battle. Win awards. Become legend.</p>
          </div>

          {/* Live stats row */}
          <div className="flex gap-2 mb-4">
            {LIVE_STATS.map((s) => (
              <div key={s.label} className="flex-1 bg-boss-glass border border-boss-border rounded-xl p-2.5 text-center">
                <div className="text-base mb-0.5">{s.icon}</div>
                <div className="text-white font-black text-sm">{s.value}</div>
                <div className="text-boss-subtle text-[9px] uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex gap-2 mb-4">
            <Link to="/clips" className="flex-1">
              <motion.button whileTap={{ scale: 0.95 }}
                className="w-full py-3 rounded-xl bg-boss-glass border border-boss-border text-boss-text font-black uppercase text-sm tracking-wide flex items-center justify-center gap-2 hover:border-boss-orange transition-colors">
                <Gamepad2 size={16} className="text-boss-orange" />
                Watch Clips
              </motion.button>
            </Link>
            <Link to="/battles" className="flex-1">
              <motion.button whileTap={{ scale: 0.95 }}
                className="w-full py-3 rounded-xl bg-gradient-boss text-white font-black uppercase text-sm tracking-wide flex items-center justify-center gap-2 shadow-boss-red">
                <Swords size={16} />
                Enter Arena
              </motion.button>
            </Link>
          </div>

          {/* Game chips */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {GAME_CHIPS.map((chip) => (
              <motion.button
                key={chip.label}
                whileTap={{ scale: 0.88 }}
                onClick={() => setActiveChip(activeChip === chip.label ? null : chip.label)}
                className={`flex-none flex items-center gap-1 px-3 py-1.5 rounded-full border text-[11px] font-black uppercase tracking-wide transition-all ${
                  activeChip === chip.label
                    ? `${chip.color} bg-white/5`
                    : 'border-boss-border text-boss-subtle hover:border-boss-orange'
                }`}
              >
                <span>{chip.emoji}</span>
                <span>{chip.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* ── WEEKLY CHAMPION BANNER ── */}
      <div className="px-4 mb-2">
        <Link to="/final-boss">
          <motion.div whileTap={{ scale: 0.98 }}
            className="relative rounded-2xl overflow-hidden border border-boss-gold/30 cursor-pointer">
            <img
              src="https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Weekly Champion"
              className="w-full h-28 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
            {/* HUD corner */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-boss-gold rounded-tl-lg" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-boss-gold rounded-br-lg" />
            <div className="absolute inset-0 flex items-center px-4 gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-boss-gold overflow-hidden flex-none shadow-boss-gold">
                <img src="https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100" alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <Trophy size={11} className="text-boss-gold" />
                  <span className="text-boss-gold text-[10px] font-black uppercase tracking-widest">Weekly Champion</span>
                </div>
                <p className="text-white font-black text-sm leading-tight">xProKillz</p>
                <p className="text-boss-muted text-[11px]">🎯 COD · 12,480 PWR · 🔥 5 streak</p>
              </div>
              <div className="flex items-center gap-1 text-boss-gold text-[11px] font-black">
                View <ChevronRight size={12} />
              </div>
            </div>
          </motion.div>
        </Link>
      </div>

      {/* ── FEED TABS + CONTENT ── */}
      <FeedTabs tabs={TABS} active={activeTab} onChange={setActiveTab} />

      <div className="px-4 space-y-4 pb-4">
        {activeTab === 'battles'
          ? MOCK_BATTLES.map((b) => <BattleCard key={b.id} battle={b} />)
          : MOCK_CLIPS.map((c) => (
              <ClipCard key={c.id} clip={c} onMemeReact={(id) => setMemeTarget(id)} showBattleButton />
            ))
        }
      </div>

      <MemeModal
        open={!!memeTarget}
        onClose={() => setMemeTarget(null)}
        onSelect={(meme) => console.log('Meme selected:', meme)}
      />
    </div>
  );
}
