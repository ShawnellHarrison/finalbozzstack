import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';
import VerticalClipPlayer from '../components/ui/VerticalClipPlayer';
import { Clip } from '../types';

const GAME_FILTERS = [
  { label: 'All',       emoji: '🎮' },
  { label: 'COD',       emoji: '🎯' },
  { label: 'Apex',      emoji: '🔫' },
  { label: 'Fortnite',  emoji: '🛡️' },
  { label: 'Valorant',  emoji: '⚡' },
  { label: 'Minecraft', emoji: '🧱' },
  { label: 'GTA',       emoji: '🚗' },
];

const MOCK_CLIPS: Clip[] = [
  {
    id: '1', user_id: '1', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail_url: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'INSANE 1v4 Clutch — No scope triple kill', description: '', game: 'Call of Duty: Warzone',
    upvotes: 2450, wins: 18, losses: 3, streak: 5, power_level: 78, award_count: 7, view_count: 12400, created_at: '',
    duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
    video_width: null, video_height: null,
    profiles: { id: '1', username: 'xProKillz', avatar_url: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100', bio: '', creator_monetized: true, monetization_plan: 'free', subscription_status: 'active', stripe_customer_id: '', support_cashapp: '$xProKillz', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: 'xProKillz', support_youtube: '', support_tiktok: '', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
  },
  {
    id: '2', user_id: '2', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail_url: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Shadow Strike — Triple Kill in 3 seconds flat', description: '', game: 'Apex Legends',
    upvotes: 1890, wins: 14, losses: 5, streak: 3, power_level: 65, award_count: 4, view_count: 8900, created_at: '',
    duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
    video_width: null, video_height: null,
    profiles: { id: '2', username: 'NightShade', avatar_url: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100', bio: '', creator_monetized: false, monetization_plan: 'free', subscription_status: 'inactive', stripe_customer_id: '', support_cashapp: '', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: '', support_youtube: '', support_tiktok: '', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
  },
  {
    id: '3', user_id: '3', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail_url: 'https://images.pexels.com/photos/1174746/pexels-photo-1174746.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Final Zone Masterclass — Won with 1HP remaining', description: '', game: 'Fortnite',
    upvotes: 3100, wins: 22, losses: 2, streak: 8, power_level: 92, award_count: 11, view_count: 18700, created_at: '',
    duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
    video_width: null, video_height: null,
    profiles: { id: '3', username: 'LunaFPS', avatar_url: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100', bio: '', creator_monetized: true, monetization_plan: 'free', subscription_status: 'active', stripe_customer_id: '', support_cashapp: '', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: 'LunaFPS', support_twitch: 'LunaFPS', support_youtube: 'LunaFPS', support_tiktok: '@LunaFPS', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
  },
  {
    id: '4', user_id: '1', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail_url: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Impossible 800m Sniper Shot — Cross-map headshot', description: '', game: 'Call of Duty: Warzone',
    upvotes: 1650, wins: 12, losses: 4, streak: 2, power_level: 72, award_count: 3, view_count: 7300, created_at: '',
    duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
    video_width: null, video_height: null,
    profiles: { id: '1', username: 'xProKillz', avatar_url: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=100', bio: '', creator_monetized: true, monetization_plan: 'free', subscription_status: 'active', stripe_customer_id: '', support_cashapp: '$xProKillz', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: 'xProKillz', support_youtube: '', support_tiktok: '', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
  },
  {
    id: '5', user_id: '2', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail_url: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Full Squad Wipe — Solo vs Squad W', description: '', game: 'Apex Legends',
    upvotes: 2200, wins: 16, losses: 3, streak: 4, power_level: 81, award_count: 5, view_count: 11000, created_at: '',
    duration_seconds: 30, saves_count: 0, meme_count: 0, shares_count: 0, aspect_ratio: '9:16', is_vertical: true, clip_status: 'active',
    video_width: null, video_height: null,
    profiles: { id: '2', username: 'NightShade', avatar_url: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100', bio: '', creator_monetized: false, monetization_plan: 'free', subscription_status: 'inactive', stripe_customer_id: '', support_cashapp: '', support_venmo: '', support_paypal: '', support_stripe_link: '', support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: '', support_youtube: '', support_tiktok: '', support_linktree: '', support_beacons: '', support_merch: '', support_website: '', created_at: '' },
  },
];

export default function Clips() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastScrollRef = useRef(0);

  // Hide filter bar on scroll down
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = () => {
      const dir = el.scrollTop > lastScrollRef.current ? 'down' : 'up';
      lastScrollRef.current = el.scrollTop;
      setShowFilters(dir === 'up' || el.scrollTop < 50);
    };
    el.addEventListener('scroll', handler, { passive: true });
    return () => el.removeEventListener('scroll', handler);
  }, []);

  // Track which clip is visible via IntersectionObserver
  const observerRef = useRef<IntersectionObserver | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    observerRef.current?.disconnect();
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.index);
            setActiveIndex(idx);
          }
        });
      },
      { threshold: 0.6 }
    );
    slideRefs.current.forEach((el) => { if (el) observerRef.current?.observe(el); });
    return () => observerRef.current?.disconnect();
  }, [MOCK_CLIPS.length]);

  const setSlideRef = useCallback((el: HTMLDivElement | null, i: number) => {
    slideRefs.current[i] = el;
  }, []);

  return (
    <div className="fixed inset-0 bg-black flex flex-col">

      {/* ── TOP BAR ── */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.2 }}
            className="absolute top-0 left-0 right-0 z-30 pt-safe"
            style={{ background: 'linear-gradient(180deg,rgba(0,0,0,0.9) 0%,transparent 100%)' }}
          >
            <div className="flex items-center justify-between px-4 pt-3 pb-2">
              {/* Logo / title */}
              <Link to="/arena">
                <img src="/a22d54e4-cb76-4701-af6b-e07dd543eba1.png" alt="Final Boss" className="h-7" />
              </Link>

              {/* Clip counter */}
              <div className="flex items-center gap-1.5 bg-black/50 border border-white/10 rounded-full px-3 py-1">
                <Gamepad2 size={11} className="text-boss-orange" />
                <span className="text-white text-[11px] font-black">{activeIndex + 1} / {MOCK_CLIPS.length}</span>
              </div>
            </div>

            {/* Game filter chips */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pb-3">
              {GAME_FILTERS.map((f) => (
                <motion.button
                  key={f.label}
                  whileTap={{ scale: 0.88 }}
                  onClick={() => setActiveFilter(f.label)}
                  className={`flex-none flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wide border transition-all ${
                    activeFilter === f.label
                      ? 'bg-gradient-boss border-transparent text-white shadow-boss-red'
                      : 'bg-black/50 border-white/20 text-white/70 backdrop-blur-sm'
                  }`}
                >
                  <span>{f.emoji}</span>
                  <span>{f.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── VERTICAL SCROLL FEED ── */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-scroll no-scrollbar"
        style={{ scrollSnapType: 'y mandatory', WebkitOverflowScrolling: 'touch' }}
      >
        {MOCK_CLIPS.map((clip, i) => (
          <div
            key={clip.id}
            ref={(el) => setSlideRef(el, i)}
            data-index={i}
            className="relative w-full"
            style={{
              height: '100dvh',
              scrollSnapAlign: 'start',
              scrollSnapStop: 'always',
            }}
          >
            <VerticalClipPlayer clip={clip} active={activeIndex === i} />
          </div>
        ))}

        {/* End of feed */}
        <div className="flex flex-col items-center justify-center gap-3 px-4 text-center"
          style={{ height: '100dvh', scrollSnapAlign: 'start' }}>
          <span className="text-6xl">😈</span>
          <h3 className="text-white font-black text-xl uppercase">You've seen it all</h3>
          <p className="text-boss-muted text-sm">Upload your own gaming clip to join the arena.</p>
          <Link to="/upload">
            <motion.button whileTap={{ scale: 0.95 }}
              className="mt-2 px-8 py-3 rounded-xl bg-gradient-boss text-white font-black uppercase shadow-boss-glow">
              🎮 Upload Clip
            </motion.button>
          </Link>
        </div>
      </div>

      {/* ── SWIPE HINT (first visit) ── */}
      <AnimatePresence>
        {activeIndex === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 pointer-events-none"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: 3, duration: 1, ease: 'easeInOut', delay: 1.5 }}
            >
              <div className="bg-black/60 backdrop-blur-sm border border-white/15 rounded-full px-4 py-2">
                <span className="text-white text-[11px] font-semibold">Swipe up for next clip</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
