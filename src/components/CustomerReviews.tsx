'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Star,
  Quote,
  PenSquare,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  GalleryHorizontalEnd,
  ArrowUpDown,
  MessageSquarePlus,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import type { PublicReview, ReviewSort, ReviewStats } from '../lib/reviewsDb';
import WriteReviewModal from './WriteReviewModal';

interface CustomerReviewsProps {
  initialReviews: PublicReview[];
  initialStats: ReviewStats;
  hideHeader?: boolean;
  compact?: boolean;
}

function formatReviewDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

export default function CustomerReviews({
  initialReviews,
  initialStats,
  hideHeader = false,
  compact = false,
}: CustomerReviewsProps) {
  const [reviews, setReviews] = useState<PublicReview[]>(initialReviews);
  const [stats, setStats] = useState<ReviewStats>(initialStats);
  const [sort, setSort] = useState<ReviewSort>('newest');
  const [layout, setLayout] = useState<'grid' | 'carousel'>(compact ? 'carousel' : 'grid');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchReviews = useCallback(async (selectedSort: ReviewSort) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/reviews?sort=${selectedSort}`, {
        cache: 'no-store',
      });
      if (!res.ok) return;
      const data = (await res.json()) as {
        reviews: PublicReview[];
        stats: ReviewStats;
      };
      setReviews(data.reviews);
      setStats(data.stats);
      setCarouselIndex(0);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSortChange = (nextSort: ReviewSort) => {
    setSort(nextSort);
    fetchReviews(nextSort);
  };

  useEffect(() => {
    if (layout !== 'carousel' || reviews.length <= 1) return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % reviews.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [layout, reviews.length]);

  const displayedReviews = compact ? reviews.slice(0, 6) : reviews;
  const currentCarousel = displayedReviews[carouselIndex] ?? displayedReviews[0];

  return (
    <section
      id="what-clients-say"
      className={`relative ${hideHeader ? 'py-8' : 'py-20'} bg-[#050505] overflow-hidden`}
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-600/10 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        {!hideHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                VERIFIED CLIENT REVIEWS
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-2">
                What Clients <span className="text-gradient">Say</span>
              </h2>
            </div>
            {compact && (
              <Link
                href="/client-testimonials"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-purple-400 hover:text-cyan-300 transition-colors"
              >
                <span>View All Client Reviews</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        )}

        {/* Rating Summary & Write a Review Action Bar */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl mb-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="px-5 py-3 rounded-2xl bg-gradient-to-br from-purple-600/20 to-cyan-500/20 border border-purple-500/30">
              <div className="font-heading text-3xl sm:text-4xl font-black text-white leading-none">
                {stats.totalCount > 0 ? stats.averageRating.toFixed(1) : '0.0'}
                <span className="text-base text-gray-400 font-normal"> / 5</span>
              </div>
            </div>

            <div>
              <div
                className="flex items-center justify-center sm:justify-start gap-1 text-amber-400 mb-1.5"
                aria-label={`Average rating ${stats.averageRating} out of 5 stars`}
              >
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${
                      s <= Math.round(stats.averageRating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-gray-600'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-gray-300 font-medium">
                {stats.totalCount === 0
                  ? 'No published reviews yet'
                  : `Based on ${stats.totalCount} approved customer ${
                      stats.totalCount === 1 ? 'review' : 'reviews'
                    }`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {displayedReviews.length > 0 && (
              <>
                {/* Sort Control */}
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10">
                  <span className="pl-2.5 pr-1 text-[11px] font-mono text-gray-400 flex items-center gap-1">
                    <ArrowUpDown className="w-3 h-3" />
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSortChange('newest')}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      sort === 'newest'
                        ? 'bg-purple-600 text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Newest
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSortChange('highest')}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      sort === 'highest'
                        ? 'bg-purple-600 text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Highest Rated
                  </button>
                </div>

                {/* Layout Toggle */}
                <div className="inline-flex items-center p-1 rounded-full bg-white/5 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setLayout('grid')}
                    aria-label="Grid view"
                    className={`p-2 rounded-full transition-colors ${
                      layout === 'grid'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayout('carousel')}
                    aria-label="Carousel view"
                    className={`p-2 rounded-full transition-colors ${
                      layout === 'carousel'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <GalleryHorizontalEnd className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}

            {/* Prominent Write a Review Button */}
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              data-cursor="hover"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.65)] hover:scale-105 transition-all duration-300"
            >
              <PenSquare className="w-4 h-4" />
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-56 rounded-3xl bg-white/[0.03] border border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : displayedReviews.length === 0 ? (
          /* Empty State when 0 approved reviews exist yet */
          <div className="p-10 sm:p-14 rounded-3xl bg-white/[0.02] border border-dashed border-white/15 text-center max-w-2xl mx-auto space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/15 border border-purple-500/30 text-purple-300 flex items-center justify-center mx-auto">
              <MessageSquarePlus className="w-7 h-7" />
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
              Be the First to Leave a Review
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
              Have we worked together on a video edit, wedding reel, thumbnail, or graphic design
              project? Share your genuine experience below.
            </p>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white text-xs font-bold hover:opacity-95 transition-opacity"
            >
              <PenSquare className="w-4 h-4" />
              <span>Write a Review</span>
            </button>
          </div>
        ) : layout === 'carousel' && currentCarousel ? (
          /* Carousel View */
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.article
                key={currentCarousel.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-2xl shadow-2xl relative"
              >
                <Quote className="w-14 h-14 text-purple-500/20 absolute top-6 right-6" />

                <div className="flex items-center gap-1 text-amber-400 mb-5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-5 h-5 ${
                        s <= currentCarousel.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-base sm:text-xl text-gray-200 leading-relaxed font-light italic mb-8">
                  &ldquo;{currentCarousel.message}&rdquo;
                </p>

                <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex items-center gap-3.5">
                    {currentCarousel.avatar ? (
                      <img
                        src={currentCarousel.avatar}
                        alt={`${currentCarousel.name} profile avatar`}
                        className="w-12 h-12 rounded-full object-cover border border-purple-400/50"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center font-heading font-bold text-white text-sm">
                        {getInitials(currentCarousel.name)}
                      </div>
                    )}
                    <div>
                      <h3 className="font-heading font-bold text-white text-base">
                        {currentCarousel.name}
                      </h3>
                      <p className="text-xs text-gray-400 flex items-center gap-1.5 mt-0.5">
                        <Calendar className="w-3 h-3 text-cyan-400" />
                        <time dateTime={currentCarousel.createdAt}>
                          {formatReviewDate(currentCarousel.createdAt)}
                        </time>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>

            {displayedReviews.length > 1 && (
              <div className="flex items-center justify-between mt-6">
                <div className="flex gap-2">
                  {displayedReviews.map((rev, idx) => (
                    <button
                      key={rev.id}
                      type="button"
                      onClick={() => setCarouselIndex(idx)}
                      aria-label={`Go to review ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === carouselIndex
                          ? 'w-8 bg-gradient-to-r from-purple-500 to-cyan-400'
                          : 'w-2 bg-white/20'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setCarouselIndex((prev) =>
                        prev === 0 ? displayedReviews.length - 1 : prev - 1
                      )
                    }
                    aria-label="Previous review"
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCarouselIndex((prev) => (prev + 1) % displayedReviews.length)
                    }
                    aria-label="Next review"
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Responsive Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedReviews.map((review, index) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
                className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-purple-500/40 transition-all duration-300 flex flex-col justify-between gap-6 relative shadow-xl"
              >
                <Quote className="w-8 h-8 text-purple-500/20 absolute top-5 right-5" />

                <div>
                  <div
                    className="flex items-center gap-1 text-amber-400 mb-4"
                    aria-label={`Rated ${review.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= review.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-sm text-gray-200 font-light leading-relaxed italic">
                    &ldquo;{review.message}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-white/10">
                  {review.avatar ? (
                    <img
                      src={review.avatar}
                      alt={`${review.name} profile avatar`}
                      className="w-11 h-11 rounded-full object-cover border border-purple-400/50 shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center font-heading font-bold text-white text-xs shrink-0">
                      {getInitials(review.name)}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h3 className="font-heading font-bold text-sm text-white truncate">
                      {review.name}
                    </h3>
                    <p className="text-[11px] text-gray-400 flex items-center gap-1.5 mt-0.5">
                      <Calendar className="w-3 h-3 text-cyan-400 shrink-0" />
                      <time dateTime={review.createdAt}>
                        {formatReviewDate(review.createdAt)}
                      </time>
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Write a Review Modal */}
      <WriteReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmitted={() => fetchReviews(sort)}
      />
    </section>
  );
}
