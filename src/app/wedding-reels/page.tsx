import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ChevronRight,
  Film,
  Sparkles,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  Heart,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CustomCursor from '../../components/CustomCursor';
import JsonLd from '../../components/JsonLd';
import WeddingReelsGallery from '../../components/WeddingReelsGallery';
import { SEO_CONFIG } from '../../data/seoData';
import { WEDDING_REELS } from '../../data/weddingReelsData';

export const metadata: Metadata = {
  title: 'Wedding Reels | Cinematic Wedding Video Edits by Krishjot Singh',
  description:
    'Watch curated cinematic wedding reels, Indian & Punjabi wedding teasers, Haldi & Sangeet highlights, and short-form wedding films edited by Krishjot Singh.',
  keywords: [
    'Wedding Reels',
    'Wedding Video Editor Punjab',
    'Wedding Video Editor in Ludhiana',
    'Punjabi Wedding Reels Editor',
    'Cinematic Wedding Teasers',
    'Indian Wedding Video Editing',
  ],
  alternates: {
    canonical: `${SEO_CONFIG.baseUrl}/wedding-reels`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SEO_CONFIG.baseUrl}/wedding-reels`,
    title: 'Wedding Reels | Cinematic Wedding Video Edits by Krishjot Singh',
    description:
      'Explore handcrafted cinematic wedding reels, beat-synced Haldi & Sangeet cuts, and emotional wedding teasers.',
    images: [
      {
        url: '/images/krishjot_about.jpg',
        width: 1200,
        height: 630,
        alt: 'Wedding Reels by Krishjot Singh',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wedding Reels | Krishjot Singh',
    description:
      'Explore curated cinematic wedding reels and teaser films edited by Krishjot Singh.',
    images: ['/images/krishjot_about.jpg'],
  },
};

export default function WeddingReelsPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SEO_CONFIG.baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Wedding Reels',
        item: `${SEO_CONFIG.baseUrl}/wedding-reels`,
      },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Wedding Reels Showcase',
    description:
      'Curated collection of cinematic wedding reels and teaser edits crafted by Krishjot Singh.',
    url: `${SEO_CONFIG.baseUrl}/wedding-reels`,
    hasPart: WEDDING_REELS.map((reel) => ({
      '@type': 'VideoObject',
      name: reel.title,
      description: reel.description,
      contentUrl: `${SEO_CONFIG.baseUrl}${reel.videoSrc}`,
    })),
  };

  return (
    <div className="bg-[#050505] text-gray-100 min-h-screen selection:bg-purple-600 selection:text-white">
      <JsonLd data={[breadcrumbSchema, collectionSchema]} />
      <CustomCursor />
      <Navbar />

      <main className="pt-28 pb-24 relative overflow-hidden">
        {/* Ambient Radial Glows */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-600/15 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <li>
                <Link href="/" className="hover:text-purple-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
              </li>
              <li className="text-cyan-400 font-semibold" aria-current="page">
                Wedding Reels
              </li>
            </ol>
          </nav>

          {/* Page Header */}
          <header className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10 border border-purple-500/30 mb-4 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
              <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
              <span className="text-xs font-mono text-purple-300 uppercase tracking-widest font-semibold">
                CINEMATIC WEDDING SHOWCASE
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              Wedding <span className="text-gradient">Reels</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed font-light">
              Crafted with emotional storytelling, filmic color grading, beat-synced transitions, and immersive sound design for couples &amp; wedding studios.
            </p>

            {/* Quick Highlights */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs text-gray-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                Filmic Color Grading
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                Beat-Synced Cuts &amp; Speed Ramps
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-pink-400" />
                Instagram &amp; 4K Delivery
              </span>
            </div>
          </header>

          {/* Interactive Wedding Reels Video Grid */}
          <WeddingReelsGallery />

          {/* Bottom CTA Card */}
          <section className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-purple-900/30 via-indigo-900/30 to-cyan-900/30 border border-purple-500/40 backdrop-blur-xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center lg:text-left max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>For Couples &amp; Wedding Studios</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-white">
                Want Your Wedding Footage Edited Into a Viral Reel?
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                Whether you need a fast-turnaround Instagram wedding reel, a cinematic teaser, or white-label studio editing, let&apos;s bring your love story to life.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
              <a
                href={`${SEO_CONFIG.contact.whatsapp}?text=Hi%20Krishjot,%20I%20watched%20your%20Wedding%20Reels%20page%20and%20would%20like%20to%20book%20a%20wedding%20edit.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:scale-105 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <Link
                href="/services/wedding-video-editing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold text-gray-200 bg-white/5 border border-white/15 rounded-full hover:bg-white/10 hover:border-purple-500/40 transition-all duration-300"
              >
                <Film className="w-4 h-4 text-purple-400" />
                <span>Wedding Packages</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
