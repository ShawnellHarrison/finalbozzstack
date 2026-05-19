import { Link } from 'react-router-dom';
import { Bell, Search, Gamepad2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';

interface HeaderProps {
  title?: string;
  showSearch?: boolean;
}

export default function Header({ title, showSearch = false }: HeaderProps) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-boss-border"
      style={{ background: 'rgba(5,5,5,0.95)', backdropFilter: 'blur(12px)' }}>

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-boss-red to-transparent" />

      <div className="max-w-lg mx-auto px-4 h-14 flex items-center gap-3">

        {title ? (
          <>
            {/* HUD-style title */}
            <div className="flex items-center gap-2 flex-1">
              <div className="w-1 h-5 bg-gradient-boss rounded-full" />
              <h1 className="text-boss-text font-black text-base uppercase tracking-widest">{title}</h1>
            </div>
          </>
        ) : (
          <Link to="/arena" className="flex-1">
            <motion.div whileTap={{ scale: 0.96 }} className="flex items-center gap-2">
              <img src="/a22d54e4-cb76-4701-af6b-e07dd543eba1.png" alt="Final Boss" className="h-8 w-auto" />
            </motion.div>
          </Link>
        )}

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {showSearch && (
            <motion.button whileTap={{ scale: 0.88 }}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-boss-glass border border-boss-border text-boss-muted hover:text-boss-orange hover:border-boss-orange/40 transition-all">
              <Search size={15} />
            </motion.button>
          )}

          {user ? (
            <motion.button whileTap={{ scale: 0.88 }}
              className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-boss-glass border border-boss-border text-boss-muted hover:text-boss-orange hover:border-boss-orange/40 transition-all">
              <Bell size={15} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-boss-red rounded-full border border-boss-black" />
            </motion.button>
          ) : (
            <Link to="/login">
              <motion.button whileTap={{ scale: 0.93 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-boss text-white text-xs font-black tracking-wider uppercase shadow-boss-red">
                <Gamepad2 size={13} />
                Join
              </motion.button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
