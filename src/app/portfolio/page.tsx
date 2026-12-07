import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Film, Play, Sparkles } from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import Navbar from '../../components/Navbar';
import PageHeader from '../../components/PageHeader';
import Portfolio from '../../components/Portfolio';
import Footer from '../../components/Footer';
import JsonLd from '../../components/JsonLd';
import { PAGES_SEO, buildPageMetadata } from '../../data/pagesSeoData';
import { WEDDING_REELS } from '../../data/weddingReelsData';
import { SEO_CONFIG } from '../../data/seoData';

export const metadata: Metadata = buildPageMetadata(PAGES_SEO.portfolio);

export default function PortfolioPage() {
  const pageUrl = `${SEO_CONFIG.baseUrl}${PAGES_SEO.portfolio.path}`;
  const videoShowcase = WEDDING_REELS.slice(0, 3);

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#portfolio`,
      url: pageUrl,
      name: PAGES_SEO.portfolio.title,
      description: PAGES_SEO.portfolio.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SEO_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: pageUrl },
      ],
    },
  ];

  return (
    <div className="bg-[#050505] text-gray-100 min-h-screen overflow-x-hidden selection:bg-purple-600 selection:text-white">
      <JsonLd data={schema} />
      <CustomCursor />
      <Navbar />

      <main className="pt-28 pb-24 relative">
        <PageHeader
          badge="CATEGORIZED CREATIVE GALLERY"
          titlePrefix="Featured"
          titleHighlight="Portfolio Work"
          description="Browse completed client projects organized by category—including YouTube thumbnails, royal wedding invitations, commercial posters, institutional banners, and reel edits."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Portfolio' },
          ]}
        />

        <Portfolio hideHeader />

        {/* Video Projects Companion Section */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono text-purple-400 uppercase tracking-widest flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5" /> VIDEO GALLERY PREVIEW
              </span>
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-white mt-2">
                Video Edits &amp; <span className="text-gradient">Reels Highlights</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/watch-in-action"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-300 hover:text-white transition-colors"
              >
                <Play className="w-4 h-4 text-pink-400" />
                <span>Watch In Action</span>
              </Link>
              <Link
                href="/cinematic-wedding-reels"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-cyan-400 hover:text-white transition-colors"
              >
                <span>All {WEDDING_REELS.length} Wedding Reels</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videoShowcase.map((vid) => (
              <div
                key={vid.id}
                className="rounded-3xl overflow-hidden bg-white/[0.02] border border-white/10 hover:border-purple-500/40 transition-all"
              >
                <div className="relative aspect-[9/16] bg-black">
                  <video
                    src={`${vid.videoSrc}#t=0.1`}
                    controls
                    playsInline
                    preload="metadata"
                    className={`w-full h-full ${
                      vid.aspect === '16:9' ? 'object-contain bg-[#06060a]' : 'object-cover'
                    }`}
                  />
                </div>
                <div className="p-5">
                  <span className="text-[10px] font-mono text-cyan-300 uppercase">
                    {vid.category} &bull; {vid.duration}
                  </span>
                  <h3 className="font-heading font-bold text-base text-white mt-1">{vid.title}</h3>
                  <p className="text-xs text-gray-400 mt-1.5 line-clamp-2 font-light">
                    {vid.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-7 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
              <p className="text-xs sm:text-sm text-gray-300">
                Interested in custom thumbnails, posters, or video editing for your channel or brand?
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 px-6 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-xs font-bold text-white"
            >
              Start a Project &rarr;
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
