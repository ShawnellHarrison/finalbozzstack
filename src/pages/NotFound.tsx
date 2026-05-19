import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Skull } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-boss-black flex flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 10 }}
        className="mb-6"
      >
        <Skull size={80} className="text-boss-red mx-auto" />
      </motion.div>
      <h1 className="text-boss-red font-black text-8xl mb-2">404</h1>
      <h2 className="text-white font-black text-2xl uppercase mb-2">You Died</h2>
      <p className="text-boss-muted text-sm mb-8 max-w-xs">This page got eliminated from the arena. Respawn and try again.</p>
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/arena')}
          className="w-full py-4 rounded-xl bg-gradient-boss text-white font-black uppercase tracking-wider shadow-boss-glow"
        >
          ⚔️ Return to Arena
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(-1)}
          className="w-full py-3 rounded-xl border border-boss-border text-boss-muted font-bold uppercase"
        >
          Go Back
        </motion.button>
      </div>
    </div>
  );
}
