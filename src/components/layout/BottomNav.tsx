import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const NAV = [
  { path: '/arena',   label: 'Arena',    emoji: '⚔️' },
  { path: '/clips',   label: 'Trending', emoji: '🔥' },
  { path: '/upload',  label: 'Upload',   emoji: '⬆️', featured: true },
  { path: '/awards',  label: 'Awards',   emoji: '🏆' },
  { path: '/profile', label: 'Profile',  emoji: '😈' },
];

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 max-w-lg mx-auto"
      style={{ background: 'rgba(5,5,5,0.97)', backdropFilter: 'blur(16px)', borderTop: '1px solid #1e1e1e' }}>

      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-boss-red/40 to-transparent" />

      <div className="flex items-end justify-around px-2" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 10px)' }}>
        {NAV.map(({ path, label, emoji, featured }) => {
          const active = pathname === path || (path !== '/arena' && pathname.startsWith(path));

          return (
            <Link key={path} to={path} className="flex-1">
              <motion.div
                whileTap={{ scale: 0.82 }}
                className={`flex flex-col items-center py-2.5 px-1 relative ${featured ? '-mt-5' : ''}`}
              >
                {featured ? (
                  <>
                    {/* Glowing upload button */}
                    <div className="relative">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-boss flex items-center justify-center text-2xl shadow-boss-glow animate-pulse-red">
                        {emoji}
                      </div>
                      {/* Corner HUD marks */}
                      <div className="absolute -top-0.5 -left-0.5 w-2.5 h-2.5 border-t border-l border-white/40 rounded-tl" />
                      <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 border-t border-r border-white/40 rounded-tr" />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-boss-orange mt-1.5">{label}</span>
                  </>
                ) : (
                  <>
                    <span className={`text-xl transition-all duration-200 ${active ? 'scale-110 drop-shadow-[0_0_10px_rgba(255,60,0,0.8)]' : 'opacity-50'}`}>
                      {emoji}
                    </span>
                    <span className={`text-[9px] font-black uppercase tracking-widest mt-1 transition-colors ${active ? 'text-boss-orange' : 'text-boss-subtle'}`}>
                      {label}
                    </span>
                    {active && (
                      <motion.div
                        layoutId="nav-dot"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-0.5 rounded-full bg-gradient-boss"
                      />
                    )}
                  </>
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
