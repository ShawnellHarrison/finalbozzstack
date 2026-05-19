import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Save } from 'lucide-react';
import Header from '../components/layout/Header';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

const SUPPORT_FIELDS = [
  { key: 'support_cashapp', label: 'Cash App', placeholder: '$username', icon: '💵' },
  { key: 'support_venmo', label: 'Venmo', placeholder: '@username', icon: '💙' },
  { key: 'support_paypal', label: 'PayPal', placeholder: 'paypal.me/username', icon: '💳' },
  { key: 'support_stripe_link', label: 'Stripe Link', placeholder: 'buy.stripe.com/...', icon: '⚡' },
  { key: 'support_kofi', label: 'Ko-fi', placeholder: 'ko-fi.com/username', icon: '☕' },
  { key: 'support_buymeacoffee', label: 'Buy Me a Coffee', placeholder: 'buymeacoffee.com/username', icon: '☕' },
  { key: 'support_patreon', label: 'Patreon', placeholder: 'patreon.com/username', icon: '🎨' },
  { key: 'support_twitch', label: 'Twitch', placeholder: 'twitch.tv/username', icon: '🟣' },
  { key: 'support_youtube', label: 'YouTube', placeholder: 'youtube.com/@channel', icon: '▶️' },
  { key: 'support_tiktok', label: 'TikTok', placeholder: '@username', icon: '🎵' },
  { key: 'support_linktree', label: 'Linktree', placeholder: 'linktr.ee/username', icon: '🌳' },
  { key: 'support_beacons', label: 'Beacons', placeholder: 'beacons.ai/username', icon: '🔦' },
  { key: 'support_merch', label: 'Merch Store', placeholder: 'https://...', icon: '👕' },
  { key: 'support_website', label: 'Website', placeholder: 'https://...', icon: '🌐' },
] as const;

export default function Settings() {
  const { user, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState(profile?.username || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [links, setLinks] = useState<Record<string, string>>(
    SUPPORT_FIELDS.reduce((acc, f) => ({ ...acc, [f.key]: (profile as unknown as Record<string, unknown>)?.[f.key] as string || '' }), {})
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-boss-black pb-20">
        <Header title="Settings" />
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
          <p className="text-boss-muted mb-4">Sign in to manage settings.</p>
          <button onClick={() => navigate('/login')} className="px-6 py-3 rounded-xl bg-gradient-boss text-white font-black">Sign In</button>
        </div>
      </div>
    );
  }

  async function handleSave() {
    if (!user) return;
    setSaving(true);
    const updates = { username, bio, ...links };
    const { error } = await supabase.from('profiles').update(updates).eq('id', user.id);
    setSaving(false);
    if (!error) {
      setSaved(true);
      await refreshProfile();
      setTimeout(() => setSaved(false), 2000);
    }
  }

  return (
    <div className="min-h-screen bg-boss-black pb-20">
      <Header title="Settings" />

      <div className="px-4 py-4 space-y-6">
        {/* Profile */}
        <section>
          <h3 className="text-boss-muted text-xs font-black uppercase tracking-wider mb-3">Profile</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-boss-muted text-xs font-bold uppercase tracking-wider mb-1.5">Username</label>
              <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full bg-boss-card border border-boss-border rounded-xl px-4 py-3 text-boss-text placeholder-boss-subtle focus:outline-none focus:border-boss-red transition-colors" />
            </div>
            <div>
              <label className="block text-boss-muted text-xs font-bold uppercase tracking-wider mb-1.5">Bio</label>
              <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={2} className="w-full bg-boss-card border border-boss-border rounded-xl px-4 py-3 text-boss-text placeholder-boss-subtle focus:outline-none focus:border-boss-red transition-colors resize-none" placeholder="Tell the arena who you are..." />
            </div>
          </div>
        </section>

        {/* Monetization */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-boss-muted text-xs font-black uppercase tracking-wider">Support Links</h3>
            {profile?.creator_monetized ? (
              <span className="text-boss-gold text-[10px] font-black bg-boss-gold/10 border border-boss-gold/30 px-2 py-0.5 rounded-full uppercase">Active</span>
            ) : (
              <button onClick={() => navigate('/subscribe')} className="text-boss-orange text-[10px] font-black border border-boss-orange/40 px-2 py-0.5 rounded-full">Unlock $2.75/mo</button>
            )}
          </div>

          {profile?.creator_monetized ? (
            <div className="space-y-3">
              {SUPPORT_FIELDS.map((field) => (
                <div key={field.key}>
                  <label className="block text-boss-muted text-xs font-bold mb-1 flex items-center gap-1.5">
                    <span>{field.icon}</span> {field.label}
                  </label>
                  <input
                    value={links[field.key] || ''}
                    onChange={(e) => setLinks((prev) => ({ ...prev, [field.key]: e.target.value }))}
                    placeholder={field.placeholder}
                    className="w-full bg-boss-card border border-boss-border rounded-xl px-3 py-2.5 text-boss-text placeholder-boss-subtle text-sm focus:outline-none focus:border-boss-orange transition-colors"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-boss-card border border-boss-border text-center">
              <p className="text-boss-muted text-sm mb-3">Subscribe to unlock support links on your clips.</p>
              <button onClick={() => navigate('/subscribe')} className="px-6 py-2 rounded-xl bg-gradient-boss text-white font-black text-sm uppercase">Unlock Now</button>
            </div>
          )}
        </section>

        {/* Save button */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleSave}
          disabled={saving}
          className={`w-full py-4 rounded-xl font-black uppercase tracking-wider transition-all ${saved ? 'bg-green-600 text-white' : 'bg-gradient-boss text-white shadow-boss-glow'} disabled:opacity-60`}
        >
          {saved ? '✓ Saved!' : saving ? 'Saving...' : <><Save size={16} className="inline mr-2" />Save Changes</>}
        </motion.button>
      </div>
    </div>
  );
}
