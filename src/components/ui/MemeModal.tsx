import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { MEME_REACTIONS } from '../../types';

interface MemeModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (meme: { type: string; label: string; emoji: string }) => void;
}

export default function MemeModal({ open, onClose, onSelect }: MemeModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-boss-dark border-t border-boss-border rounded-t-3xl pb-safe"
          >
            <div className="max-w-lg mx-auto">
              <div className="flex items-center justify-between px-5 pt-5 pb-3">
                <h3 className="text-white font-black text-lg uppercase tracking-wider">Drop a Reaction</h3>
                <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-boss-card text-boss-muted">
                  <X size={16} />
                </button>
              </div>
              <p className="px-5 text-boss-subtle text-xs mb-4">No text comments. Memes only.</p>
              <div className="grid grid-cols-3 gap-3 px-4 pb-6">
                {MEME_REACTIONS.map((meme) => (
                  <motion.button
                    key={meme.type}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => { onSelect(meme); onClose(); }}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-boss-card border border-boss-border hover:border-boss-red transition-colors"
                  >
                    <span className="text-3xl">{meme.emoji}</span>
                    <span className="text-boss-text text-xs font-bold text-center leading-tight">{meme.label}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
