import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swords, Zap, Trophy, Gamepad2 } from 'lucide-react';
import { Battle } from '../../types';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

interface BattleCardProps {
  battle: Battle;
}

export default function BattleCard({ battle }: BattleCardProps) {
  const { user } = useAuth();
  const [votesA, setVotesA] = useState(battle.votes_a);
  const [votesB, setVotesB] = useState(battle.votes_b);
  const [voted, setVoted] = useState<'a' | 'b' | null>(null);

  const total  = votesA + votesB;
  const pctA   = total > 0 ? Math.round((votesA / total) * 100) : 50;
  const pctB   = 100 - pctA;

  async function handleVote(e: React.MouseEvent, side: 'a' | 'b') {
    e.preventDefault();
    if (!user || voted) return;
    const clipId = side === 'a' ? battle.clip_a_id : battle.clip_b_id;
    const { error } = await supabase.from('battle_votes').insert({ battle_id: battle.id, user_id: user.id, voted_for_clip_id: clipId });
    if (error) return;
    if (side === 'a') { setVotesA((v) => v + 1); await supabase.from('battles').update({ votes_a: votesA + 1 }).eq('id', battle.id); }
    else              { setVotesB((v) => v + 1); await supabase.from('battles').update({ votes_b: votesB + 1 }).eq('id', battle.id); }
    setVoted(side);
  }

  const clipA = battle.clip_a;
  const clipB = battle.clip_b;

  return (
    <Link to={`/battle/${battle.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden border border-boss-red/30"
        style={{ background: 'linear-gradient(135deg, #1a0000 0%, #050505 50%, #1a0a00 100%)' }}
      >
        {/* Animated top stripe */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-boss-red to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-boss-orange to-transparent" />

        {/* Header */}
        <div className="px-4 pt-3 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-boss-red/20 border border-boss-red/40 rounded-full px-2.5 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-boss-red animate-pulse" />
              <Swords size={11} className="text-boss-red" />
              <span className="text-boss-red text-[10px] font-black uppercase tracking-widest">Live Battle</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-boss-subtle text-[11px]">
            <Gamepad2 size={11} className="text-boss-orange" />
            <span>{total.toLocaleString()} votes</span>
          </div>
        </div>

        <h3 className="px-4 pb-3 text-white font-black text-sm uppercase tracking-wide">{battle.battle_title}</h3>

        {/* ── CLIPS ── */}
        <div className="px-3 pb-3 grid grid-cols-[1fr_48px_1fr] gap-2 items-center">

          {/* Clip A */}
          <motion.div
            whileTap={{ scale: 0.96 }}
            onClick={(e) => handleVote(e, 'a')}
            className={`relative rounded-xl overflow-hidden cursor-pointer select-none transition-all ${
              voted === 'a' ? 'ring-2 ring-boss-red shadow-boss-red' : voted ? 'opacity-50' : 'hover:ring-1 hover:ring-boss-red/40'
            }`}
          >
            <img
              src={clipA?.thumbnail_url || 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=300'}
              alt={clipA?.title}
              className="w-full aspect-[9/16] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

            {/* HUD corners */}
            <div className="absolute top-1 left-1 w-3 h-3 border-t border-l border-boss-red/60" />
            <div className="absolute bottom-1 right-1 w-3 h-3 border-b border-r border-boss-red/60" />

            {/* Game chip */}
            {clipA?.game && (
              <div className="absolute top-2 left-2">
                <span className="bg-black/70 backdrop-blur-sm text-[9px] font-black text-boss-muted px-1.5 py-0.5 rounded uppercase">
                  🎮 {clipA.game.split(':')[0].trim()}
                </span>
              </div>
            )}

            <div className="absolute bottom-0 left-0 right-0 p-2">
              <p className="text-white text-[11px] font-bold line-clamp-2 leading-tight">{clipA?.title || 'Clip A'}</p>
              <p className="text-boss-muted text-[10px]">@{clipA?.profiles?.username}</p>
              {voted && (
                <p className={`font-black text-xl mt-0.5 ${voted === 'a' ? 'text-boss-red' : 'text-boss-muted'}`}>{pctA}%</p>
              )}
            </div>
            {voted === 'a' && (
              <div className="absolute top-2 right-2 bg-boss-red rounded-full p-1 shadow-boss-red">
                <Trophy size={11} className="text-white" />
              </div>
            )}
          </motion.div>

          {/* VS CENTER */}
          <div className="flex flex-col items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-boss shadow-boss-red"
            >
              <span className="text-white font-black text-xs">VS</span>
            </motion.div>
            {!voted && (
              <div className="flex flex-col items-center gap-0.5">
                <span className="w-px h-4 bg-boss-border" />
                <Zap size={10} className="text-boss-orange" />
                <span className="w-px h-4 bg-boss-border" />
              </div>
            )}
          </div>

          {/* Clip B */}
          <motion.div
            whileTap={{ scale: 0.96 }}
            onClick={(e) => handleVote(e, 'b')}
            className={`relative rounded-xl overflow-hidden cursor-pointer select-none transition-all ${
              voted === 'b' ? 'ring-2 ring-boss-orange shadow-boss-orange' : voted ? 'opacity-50' : 'hover:ring-1 hover:ring-boss-orange/40'
            }`}
          >
            <img
              src={clipB?.thumbnail_url || 'https://images.pexels.com/photos/1174746/pexels-photo-1174746.jpeg?auto=compress&cs=tinysrgb&w=300'}
              alt={clipB?.title}
              className="w-full aspect-[9/16] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute top-1 right-1 w-3 h-3 border-t border-r border-boss-orange/60" />
            <div className="absolute bottom-1 left-1 w-3 h-3 border-b border-l border-boss-orange/60" />

            {clipB?.game && (
              <div className="absolute top-2 right-2">
                <span className="bg-black/70 backdrop-blur-sm text-[9px] font-black text-boss-muted px-1.5 py-0.5 rounded uppercase">
                  🎮 {clipB.game.split(':')[0].trim()}
                </span>
              </div>
            )}

            <div className="absolute bottom-0 left-0 right-0 p-2">
              <p className="text-white text-[11px] font-bold line-clamp-2 leading-tight">{clipB?.title || 'Clip B'}</p>
              <p className="text-boss-muted text-[10px]">@{clipB?.profiles?.username}</p>
              {voted && (
                <p className={`font-black text-xl mt-0.5 ${voted === 'b' ? 'text-boss-orange' : 'text-boss-muted'}`}>{pctB}%</p>
              )}
            </div>
            {voted === 'b' && (
              <div className="absolute top-2 left-2 bg-boss-orange rounded-full p-1 shadow-boss-orange">
                <Trophy size={11} className="text-white" />
              </div>
            )}
          </motion.div>
        </div>

        {/* Vote bar */}
        {voted ? (
          <div className="px-4 pb-4">
            <div className="h-2.5 rounded-full overflow-hidden bg-boss-border flex">
              <motion.div initial={{ width: '50%' }} animate={{ width: `${pctA}%` }} transition={{ duration: 0.6, ease: 'easeOut' }} className="h-full bg-boss-red" />
              <motion.div initial={{ width: '50%' }} animate={{ width: `${pctB}%` }} transition={{ duration: 0.6, ease: 'easeOut' }} className="h-full bg-boss-orange" />
            </div>
            <div className="flex justify-between mt-1 text-[10px] font-bold">
              <span className="text-boss-red">{votesA.toLocaleString()} votes</span>
              <span className="text-boss-orange">{votesB.toLocaleString()} votes</span>
            </div>
          </div>
        ) : (
          <div className="pb-3 text-center">
            <span className="text-boss-subtle text-[11px] font-semibold uppercase tracking-wider">Tap a clip to cast your vote</span>
          </div>
        )}
      </motion.div>
    </Link>
  );
}
