import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, Trophy, Zap } from 'lucide-react';
import Header from '../components/layout/Header';
import BattleCard from '../components/ui/BattleCard';
import { Battle } from '../types';

const MOCK_BATTLES: Battle[] = [
  {
    id: '1', creator_id: '1', battle_title: 'Clutch Masters: Who wins?',
    clip_a_id: '1', clip_b_id: '2', votes_a: 847, votes_b: 532,
    winner_clip_id: null, battle_status: 'active', created_at: '',
    clip_a: {
      id: '1', user_id: '1', video_url: '', title: 'INSANE 1v4 Clutch', description: '', game: 'Warzone',
      thumbnail_url: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=300',
      upvotes: 2450, wins: 18, losses: 3, streak: 5, power_level: 78, award_count: 7, view_count: 12400, created_at: '',
      duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
      video_width: null, video_height: null,
      profiles: { id: '1', username: 'xProKillz', avatar_url: '', bio: '', creator_monetized: true, monetization_plan: 'free', subscription_status: 'active', stripe_customer_id: '', support_cashapp: '', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: '', support_youtube: '', support_tiktok: '', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
    },
    clip_b: {
      id: '2', user_id: '2', video_url: '', title: 'Shadow Strike Triple Kill', description: '', game: 'Apex Legends',
      thumbnail_url: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=300',
      upvotes: 1890, wins: 14, losses: 5, streak: 3, power_level: 65, award_count: 4, view_count: 8900, created_at: '',
      duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
      video_width: null, video_height: null,
      profiles: { id: '2', username: 'NightShade', avatar_url: '', bio: '', creator_monetized: false, monetization_plan: 'free', subscription_status: 'inactive', stripe_customer_id: '', support_cashapp: '', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: '', support_youtube: '', support_tiktok: '', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
    },
  },
  {
    id: '2', creator_id: '3', battle_title: 'Sniper vs Rusher — Vote!',
    clip_a_id: '3', clip_b_id: '4', votes_a: 421, votes_b: 893,
    winner_clip_id: null, battle_status: 'active', created_at: '',
    clip_a: {
      id: '3', user_id: '3', video_url: '', title: 'Impossible 800m Sniper Shot', description: '', game: 'Warzone',
      thumbnail_url: 'https://images.pexels.com/photos/1174746/pexels-photo-1174746.jpeg?auto=compress&cs=tinysrgb&w=300',
      upvotes: 1650, wins: 12, losses: 4, streak: 2, power_level: 72, award_count: 3, view_count: 7300, created_at: '',
      duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
      video_width: null, video_height: null,
      profiles: { id: '3', username: 'LunaFPS', avatar_url: '', bio: '', creator_monetized: true, monetization_plan: 'free', subscription_status: 'active', stripe_customer_id: '', support_cashapp: '', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: '', support_youtube: '', support_tiktok: '', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
    },
    clip_b: {
      id: '4', user_id: '1', video_url: '', title: 'Final Zone Masterclass', description: '', game: 'Fortnite',
      thumbnail_url: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=300',
      upvotes: 3100, wins: 22, losses: 2, streak: 8, power_level: 92, award_count: 11, view_count: 18700, created_at: '',
      duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
      video_width: null, video_height: null,
      profiles: { id: '1', username: 'xProKillz', avatar_url: '', bio: '', creator_monetized: true, monetization_plan: 'free', subscription_status: 'active', stripe_customer_id: '', support_cashapp: '', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: '', support_youtube: '', support_tiktok: '', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
    },
  },
];

export default function Battles() {
  const [filter, setFilter] = useState<'live' | 'ended'>('live');

  return (
    <div className="min-h-screen bg-boss-black pb-20">
      <Header title="Battle Arena" />

      {/* Filters */}
      <div className="px-4 py-3 flex gap-2">
        {(['live', 'ended'] as const).map((f) => (
          <motion.button
            key={f}
            whileTap={{ scale: 0.92 }}
            onClick={() => setFilter(f)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border ${filter === f ? 'bg-gradient-boss text-white border-transparent shadow-boss-red' : 'bg-boss-card text-boss-muted border-boss-border'}`}
          >
            {f === 'live' ? <><Flame size={12} /> Live</> : <><Trophy size={12} /> Ended</>}
          </motion.button>
        ))}
        <div className="ml-auto flex items-center gap-1 text-boss-muted text-xs">
          <Zap size={11} className="text-boss-orange" />
          <span>{MOCK_BATTLES.length} active</span>
        </div>
      </div>

      {/* Battle list */}
      <div className="px-4 space-y-4">
        {MOCK_BATTLES.map((battle) => (
          <BattleCard key={battle.id} battle={battle} />
        ))}
      </div>

      {/* CTA */}
      <div className="px-4 mt-6">
        <Link to="/upload">
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 rounded-xl bg-gradient-boss text-white font-black uppercase tracking-wider shadow-boss-glow"
          >
            ⚔️ Create a Battle
          </motion.button>
        </Link>
      </div>
    </div>
  );
}
