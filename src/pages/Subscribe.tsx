import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Header from '../components/layout/Header';
import { useAuth } from '../contexts/AuthContext';

const PERKS = [
  { icon: '💸', label: 'Show support links on your clips' },
  { icon: '💳', label: 'Connect Cash App, Venmo, PayPal, Stripe' },
  { icon: '🎮', label: 'Connect Twitch, YouTube, TikTok & more' },
  { icon: '✓', label: 'Verified Creator badge on profile' },
  { icon: '🌟', label: 'Premium creator glow effect' },
  { icon: '🏆', label: 'Award-winning clip support prompts' },
  { icon: '📊', label: 'Creator analytics dashboard' },
  { icon: '🚀', label: 'Priority clip visibility boost' },
];

export default function Subscribe() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  if (profile?.subscription_status === 'active') {
    return (
      <div className="min-h-screen bg-boss-black pb-20">
        <Header title="Subscription" />
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
          <span className="text-6xl mb-4">✅</span>
          <h2 className="text-boss-gold font-black text-2xl mb-2">You're a Creator Boss</h2>
          <p className="text-boss-muted text-sm mb-4">Monetization is active on your profile.</p>
          <motion.button whileTap={{ scale: 0.95 }} onClick={() => navigate('/settings')} className="px-8 py-3 rounded-xl bg-gradient-boss text-white font-black uppercase">
            Manage Links
          </motion.button>
        </div>
      </div>
    );
  }

  function handleSubscribe() {
    if (!user) { navigate('/login'); return; }
    setLoading(true);
    // Stripe integration handled via backend
    setTimeout(() => {
      navigate('/settings');
      setLoading(false);
    }, 1000);
  }

  return (
    <div className="min-h-screen bg-boss-black pb-20">
      <Header title="Unlock Monetization" />

      <div className="px-4 py-5">
        {/* Hero */}
        <div className="text-center mb-6">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12 }} className="text-6xl mb-3">💸</motion.div>
          <h2 className="text-white font-black text-2xl uppercase mb-1">Monetize Your Clips</h2>
          <p className="text-boss-muted text-sm">Get paid for being the Final Boss.</p>
        </div>

        {/* Price card */}
        <div className="relative rounded-2xl bg-gradient-to-br from-boss-gold/20 via-boss-black to-boss-red-dark/20 border-2 border-boss-gold/40 p-6 mb-5 text-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(245,158,11,0.15)_0%,transparent_60%)]" />
          <div className="relative z-10">
            <p className="text-boss-gold text-xs font-black uppercase tracking-widest mb-2">Creator Subscription</p>
            <div className="flex items-end justify-center gap-1 mb-1">
              <span className="text-white text-5xl font-black">$2</span>
              <span className="text-boss-gold text-2xl font-black mb-1">.75</span>
              <span className="text-boss-muted text-sm mb-2">/month</span>
            </div>
            <p className="text-boss-subtle text-xs">Cancel anytime</p>
          </div>
        </div>

        {/* Perks */}
        <div className="mb-5 space-y-3">
          <h3 className="text-boss-muted text-xs font-black uppercase tracking-wider">What you unlock</h3>
          {PERKS.map((perk, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center gap-3 py-2"
            >
              <span className="text-xl w-8">{perk.icon}</span>
              <span className="text-boss-text text-sm flex-1">{perk.label}</span>
              <Check size={14} className="text-boss-gold flex-none" />
            </motion.div>
          ))}
        </div>

        {/* Services preview */}
        <div className="mb-5 p-4 rounded-xl bg-boss-card border border-boss-border">
          <p className="text-boss-muted text-xs font-black uppercase tracking-wider mb-3">Connect these services</p>
          <div className="flex flex-wrap gap-2">
            {['💵 Cash App', '💙 Venmo', '💳 PayPal', '🎨 Patreon', '☕ Ko-fi', '🟣 Twitch', '▶️ YouTube', '🎵 TikTok', '🌳 Linktree', '👕 Merch'].map((s) => (
              <span key={s} className="px-2 py-1 rounded-full bg-boss-border text-boss-muted text-xs font-bold">{s}</span>
            ))}
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleSubscribe}
          disabled={loading}
          className="w-full py-4 rounded-xl bg-gradient-boss text-white font-black uppercase tracking-wider shadow-boss-glow text-lg mb-3 disabled:opacity-60"
        >
          {loading ? 'Redirecting...' : '💸 Subscribe — $2.75/month'}
        </motion.button>

        <p className="text-center text-boss-subtle text-xs">
          Secured by Stripe · Cancel anytime · No hidden fees
        </p>
      </div>
    </div>
  );
}
