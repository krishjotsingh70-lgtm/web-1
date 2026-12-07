import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import Navbar from '../../components/Navbar';
import PageHeader from '../../components/PageHeader';
import WorkSlideshow from '../../components/WorkSlideshow';
import Footer from '../../components/Footer';
import JsonLd from '../../components/JsonLd';
import { PAGES_SEO, buildPageMetadata } from '../../data/pagesSeoData';
import { SEO_CONFIG } from '../../data/seoData';

export const metadata: Metadata = buildPageMetadata(PAGES_SEO.featuredWork);

export default function FeaturedWorkPage() {
  const pageUrl = `${SEO_CONFIG.baseUrl}${PAGES_SEO.featuredWork.path}`;

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#featuredwork`,
      url: pageUrl,
      name: PAGES_SEO.featuredWork.title,
      description: PAGES_SEO.featuredWork.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SEO_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Featured Work', item: pageUrl },
      ],
    },
  ];

  return (
    <div className="bg-[#050505] text-gray-100 min-h-screen overflow-x-hidden selection:bg-purple-600 selection:text-white">
      <JsonLd data={schema} />
      <CustomCursor />
      <Navbar />

      <main className="pt-28 pb-20 relative">
        <PageHeader
          badge="INTERACTIVE PROJECT SLIDESHOW"
          titlePrefix="My Work –"
          titleHighlight="Featured Slideshow"
          description="Cycle through selected YouTube thumbnails, royal wedding invitations, institutional campaign banners, and commercial poster artwork with instant category filters and fullscreen inspection."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Featured Work' },
          ]}
          accent="cyan"
        />

        <WorkSlideshow hideHeader />

        <section className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-purple-500/15 text-purple-300 shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-lg text-white flex items-center gap-2">
                  Want to browse every project in a filterable grid?
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Visit the complete portfolio gallery or switch to Watch In Action for video reels.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/watch-in-action"
                className="px-5 py-2.5 rounded-full bg-white/5 border border-white/15 text-xs font-semibold text-white hover:bg-white/10 inline-flex items-center gap-1.5"
              >
                <span>Watch In Action</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/portfolio"
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-xs font-bold text-white inline-flex items-center gap-1.5"
              >
                <span>Full Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
