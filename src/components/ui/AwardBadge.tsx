import { AwardRarity } from '../../types';

interface AwardBadgeProps {
  name: string;
  emoji: string;
  rarity: AwardRarity;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

const rarityConfig: Record<AwardRarity, { border: string; bg: string; text: string; glow: string; label: string; scanline: string }> = {
  common: {
    border: 'border-amber-700', bg: 'bg-amber-950/40', text: 'text-amber-400',
    glow: '', label: 'COMMON', scanline: '',
  },
  rare: {
    border: 'border-blue-500', bg: 'bg-blue-950/40', text: 'text-blue-400',
    glow: 'shadow-[0_0_12px_rgba(59,130,246,0.4)]', label: 'RARE', scanline: 'from-blue-500/0 via-blue-400/20 to-blue-500/0',
  },
  epic: {
    border: 'border-boss-red', bg: 'bg-boss-red/10', text: 'text-boss-red',
    glow: 'shadow-boss-red', label: 'EPIC', scanline: 'from-boss-red/0 via-boss-red/20 to-boss-red/0',
  },
  legendary: {
    border: 'border-boss-gold', bg: 'bg-boss-gold/10', text: 'text-boss-gold',
    glow: 'shadow-boss-gold', label: 'LEGENDARY', scanline: 'from-boss-gold/0 via-boss-gold/30 to-boss-gold/0',
  },
  mythic: {
    border: 'border-boss-red', bg: 'bg-gradient-to-br from-boss-red/20 to-boss-gold/10', text: 'text-boss-orange',
    glow: 'shadow-[0_0_20px_rgba(255,60,0,0.6),0_0_40px_rgba(255,215,0,0.2)]', label: 'MYTHIC',
    scanline: 'from-boss-red/0 via-boss-orange/40 to-boss-gold/0',
  },
};

const sizeConfig = {
  sm: { wrap: 'px-2 py-1 gap-1.5 rounded-lg', emoji: 'text-sm', name: 'text-[10px]', label: 'text-[7px]' },
  md: { wrap: 'px-3 py-1.5 gap-2 rounded-xl',  emoji: 'text-base', name: 'text-xs', label: 'text-[8px]' },
  lg: { wrap: 'px-4 py-2.5 gap-2.5 rounded-xl', emoji: 'text-2xl', name: 'text-sm', label: 'text-[9px]' },
};

export default function AwardBadge({ name, emoji, rarity, size = 'md', animated = false }: AwardBadgeProps) {
  const rc = rarityConfig[rarity];
  const sc = sizeConfig[size];

  return (
    <div className={`relative inline-flex items-center overflow-hidden border ${rc.border} ${rc.bg} ${rc.glow} ${sc.wrap} ${animated ? 'animate-pulse-red' : ''}`}>
      {/* Scan-line shimmer for rare+ */}
      {rc.scanline && (
        <div className={`absolute inset-0 bg-gradient-to-r ${rc.scanline} animate-scan pointer-events-none`} />
      )}

      {emoji && <span className={`relative z-10 ${sc.emoji}`}>{emoji}</span>}

      {name && (
        <div className="relative z-10 flex flex-col leading-none">
          <span className={`${sc.name} font-black ${rc.text} uppercase tracking-wide`}>{name}</span>
          <span className={`${sc.label} font-black tracking-widest ${rc.text} opacity-60 uppercase`}>{rc.label}</span>
        </div>
      )}
    </div>
  );
}
