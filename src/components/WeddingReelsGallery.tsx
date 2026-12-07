'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Film,
  Sparkles,
  Clock,
  MessageCircle,
} from 'lucide-react';
import { WEDDING_REELS, WeddingReel } from '../data/weddingReelsData';
import { PERSONAL_INFO } from '../data/portfolioData';

type FilterType = 'All' | 'Vertical Reel' | 'Widescreen Teaser';

interface WeddingReelsGalleryProps {
  compact?: boolean;
}

export default function WeddingReelsGallery({ compact = false }: WeddingReelsGalleryProps) {
  const [filter, setFilter] = useState<FilterType>('All');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const [selectedReel, setSelectedReel] = useState<WeddingReel | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const filteredReels =
    filter === 'All'
      ? WEDDING_REELS
      : WEDDING_REELS.filter((reel) => reel.category === filter);

  const togglePlay = (id: string) => {
    const targetVideo = videoRefs.current[id];
    if (!targetVideo) return;

    // Pause any other currently playing video
    Object.entries(videoRefs.current).forEach(([vidId, el]) => {
      if (vidId !== id && el && !el.paused) {
        el.pause();
      }
    });

    if (targetVideo.paused) {
      targetVideo.play().catch(() => {});
      setPlayingId(id);
    } else {
      targetVideo.pause();
      setPlayingId(null);
    }
  };

  const toggleMute = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const targetVideo = videoRefs.current[id];
    const nextMuted = !(mutedMap[id] ?? false);
    if (targetVideo) {
      targetVideo.muted = nextMuted;
    }
    setMutedMap((prev) => ({ ...prev, [id]: nextMuted }));
  };

  const openModal = (reel: WeddingReel) => {
    // Pause grid playback before opening modal
    Object.values(videoRefs.current).forEach((el) => {
      if (el && !el.paused) el.pause();
    });
    setPlayingId(null);
    setSelectedReel(reel);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedReel) return;
      if (e.key === 'Escape') {
        setSelectedReel(null);
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredReels.findIndex((r) => r.id === selectedReel.id);
        setSelectedReel(filteredReels[(idx - 1 + filteredReels.length) % filteredReels.length]);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredReels.findIndex((r) => r.id === selectedReel.id);
        setSelectedReel(filteredReels[(idx + 1) % filteredReels.length]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedReel, filteredReels]);

  return (
    <>
      {/* Filter Pills */}
      {!compact && (
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {(['All', 'Vertical Reel', 'Widescreen Teaser'] as FilterType[]).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                data-cursor="hover"
                className={`px-5 py-2 text-xs font-semibold rounded-full transition-all duration-300 ${
                  active
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(139,92,246,0.45)] scale-105'
                    : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab === 'All' ? `All Reels (${WEDDING_REELS.length})` : tab}
              </button>
            );
          })}
        </div>
      )}

      {/* Reels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredReels.map((reel, index) => {
          const isPlaying = playingId === reel.id;
          const isMuted = mutedMap[reel.id] ?? false;

          return (
            <motion.article
              key={reel.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group relative rounded-3xl overflow-hidden bg-white/[0.02] border border-white/10 hover:border-purple-500/50 shadow-2xl flex flex-col justify-between transition-all duration-300"
            >
              {/* Video Viewport */}
              <div
                onClick={() => togglePlay(reel.id)}
                data-cursor="hover"
                className="relative w-full aspect-[9/16] bg-black overflow-hidden cursor-pointer"
              >
                <video
                  ref={(el) => {
                    videoRefs.current[reel.id] = el;
                  }}
                  src={`${reel.videoSrc}#t=0.1`}
                  playsInline
                  loop
                  preload="metadata"
                  muted={isMuted}
                  onEnded={() => setPlayingId(null)}
                  className={`w-full h-full ${
                    reel.aspect === '16:9' ? 'object-contain bg-[#06060a]' : 'object-cover'
                  }`}
                />

                {/* Subtle Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/40 pointer-events-none transition-opacity duration-300 ${
                    isPlaying ? 'opacity-30 group-hover:opacity-70' : 'opacity-75'
                  }`}
                />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-black/70 border border-white/15 backdrop-blur-md text-cyan-300 flex items-center gap-1.5">
                    <Film className="w-3 h-3" />
                    {reel.aspect}
                  </span>

                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-purple-500/25 border border-purple-500/40 backdrop-blur-md text-purple-200 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {reel.duration}
                  </span>
                </div>

                {/* Center Play / Pause Button */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-300 pointer-events-none ${
                    isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
                  }`}
                >
                  <div className="w-16 h-16 rounded-full bg-purple-600/85 backdrop-blur-md border border-purple-300/60 text-white flex items-center justify-center shadow-[0_0_25px_rgba(139,92,246,0.65)] group-hover:scale-110 transition-transform">
                    {isPlaying ? (
                      <Pause className="w-7 h-7 fill-white" />
                    ) : (
                      <Play className="w-7 h-7 fill-white ml-1" />
                    )}
                  </div>
                </div>

                {/* Bottom Controls Overlay */}
                <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => toggleMute(e, reel.id)}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="p-2.5 rounded-full bg-black/70 border border-white/15 text-gray-200 hover:text-white hover:border-purple-400/60 backdrop-blur-md transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(reel);
                    }}
                    aria-label="Open theater mode"
                    className="p-2.5 rounded-full bg-black/70 border border-white/15 text-gray-200 hover:text-white hover:border-cyan-400/60 backdrop-blur-md transition-colors"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Card Metadata */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 bg-gradient-to-b from-white/[0.02] to-transparent">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-purple-300 mb-1.5">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    <span>{reel.subtitle}</span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white group-hover:text-purple-300 transition-colors">
                    {reel.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed font-light line-clamp-2">
                    {reel.description}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {reel.tools.slice(0, 2).map((tool) => (
                      <span
                        key={tool}
                        className="text-[10px] font-mono text-gray-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal(reel)}
                    className="text-xs font-semibold text-cyan-400 hover:text-white transition-colors shrink-0"
                  >
                    Watch Full &rarr;
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Theater Lightbox Modal */}
      <AnimatePresence>
        {selectedReel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReel(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative z-10 w-full max-w-4xl rounded-3xl bg-[#080811] border border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 bg-white/[0.02]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {selectedReel.category}
                  </span>
                  <span className="text-xs font-mono text-gray-400 hidden sm:inline">
                    {selectedReel.duration} • {selectedReel.aspect}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = filteredReels.findIndex((r) => r.id === selectedReel.id);
                      setSelectedReel(
                        filteredReels[(idx - 1 + filteredReels.length) % filteredReels.length]
                      );
                    }}
                    className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                    title="Previous Reel"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = filteredReels.findIndex((r) => r.id === selectedReel.id);
                      setSelectedReel(filteredReels[(idx + 1) % filteredReels.length]);
                    }}
                    className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                    title="Next Reel"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedReel(null)}
                    className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                    title="Close (Esc)"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 flex justify-center bg-black rounded-2xl border border-white/10 overflow-hidden p-2">
                  <video
                    key={selectedReel.videoSrc}
                    src={selectedReel.videoSrc}
                    controls
                    autoPlay
                    playsInline
                    className={
                      selectedReel.aspect === '16:9'
                        ? 'w-full aspect-video rounded-xl object-contain'
                        : 'w-full max-w-[320px] aspect-[9/16] max-h-[68vh] rounded-xl object-contain'
                    }
                  />
                </div>

                <div className="md:col-span-5 space-y-4">
                  <div>
                    <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">
                      {selectedReel.subtitle}
                    </span>
                    <h3 className="font-heading text-2xl font-extrabold text-white">
                      {selectedReel.title}
                    </h3>
                  </div>

                  <p className="text-sm text-gray-300 font-light leading-relaxed">
                    {selectedReel.description}
                  </p>

                  <div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block mb-2">
                      Editing Workflow
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedReel.tools.map((tool) => (
                        <span
                          key={tool}
                          className="text-xs font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2.5 py-1 rounded-lg"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-2.5">
                    <a
                      href={`${PERSONAL_INFO.socials.whatsapp}?text=${encodeURIComponent(
                        `Hi Krishjot, I watched "${selectedReel.title}" on your Wedding Reels page and would like to discuss a wedding reel edit.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white text-xs font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Book Similar Wedding Edit</span>
                    </a>
                    <Link
                      href="/contact"
                      onClick={() => setSelectedReel(null)}
                      className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-gray-200 text-xs font-semibold text-center block hover:bg-white/10 transition-colors"
                    >
                      Send Project Inquiry
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
