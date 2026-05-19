import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Mail } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

type Mode = 'login' | 'register' | 'magic';

export default function Login() {
  const { signIn, signUp, sendMagicLink } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [magicSent, setMagicSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'magic') {
        const { error } = await sendMagicLink(email);
        if (error) throw error;
        setMagicSent(true);
        setLoading(false);
        return;
      }
      if (mode === 'login') {
        const { error } = await signIn(email, password);
        if (error) throw error;
      } else {
        if (!username.trim()) { setError('Username is required'); setLoading(false); return; }
        const { error } = await signUp(email, password, username);
        if (error) throw error;
      }
      navigate('/arena');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  if (magicSent) {
    return (
      <div className="min-h-screen bg-boss-black flex flex-col items-center justify-center px-4 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12 }}>
          <div className="w-20 h-20 rounded-full bg-boss-gold/20 border border-boss-gold/40 flex items-center justify-center mx-auto mb-5 shadow-boss-gold">
            <Mail size={36} className="text-boss-gold" />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="text-white font-black text-2xl mb-2">Check your email</h2>
          <p className="text-boss-muted text-sm mb-1">We sent a magic link to</p>
          <p className="text-boss-gold font-bold text-sm mb-6">{email}</p>
          <p className="text-boss-subtle text-xs mb-8 max-w-xs mx-auto">Click the link in the email to sign in instantly. No password needed.</p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => { setMagicSent(false); setEmail(''); }}
            className="px-6 py-3 rounded-xl border border-boss-border text-boss-muted text-sm font-bold"
          >
            Use a different email
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-boss-black flex flex-col items-center justify-center px-4 py-8">
      {/* Logo */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 text-center">
        <img src="/a22d54e4-cb76-4701-af6b-e07dd543eba1.png" alt="Final Boss" className="h-14 mx-auto mb-3" />
        <p className="text-boss-muted text-sm">Upload clips. Win awards. Become the Final Boss.</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="w-full max-w-sm">
        {/* Toggle */}
        <div className="flex bg-boss-card rounded-xl p-1 mb-6 border border-boss-border">
          {(['login', 'register', 'magic'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setError(''); }}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${mode === m ? 'bg-gradient-boss text-white shadow-boss-red' : 'text-boss-muted'}`}
            >
              {m === 'login' ? 'Sign In' : m === 'register' ? 'Join' : '✉️ Magic'}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.form
            key={mode}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {mode === 'magic' && (
              <div className="p-4 rounded-xl bg-boss-gold/10 border border-boss-gold/30 text-center mb-2">
                <Mail size={20} className="text-boss-gold mx-auto mb-1" />
                <p className="text-boss-gold text-xs font-bold">No password needed</p>
                <p className="text-boss-subtle text-xs mt-0.5">We'll email you a one-click sign-in link</p>
              </div>
            )}

            {mode === 'register' && (
              <div>
                <label className="block text-boss-muted text-xs font-bold uppercase tracking-wider mb-1.5">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="xProKillz"
                  className="w-full bg-boss-card border border-boss-border rounded-xl px-4 py-3 text-boss-text placeholder-boss-subtle focus:outline-none focus:border-boss-red transition-colors"
                />
              </div>
            )}

            <div>
              <label className="block text-boss-muted text-xs font-bold uppercase tracking-wider mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="boss@final-boss.games"
                className="w-full bg-boss-card border border-boss-border rounded-xl px-4 py-3 text-boss-text placeholder-boss-subtle focus:outline-none focus:border-boss-red transition-colors"
              />
            </div>

            {mode !== 'magic' && (
              <div>
                <label className="block text-boss-muted text-xs font-bold uppercase tracking-wider mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-boss-card border border-boss-border rounded-xl px-4 py-3 text-boss-text placeholder-boss-subtle focus:outline-none focus:border-boss-red transition-colors pr-12"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-boss-subtle">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            )}

            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-boss-red text-sm font-medium">
                {error}
              </motion.p>
            )}

            <motion.button
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-boss text-white font-black uppercase tracking-wider shadow-boss-glow disabled:opacity-60"
            >
              {loading
                ? '...'
                : mode === 'login'
                ? '⚔️ Enter the Arena'
                : mode === 'register'
                ? '😈 Become the Boss'
                : '✉️ Send Magic Link'}
            </motion.button>

            {mode === 'login' && (
              <button
                type="button"
                onClick={() => { setMode('magic'); setError(''); }}
                className="w-full py-3 rounded-xl border border-boss-border text-boss-muted text-sm font-bold flex items-center justify-center gap-2 hover:border-boss-gold hover:text-boss-gold transition-colors"
              >
                <Mail size={15} />
                Sign in with Magic Link instead
              </button>
            )}
          </motion.form>
        </AnimatePresence>

        <div className="mt-6 text-center">
          <p className="text-boss-subtle text-xs">
            By joining, you agree to our terms.{' '}
            <Link to="/arena" className="text-boss-orange hover:text-boss-gold underline">Browse as guest</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
