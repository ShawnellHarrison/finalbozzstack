export interface Profile {
  id: string;
  username: string | null;
  avatar_url: string | null;
  bio: string | null;
  creator_monetized: boolean;
  monetization_plan: string;
  subscription_status: string;
  stripe_customer_id: string | null;
  support_cashapp: string | null;
  support_venmo: string | null;
  support_paypal: string | null;
  support_stripe_link: string | null;
  support_kofi: string | null;
  support_buymeacoffee: string | null;
  support_patreon: string | null;
  support_twitch: string | null;
  support_youtube: string | null;
  support_tiktok: string | null;
  support_linktree: string | null;
  support_beacons: string | null;
  support_merch: string | null;
  support_website: string | null;
  created_at: string;
}

export interface Clip {
  id: string;
  user_id: string;
  video_url: string;
  thumbnail_url: string | null;
  title: string;
  description: string | null;
  game: string | null;
  // Shorts-style video metadata
  duration_seconds: number;
  video_width: number | null;
  video_height: number | null;
  aspect_ratio: string;
  is_vertical: boolean;
  // Engagement
  upvotes: number;
  saves_count: number;
  meme_count: number;
  shares_count: number;
  view_count: number;
  // Competition
  wins: number;
  losses: number;
  streak: number;
  power_level: number;
  award_count: number;
  clip_status: string;
  created_at: string;
  profiles?: Profile;
}

export interface Battle {
  id: string;
  creator_id: string | null;
  battle_title: string | null;
  clip_a_id: string;
  clip_b_id: string;
  votes_a: number;
  votes_b: number;
  winner_clip_id: string | null;
  battle_status: string;
  created_at: string;
  clip_a?: Clip;
  clip_b?: Clip;
  profiles?: Profile;
}

export interface Award {
  id: string;
  clip_id: string;
  user_id: string;
  award_name: string;
  rarity: AwardRarity;
  created_at: string;
  clips?: Clip;
  profiles?: Profile;
}

export interface MemeComment {
  id: string;
  clip_id: string;
  user_id: string;
  meme_type: string;
  meme_image: string | null;
  created_at: string;
  profiles?: Profile;
}

export interface BattleVote {
  id: string;
  battle_id: string;
  user_id: string;
  voted_clip_id: string;
  created_at: string;
}

export interface Share {
  id: string;
  clip_id: string;
  user_id: string | null;
  platform: string | null;
  created_at: string;
}

export type AwardRarity = 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';

export interface AwardDefinition {
  name: string;
  emoji: string;
  rarity: AwardRarity;
  description: string;
}

export const AWARDS: AwardDefinition[] = [
  { name: 'Final Boss Award', emoji: '👑', rarity: 'mythic',    description: 'The ultimate gaming achievement' },
  { name: 'Most Savage Clip', emoji: '🔥', rarity: 'legendary', description: 'Pure destruction energy' },
  { name: 'Meme Lord',        emoji: '😂', rarity: 'epic',      description: 'Turned into internet gold' },
  { name: 'Battle Demon',     emoji: '⚔️', rarity: 'legendary', description: 'Dominating the battle arena' },
  { name: 'Fatality Award',   emoji: '💀', rarity: 'epic',      description: 'Absolutely eliminated' },
  { name: 'Clutch God',       emoji: '🎯', rarity: 'legendary', description: 'Won when it mattered most' },
  { name: 'Rising Boss',      emoji: '🚀', rarity: 'rare',      description: 'Coming up fast' },
  { name: 'Coldest Play',     emoji: '🧊', rarity: 'epic',      description: 'Ice cold execution' },
  { name: 'Crowd Favorite',   emoji: '🤘', rarity: 'rare',      description: 'The people chose you' },
  { name: 'Weekly Champion',  emoji: '🏆', rarity: 'epic',      description: 'Ruled the week' },
  { name: 'Global Boss',      emoji: '🌍', rarity: 'mythic',    description: 'Known worldwide' },
];

export const MEME_REACTIONS = [
  { type: 'skill_issue',       label: 'Skill Issue',         emoji: '💀' },
  { type: 'bro_cooked',        label: 'Bro Cooked',          emoji: '🔥' },
  { type: 'npc_energy',        label: 'NPC Energy',          emoji: '🤖' },
  { type: 'delete_game',       label: 'Delete The Game',     emoji: '🗑️' },
  { type: 'controller_broken', label: 'Controller Broken',   emoji: '🎮' },
  { type: 'hes_him',           label: "He's Him",            emoji: '👑' },
  { type: 'lag_saved',         label: 'Lag Saved Him',       emoji: '📶' },
  { type: 'final_boss',        label: 'Final Boss Energy',   emoji: '😈' },
  { type: 'insane',            label: 'INSANE',              emoji: '🤯' },
  { type: 'gg_ez',             label: 'GG EZ',               emoji: '🏆' },
  { type: 'carry',             label: 'Carried Hard',        emoji: '🏋️' },
  { type: 'touch_grass',       label: 'Touch Grass',         emoji: '🌿' },
];

export const GAMES = [
  'Call of Duty: Warzone',
  'Apex Legends',
  'Fortnite',
  'Valorant',
  'League of Legends',
  'Counter-Strike 2',
  'Overwatch 2',
  'Rocket League',
  'Minecraft',
  'GTA V',
  'Elden Ring',
  'Street Fighter 6',
  'Tekken 8',
  'FIFA 24',
  'NBA 2K24',
  'Other',
];
