'use client';

import Link from 'next/link';
import { Heart, ArrowRight, Film } from 'lucide-react';
import WeddingReelsGallery from './WeddingReelsGallery';

export default function WeddingReelsSection() {
  return (
    <section
      id="wedding-reels"
      className="relative py-24 bg-[#050505] overflow-hidden border-b border-white/5"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-gradient-to-tr from-purple-600/10 via-pink-600/10 to-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10 border border-purple-500/30 mb-4 shadow-[0_0_15px_rgba(236,72,153,0.2)]">
            <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
            <span className="text-xs font-mono text-pink-300 uppercase tracking-widest font-semibold">
              WEDDING REELS COLLECTION
            </span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Cinematic <span className="text-gradient">Wedding Reels</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed">
            Explore our latest wedding highlight reels — edited with emotional pacing, vibrant color grading, and beat-synced transitions.
          </p>
        </div>

        {/* All 6 Wedding Reels Grid */}
        <WeddingReelsGallery compact />

        {/* Dedicated Page Link CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/wedding-reels"
            data-cursor="hover"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:scale-105 transition-all duration-300"
          >
            <Film className="w-4 h-4" />
            <span>Open Dedicated Wedding Reels Page</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
