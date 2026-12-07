import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, Film, Play, Sparkles } from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import Navbar from '../../components/Navbar';
import PageHeader from '../../components/PageHeader';
import FeaturedReel from '../../components/FeaturedReel';
import Footer from '../../components/Footer';
import JsonLd from '../../components/JsonLd';
import { PAGES_SEO, buildPageMetadata } from '../../data/pagesSeoData';
import { WEDDING_REELS } from '../../data/weddingReelsData';
import { SEO_CONFIG } from '../../data/seoData';

export const metadata: Metadata = buildPageMetadata(PAGES_SEO.watchInAction);

export default function WatchInActionPage() {
  const pageUrl = `${SEO_CONFIG.baseUrl}${PAGES_SEO.watchInAction.path}`;
  const highlightVideos = WEDDING_REELS.slice(0, 3);

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#videopage`,
      url: pageUrl,
      name: PAGES_SEO.watchInAction.title,
      description: PAGES_SEO.watchInAction.description,
      hasPart: highlightVideos.map((v) => ({
        '@type': 'VideoObject',
        name: v.title,
        description: v.description,
        contentUrl: `${SEO_CONFIG.baseUrl}${v.videoSrc}`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SEO_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Watch In Action', item: pageUrl },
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
          badge="VIDEO EDITING & REELS SHOWCASE"
          titlePrefix="Watch"
          titleHighlight="In Action"
          description="Experience short-form editing, rhythmic pacing, animated overlays, sound design, and color grading across Instagram Reels and curated video highlights."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Watch In Action' },
          ]}
          accent="pink"
        />

        <FeaturedReel hideHeader />

        {/* Curated Video Highlights Grid */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5" /> SELECTED VIDEO SAMPLES
              </span>
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-white mt-2">
                Short-Form &amp; Teaser <span className="text-gradient">Video Edits</span>
              </h2>
            </div>
            <Link
              href="/cinematic-wedding-reels"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-purple-400 hover:text-cyan-300 transition-colors"
            >
              <span>View All Wedding Reels</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {highlightVideos.map((video) => (
              <article
                key={video.id}
                className="rounded-3xl overflow-hidden bg-white/[0.02] border border-white/10 hover:border-purple-500/40 transition-all flex flex-col"
              >
                <div className="relative aspect-[9/16] bg-black">
                  <video
                    src={`${video.videoSrc}#t=0.1`}
                    controls
                    playsInline
                    preload="metadata"
                    className={`w-full h-full ${
                      video.aspect === '16:9' ? 'object-contain bg-[#06060a]' : 'object-cover'
                    }`}
                  />
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 mb-2">
                      <span className="text-cyan-300 flex items-center gap-1">
                        <Film className="w-3 h-3" /> {video.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-purple-400" /> {video.duration}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white">{video.title}</h3>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed font-light">
                      {video.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex flex-wrap gap-1.5">
                    {video.tools.map((tool) => (
                      <span
                        key={tool}
                        className="text-[10px] font-mono text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-pink-900/20 via-purple-900/25 to-cyan-900/20 border border-purple-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono text-pink-300 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Ready For Your Channel Or Brand
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-white mt-1">
                Need High-Retention Reels or YouTube Video Editing?
              </h2>
            </div>
            <Link
              href="/contact"
              className="shrink-0 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-xs font-bold text-white inline-flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <span>Book a Video Edit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
