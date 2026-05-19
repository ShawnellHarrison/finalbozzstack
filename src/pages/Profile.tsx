import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Settings, ExternalLink } from 'lucide-react';
import Header from '../components/layout/Header';
import AwardBadge from '../components/ui/AwardBadge';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Profile as ProfileType, AWARDS } from '../types';

const SUPPORT_LINKS = [
  { key: 'support_cashapp', label: 'Cash App', icon: '💵', prefix: 'cash.app/' },
  { key: 'support_venmo', label: 'Venmo', icon: '💙', prefix: 'venmo.com/u/' },
  { key: 'support_paypal', label: 'PayPal', icon: '💳', prefix: 'paypal.me/' },
  { key: 'support_patreon', label: 'Patreon', icon: '🎨', prefix: 'patreon.com/' },
  { key: 'support_kofi', label: 'Ko-fi', icon: '☕', prefix: 'ko-fi.com/' },
  { key: 'support_buymeacoffee', label: 'Buy Me a Coffee', icon: '☕', prefix: 'buymeacoffee.com/' },
  { key: 'support_twitch', label: 'Twitch', icon: '🟣', prefix: 'twitch.tv/' },
  { key: 'support_youtube', label: 'YouTube', icon: '▶️', prefix: 'youtube.com/@' },
  { key: 'support_tiktok', label: 'TikTok', icon: '🎵', prefix: 'tiktok.com/' },
  { key: 'support_linktree', label: 'Linktree', icon: '🌳', prefix: 'linktr.ee/' },
  { key: 'support_merch', label: 'Merch', icon: '👕', prefix: '' },
  { key: 'support_website', label: 'Website', icon: '🌐', prefix: '' },
] as const;

const MOCK_PROFILE: ProfileType = {
  id: '1', username: 'xProKillz',
  avatar_url: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=200',
  bio: 'Pro gamer. Final Boss energy. Warzone specialist.',
  creator_monetized: true, monetization_plan: 'free', subscription_status: 'active', stripe_customer_id: '',
  support_cashapp: '$xProKillz', support_venmo: '', support_paypal: '', support_stripe_link: '',
  support_kofi: '', support_buymeacoffee: '', support_patreon: '', support_twitch: 'xProKillz',
  support_youtube: 'xProKillz', support_tiktok: '@xProKillz', support_linktree: '', support_beacons: '',
  support_merch: '', support_website: '', created_at: '',
};

export default function Profile() {
  const { user, profile: authProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const viewId = searchParams.get('id');
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [activeTab, setActiveTab] = useState<'clips' | 'battles' | 'awards'>('clips');
  const isOwn = !viewId || viewId === user?.id;

  useEffect(() => {
    if (viewId) {
      supabase.from('profiles').select('*').eq('id', viewId).maybeSingle().then(({ data }) => {
        setProfile(data || MOCK_PROFILE);
      });
    } else if (authProfile) {
      setProfile(authProfile);
    } else {
      setProfile(MOCK_PROFILE);
    }
  }, [viewId, authProfile]);

  const displayProfile = profile || MOCK_PROFILE;
  const hasSupport = SUPPORT_LINKS.some((l) => displayProfile[l.key as keyof ProfileType]);

  return (
    <div className="min-h-screen bg-boss-black pb-24">
      <Header title="Profile" />

      {/* Cover */}
      <div className="relative h-32 bg-gradient-to-r from-boss-red-dark via-boss-black to-boss-gold-dark">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=800" alt="" className="w-full h-full object-cover" />
        </div>
        {isOwn && (
          <Link to="/settings" className="absolute top-3 right-4">
            <div className="w-9 h-9 rounded-full bg-black/50 backdrop-blur flex items-center justify-center">
              <Settings size={16} className="text-white" />
            </div>
          </Link>
        )}
      </div>

      {/* Avatar + Info */}
      <div className="px-4 -mt-12 mb-4">
        <div className="flex items-end justify-between mb-3">
          <div className="relative">
            <div className={`w-20 h-20 rounded-full overflow-hidden border-4 ${displayProfile.creator_monetized ? 'border-boss-gold shadow-boss-gold' : 'border-boss-border'}`}>
              <img src={displayProfile.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${displayProfile.username ?? ''}`} alt={displayProfile.username ?? ''} className="w-full h-full object-cover bg-boss-card" />
            </div>
            {displayProfile.creator_monetized && (
              <div className="absolute -bottom-1 -right-1 bg-boss-gold rounded-full w-6 h-6 flex items-center justify-center">
                <span className="text-black text-xs font-black">✓</span>
              </div>
            )}
          </div>
          {isOwn ? (
            <button onClick={() => navigate('/settings')} className="px-4 py-2 rounded-xl border border-boss-border text-boss-muted text-xs font-bold uppercase">
              Edit Profile
            </button>
          ) : (
            <button className="px-4 py-2 rounded-xl bg-gradient-boss text-white text-xs font-bold uppercase shadow-boss-red">
              Follow
            </button>
          )}
        </div>
        <h2 className="text-white font-black text-xl">{displayProfile.username}</h2>
        {displayProfile.creator_monetized && (
          <span className="inline-block bg-boss-gold/20 border border-boss-gold/40 text-boss-gold text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider mb-1">
            Verified Creator
          </span>
        )}
        <p className="text-boss-muted text-sm mt-1">{displayProfile.bio || 'No bio yet.'}</p>
      </div>

      {/* Stats */}
      <div className="px-4 mb-4 grid grid-cols-2 gap-3">
        {[
          { label: 'Plan', value: displayProfile.monetization_plan },
          { label: 'Status', value: displayProfile.subscription_status },
        ].map(({ label, value }) => (
          <div key={label} className="bg-boss-card rounded-xl p-3 border border-boss-border text-center">
            <p className="text-white font-black text-lg capitalize">{value}</p>
            <p className="text-boss-subtle text-xs uppercase tracking-wider">{label}</p>
          </div>
        ))}
      </div>

      {/* Support Links */}
      {displayProfile.creator_monetized && hasSupport && (
        <div className="px-4 mb-4">
          <div className="bg-boss-card rounded-2xl border border-boss-gold/30 p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-boss-gold font-black text-sm uppercase tracking-wider">💸 Support Creator</span>
              <span className="animate-pulse-glow w-2 h-2 rounded-full bg-boss-gold" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SUPPORT_LINKS.map(({ key, label, icon, prefix }) => {
                const val = displayProfile[key as keyof ProfileType] as string;
                if (!val) return null;
                return (
                  <motion.a
                    key={key}
                    href={prefix ? `https://${prefix}${val}` : val}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.94 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-boss-border hover:border-boss-gold border border-transparent transition-all"
                  >
                    <span className="text-base">{icon}</span>
                    <span className="text-boss-text text-xs font-bold flex-1">{label}</span>
                    <ExternalLink size={11} className="text-boss-subtle" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {!displayProfile.creator_monetized && isOwn && (
        <div className="px-4 mb-4">
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => navigate('/subscribe')} className="w-full p-4 rounded-2xl border-2 border-boss-border text-left flex items-center justify-between">
            <div>
              <p className="text-boss-muted text-xs font-bold uppercase tracking-wider">🔒 Unlock Monetization</p>
              <p className="text-boss-subtle text-xs mt-0.5">Show support links · $2.75/month</p>
            </div>
            <span className="text-boss-gold font-bold text-sm">Unlock →</span>
          </motion.button>
        </div>
      )}

      {/* Award Vault */}
      <div className="px-4 mb-4">
        <h3 className="text-white font-black text-sm uppercase tracking-wider mb-3">🏆 Award Vault</h3>
        <div className="flex flex-wrap gap-2">
          {AWARDS.slice(0, 6).map((a) => (
            <AwardBadge key={a.name} name={a.name} emoji={a.emoji} rarity={a.rarity} size="sm" />
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 mb-3 flex gap-2">
        {(['clips', 'battles', 'awards'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${activeTab === t ? 'bg-gradient-boss text-white' : 'bg-boss-card text-boss-muted border border-boss-border'}`}
          >
            {t === 'clips' ? '🎮 Clips' : t === 'battles' ? '⚔️ Battles' : '🏆 Awards'}
          </button>
        ))}
      </div>

      {/* Content Grid */}
      <div className="px-4 grid grid-cols-3 gap-1.5">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="aspect-video rounded-xl overflow-hidden bg-boss-card relative">
            <img src={`https://images.pexels.com/photos/${[3165335, 442576, 1174746, 3165335, 442576, 1174746][i - 1]}/pexels-photo-${[3165335, 442576, 1174746, 3165335, 442576, 1174746][i - 1]}.jpeg?auto=compress&cs=tinysrgb&w=200`} alt="clip" className="w-full h-full object-cover" />
            <div className="absolute bottom-1 left-1 flex items-center gap-0.5 bg-black/60 rounded px-1 py-0.5">
              <span className="text-white text-[9px] font-bold">↑ {(Math.random() * 3000 | 0).toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>

      {isOwn && (
        <div className="px-4 mt-8">
          <button onClick={signOut} className="w-full py-3 rounded-xl border border-boss-border text-boss-muted text-sm font-bold uppercase">
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
