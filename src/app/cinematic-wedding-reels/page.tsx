import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2,
  Film,
  Heart,
  MessageCircle,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import Navbar from '../../components/Navbar';
import PageHeader from '../../components/PageHeader';
import WeddingReelsGallery from '../../components/WeddingReelsGallery';
import Footer from '../../components/Footer';
import JsonLd from '../../components/JsonLd';
import { PAGES_SEO, buildPageMetadata } from '../../data/pagesSeoData';
import { PROJECTS } from '../../data/portfolioData';
import { WEDDING_REELS } from '../../data/weddingReelsData';
import { SEO_CONFIG } from '../../data/seoData';

export const metadata: Metadata = buildPageMetadata(PAGES_SEO.weddingReels);

export default function CinematicWeddingReelsPage() {
  const pageUrl = `${SEO_CONFIG.baseUrl}${PAGES_SEO.weddingReels.path}`;
  const weddingInvitations = PROJECTS.filter((p) => p.category === 'Wedding Invitations');

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#weddingreels`,
      name: PAGES_SEO.weddingReels.title,
      description: PAGES_SEO.weddingReels.description,
      url: pageUrl,
      hasPart: WEDDING_REELS.map((reel) => ({
        '@type': 'VideoObject',
        name: reel.title,
        description: reel.description,
        contentUrl: `${SEO_CONFIG.baseUrl}${reel.videoSrc}`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SEO_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Cinematic Wedding Reels', item: pageUrl },
      ],
    },
  ];

  return (
    <div className="bg-[#050505] text-gray-100 min-h-screen overflow-x-hidden selection:bg-purple-600 selection:text-white">
      <JsonLd data={schema} />
      <CustomCursor />
      <Navbar />

      <main className="pt-28 pb-24 relative">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-600/15 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-[150px] pointer-events-none" />

        <PageHeader
          badge="WEDDING CINEMATOGRAPHY & POST-PRODUCTION"
          titlePrefix="Cinematic"
          titleHighlight="Wedding Reels"
          description="Curated wedding highlight videos, beat-synced Haldi & Sangeet reels, widescreen wedding teasers, and custom invitation designs edited for couples and wedding studios."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Cinematic Wedding Reels' },
          ]}
          accent="pink"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Quick Highlights Strip */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12 text-xs text-gray-300">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
              Wedding Video Editing &amp; Filmic LUTs
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              Vertical 9:16 &amp; Widescreen 16:9 Highlights
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
              <CheckCircle2 className="w-3.5 h-3.5 text-pink-400" />
              White-Label Studio Partner
            </span>
          </div>

          {/* All 8 Interactive Wedding Reels */}
          <WeddingReelsGallery />

          {/* Wedding Invitation Artwork Companion Section */}
          <section className="mt-20 pt-16 border-t border-white/10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-mono text-pink-300 uppercase tracking-widest flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400" /> BESPOKE INVITATIONS
                </span>
                <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-white mt-2">
                  Custom Royal <span className="text-gradient">Wedding Invitations</span>
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 mt-2 max-w-2xl font-light">
                  Alongside cinematic wedding films and highlight reels, I design custom illustrated save-the-date cards tailored to traditional and modern Indian ceremonies.
                </p>
              </div>
              <Link
                href="/services/wedding-video-editing"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-cyan-400 hover:text-white transition-colors shrink-0"
              >
                <span>Wedding Editing Packages</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {weddingInvitations.map((card) => (
                <article
                  key={card.id}
                  className="rounded-3xl overflow-hidden bg-white/[0.02] border border-white/10 hover:border-purple-500/40 transition-all"
                >
                  <div className="relative aspect-[4/5] bg-gray-900">
                    <Image
                      src={card.image}
                      alt={`${card.title} - Custom Wedding Save-The-Date Card Design by Krishjot Singh`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] font-mono text-purple-300">{card.stats}</span>
                    <h3 className="font-heading font-bold text-sm text-white mt-1">{card.title}</h3>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2 font-light">
                      {card.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Bottom Booking CTA */}
          <section className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-purple-900/30 via-indigo-900/30 to-cyan-900/30 border border-purple-500/40 backdrop-blur-xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center lg:text-left max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>For Couples &amp; Wedding Cinematography Studios</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-white">
                Turn Raw Wedding Footage Into a Cinematic Reel
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                Available for single wedding highlight films, fast-turnaround Instagram reels, and white-label wedding editing across Punjab, India, and worldwide.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
              <a
                href={`${SEO_CONFIG.contact.whatsapp}?text=Hi%20Krishjot,%20I%20visited%20your%20Cinematic%20Wedding%20Reels%20page%20and%20want%20to%20book%20a%20wedding%20edit.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:scale-105 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book via WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold text-gray-200 bg-white/5 border border-white/15 rounded-full hover:bg-white/10 transition-colors"
              >
                <Film className="w-4 h-4 text-purple-400" />
                <span>Send Inquiry</span>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
