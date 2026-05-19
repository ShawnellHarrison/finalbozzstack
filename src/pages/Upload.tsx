import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload as UploadIcon, Swords, Gamepad2, ChevronDown, X, CheckCircle, AlertTriangle, Clock, Smartphone } from 'lucide-react';
import Header from '../components/layout/Header';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { GAMES } from '../types';

type UploadMode = 'select' | 'clip' | 'battle';

interface VideoMeta {
  duration: number;
  width: number;
  height: number;
  isVertical: boolean;
  isOver60s: boolean;
}

export default function Upload() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<UploadMode>('select');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [game, setGame] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [videoMeta, setVideoMeta] = useState<VideoMeta | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const hiddenVideoRef = useRef<HTMLVideoElement>(null);

  function validateVideo(file: File) {
    setError('');
    setVideoMeta(null);
    setSelectedFile(null);
    setPreviewUrl('');

    const url = URL.createObjectURL(file);
    const vid = hiddenVideoRef.current ?? document.createElement('video');
    vid.src = url;
    vid.onloadedmetadata = () => {
      const dur = vid.duration;
      const w   = vid.videoWidth;
      const h   = vid.videoHeight;
      const meta: VideoMeta = {
        duration: dur,
        width: w,
        height: h,
        isVertical: h > w,
        isOver60s: dur > 60,
      };
      setVideoMeta(meta);
      if (meta.isOver60s) {
        setError('Final Boss clips must be under 60 seconds. Please trim your video and try again.');
        URL.revokeObjectURL(url);
        return;
      }
      setSelectedFile(file);
      setPreviewUrl(url);
    };
    vid.onerror = () => {
      setError('Could not read this video file. Please try a different file.');
    };
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) validateVideo(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('video/')) validateVideo(file);
  }

  async function handlePost() {
    if (!user || !profile) { navigate('/login'); return; }
    if (!title.trim()) { setError('Title is required.'); return; }
    if (!game) { setError('Please select a game.'); return; }
    if (videoMeta?.isOver60s) { setError('Final Boss clips must be under 60 seconds.'); return; }
    setLoading(true);
    setError('');
    const url = previewUrl || videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4';
    const { error: err } = await supabase.from('clips').insert({
      user_id: user.id,
      video_url: url,
      thumbnail_url: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: title.trim(),
      description: description.trim(),
      game,
    });
    setLoading(false);
    if (err) { setError(err.message); return; }
    setSuccess(true);
    setTimeout(() => navigate('/clips'), 2200);
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-boss-black pb-20">
        <Header title="Upload" />
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
          <span className="text-6xl mb-4">😈</span>
          <h2 className="text-white font-black text-xl mb-2 uppercase">Join the Arena</h2>
          <p className="text-boss-muted text-sm mb-6">Sign in to upload gaming clips and battle for glory.</p>
          <motion.button whileTap={{ scale: 0.95 }} onClick={() => navigate('/login')}
            className="px-8 py-3 rounded-xl bg-gradient-boss text-white font-black uppercase tracking-wider shadow-boss-red">
            Sign In to Upload
          </motion.button>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-boss-black flex flex-col items-center justify-center gap-4">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12 }}
          className="w-24 h-24 rounded-full bg-gradient-boss flex items-center justify-center shadow-boss-glow">
          <CheckCircle size={44} className="text-white" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-center">
          <h2 className="text-white font-black text-2xl uppercase">Clip Posted!</h2>
          <p className="text-boss-muted text-sm mt-1">Entering the arena...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-boss-black pb-20">
      <Header title="Upload Gaming Clip" />

      {/* Hidden video for duration check */}
      <video ref={hiddenVideoRef} className="hidden" />

      <AnimatePresence mode="wait">

        {/* ── MODE SELECT ── */}
        {mode === 'select' && (
          <motion.div key="select" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="px-4 py-6">
            <div className="text-center mb-6">
              <h2 className="text-white font-black text-2xl uppercase tracking-wide">Post Your Best</h2>
              <p className="text-boss-orange font-bold text-sm mt-1">Short clips. Big wins.</p>
            </div>

            {/* Rules banner */}
            <div className="mb-5 p-4 rounded-2xl bg-boss-glass border border-boss-border flex items-start gap-3">
              <Clock size={18} className="text-boss-orange flex-none mt-0.5" />
              <div>
                <p className="text-white font-bold text-sm mb-0.5">Upload a gaming clip under 60 seconds.</p>
                <p className="text-boss-muted text-xs">Vertical 9:16 Shorts-style clips get the most reach. Post your best gaming moment in under a minute.</p>
              </div>
            </div>

            <motion.button whileTap={{ scale: 0.97 }} onClick={() => setMode('battle')}
              className="w-full p-5 rounded-2xl border-2 border-boss-red bg-boss-red/10 text-left mb-3">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-boss-red flex items-center justify-center shadow-boss-red">
                  <Swords size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-black text-lg">⚔️ Start Clip Battle</h3>
                  <p className="text-boss-muted text-xs">Pit two clips head-to-head</p>
                </div>
              </div>
              <p className="text-boss-muted text-sm">Upload 2 clips and let the community decide who wins. Earn battle wins and climb the rankings.</p>
            </motion.button>

            <motion.button whileTap={{ scale: 0.97 }} onClick={() => setMode('clip')}
              className="w-full p-5 rounded-2xl border-2 border-boss-orange bg-boss-orange/10 text-left">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-boss-orange flex items-center justify-center shadow-boss-orange">
                  <Gamepad2 size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-black text-lg">🎮 Upload Gaming Clip</h3>
                  <p className="text-boss-muted text-xs">Single clip · under 60 seconds</p>
                </div>
              </div>
              <p className="text-boss-muted text-sm">Share your best gaming moment. Get upvotes, meme reactions, awards, and enter battles later.</p>
            </motion.button>
          </motion.div>
        )}

        {/* ── UPLOAD FORM ── */}
        {(mode === 'clip' || mode === 'battle') && (
          <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="px-4 py-4">
            <button onClick={() => { setMode('select'); setError(''); setVideoMeta(null); setSelectedFile(null); setPreviewUrl(''); }}
              className="flex items-center gap-2 text-boss-muted text-sm mb-5 hover:text-boss-orange transition-colors">
              <X size={14} /> Back
            </button>

            <h2 className="text-white font-black text-xl uppercase mb-0.5">
              {mode === 'battle' ? '⚔️ Start Clip Battle' : '🎮 Upload Gaming Clip'}
            </h2>
            <p className="text-boss-muted text-sm mb-5">Post your best gaming moment in under a minute.</p>

            {/* ── UPLOAD ZONE ── */}
            {!previewUrl ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl p-8 flex flex-col items-center gap-3 cursor-pointer transition-all mb-4 ${
                  dragOver ? 'border-boss-orange bg-boss-orange/10' : 'border-boss-border bg-boss-glass hover:border-boss-orange/50'
                }`}
              >
                <div className="w-16 h-16 rounded-2xl bg-boss-border flex items-center justify-center">
                  <UploadIcon size={28} className="text-boss-muted" />
                </div>
                <div className="text-center">
                  <p className="text-boss-text font-bold text-sm">Tap to upload gaming clip</p>
                  <p className="text-boss-subtle text-xs mt-1">MP4, MOV · Max 60 seconds · Under 500MB</p>
                </div>

                {/* Vertical format tip */}
                <div className="flex items-center gap-2 bg-boss-glass border border-boss-border rounded-xl px-3 py-2 w-full">
                  <Smartphone size={14} className="text-boss-orange flex-none" />
                  <p className="text-boss-muted text-xs">Vertical 9:16 format recommended for maximum reach.</p>
                </div>

                <input ref={fileRef} type="file" accept="video/*" className="hidden" onChange={handleFileChange} />
              </div>
            ) : (
              /* ── PREVIEW ── */
              <div className="relative mb-4 rounded-2xl overflow-hidden border border-boss-border" style={{ aspectRatio: '9/16', maxHeight: '420px' }}>
                <video src={previewUrl} muted loop autoPlay playsInline className="w-full h-full object-cover" />
                <button onClick={() => { setPreviewUrl(''); setSelectedFile(null); setVideoMeta(null); if (fileRef.current) fileRef.current.value = ''; }}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 flex items-center justify-center text-white border border-white/20">
                  <X size={14} />
                </button>
                {/* Duration badge */}
                {videoMeta && (
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/70 backdrop-blur-sm rounded-full px-2.5 py-1">
                    <Clock size={11} className="text-boss-orange" />
                    <span className="text-white text-[11px] font-bold">{Math.round(videoMeta.duration)}s</span>
                  </div>
                )}
                {/* Format badge */}
                {videoMeta && (
                  <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/70 backdrop-blur-sm rounded-full px-2.5 py-1">
                    <Smartphone size={10} className={videoMeta.isVertical ? 'text-boss-orange' : 'text-boss-muted'} />
                    <span className={`text-[10px] font-bold ${videoMeta.isVertical ? 'text-boss-orange' : 'text-boss-subtle'}`}>
                      {videoMeta.isVertical ? '9:16 ✓' : 'Landscape'}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Or paste URL */}
            {!previewUrl && (
              <div className="mb-4">
                <label className="block text-boss-muted text-xs font-bold uppercase tracking-wider mb-1.5">Or paste video URL</label>
                <input type="url" value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-boss-glass border border-boss-border rounded-xl px-4 py-3 text-boss-text placeholder-boss-subtle focus:outline-none focus:border-boss-orange transition-colors text-sm" />
              </div>
            )}

            {/* Validation messages */}
            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="mb-4 p-3 rounded-xl bg-boss-red/10 border border-boss-red/40 flex items-start gap-2">
                  <X size={14} className="text-boss-red flex-none mt-0.5" />
                  <p className="text-boss-red text-sm font-medium">{error}</p>
                </motion.div>
              )}
              {!error && videoMeta && !videoMeta.isVertical && !videoMeta.isOver60s && (
                <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="mb-4 p-3 rounded-xl bg-boss-orange/10 border border-boss-orange/30 flex items-start gap-2">
                  <AlertTriangle size={14} className="text-boss-orange flex-none mt-0.5" />
                  <p className="text-boss-orange text-sm font-medium">Vertical Shorts-style clips perform best. Consider filming in 9:16 format.</p>
                </motion.div>
              )}
              {!error && videoMeta && videoMeta.isVertical && !videoMeta.isOver60s && (
                <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="mb-4 p-3 rounded-xl bg-green-900/20 border border-green-700/40 flex items-start gap-2">
                  <CheckCircle size={14} className="text-green-400 flex-none mt-0.5" />
                  <p className="text-green-400 text-sm font-medium">Vertical format detected. This clip is ready for the arena.</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Game */}
            <div className="mb-4">
              <label className="block text-boss-muted text-xs font-bold uppercase tracking-wider mb-1.5">Game *</label>
              <div className="relative">
                <select value={game} onChange={(e) => setGame(e.target.value)}
                  className="w-full bg-boss-glass border border-boss-border rounded-xl px-4 py-3 text-boss-text focus:outline-none focus:border-boss-orange transition-colors appearance-none text-sm">
                  <option value="">Select game...</option>
                  {GAMES.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
                <ChevronDown size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-boss-subtle pointer-events-none" />
              </div>
            </div>

            {/* Title */}
            <div className="mb-4">
              <label className="block text-boss-muted text-xs font-bold uppercase tracking-wider mb-1.5">
                Title * <span className="text-boss-subtle font-normal normal-case">({title.length}/80)</span>
              </label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value.slice(0, 80))}
                placeholder="Insane 1v4 Clutch!"
                className="w-full bg-boss-glass border border-boss-border rounded-xl px-4 py-3 text-boss-text placeholder-boss-subtle focus:outline-none focus:border-boss-orange transition-colors text-sm" />
            </div>

            {/* Description */}
            <div className="mb-5">
              <label className="block text-boss-muted text-xs font-bold uppercase tracking-wider mb-1.5">Description (optional)</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)}
                placeholder="Pulled off the impossible..."
                rows={2}
                className="w-full bg-boss-glass border border-boss-border rounded-xl px-4 py-3 text-boss-text placeholder-boss-subtle focus:outline-none focus:border-boss-orange transition-colors resize-none text-sm" />
            </div>

            {/* Monetization notice */}
            {profile?.creator_monetized ? (
              <div className="mb-5 p-3 rounded-xl bg-boss-gold/10 border border-boss-gold/30 flex items-center gap-2">
                <span className="text-boss-gold text-lg">💸</span>
                <div>
                  <p className="text-boss-gold text-xs font-black uppercase tracking-wider">Monetization Active</p>
                  <p className="text-boss-muted text-[11px]">Your support links will appear on this clip.</p>
                </div>
              </div>
            ) : (
              <div className="mb-5 p-3 rounded-xl bg-boss-glass border border-boss-border flex items-center gap-2">
                <span className="text-boss-muted text-lg">🔒</span>
                <div className="flex-1">
                  <p className="text-boss-muted text-xs font-bold uppercase tracking-wider">Unlock Monetization — $2.75/mo</p>
                  <p className="text-boss-subtle text-[11px]">Add Cash App, Venmo, Patreon & more.</p>
                </div>
                <motion.button whileTap={{ scale: 0.92 }} onClick={() => navigate('/subscribe')}
                  className="px-3 py-1.5 rounded-lg border border-boss-gold text-boss-gold text-[11px] font-black uppercase flex-none">
                  Unlock
                </motion.button>
              </div>
            )}

            <motion.button whileTap={{ scale: 0.97 }} onClick={handlePost} disabled={loading || !!videoMeta?.isOver60s}
              className="w-full py-4 rounded-xl bg-gradient-boss text-white font-black uppercase tracking-wider shadow-boss-red text-base disabled:opacity-50">
              {loading ? 'Posting...' : '🚀 Post Gaming Clip'}
            </motion.button>

            <p className="text-center text-boss-subtle text-xs mt-3">Short clips. Big wins.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
