import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import Navbar from '../../components/Navbar';
import PageHeader from '../../components/PageHeader';
import CustomerReviews from '../../components/CustomerReviews';
import Footer from '../../components/Footer';
import JsonLd from '../../components/JsonLd';
import { PAGES_SEO, buildPageMetadata } from '../../data/pagesSeoData';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { SEO_CONFIG } from '../../data/seoData';
import { getApprovedReviewsSafe } from '../../lib/reviewsDb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata(PAGES_SEO.testimonials);

export default async function ClientTestimonialsPage() {
  const pageUrl = `${SEO_CONFIG.baseUrl}${PAGES_SEO.testimonials.path}`;
  const { reviews, stats } = await getApprovedReviewsSafe('newest');

  const schema: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#testimonials`,
      url: pageUrl,
      name: PAGES_SEO.testimonials.title,
      description: PAGES_SEO.testimonials.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SEO_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Client Testimonials', item: pageUrl },
      ],
    },
  ];

  // Emit AggregateRating & Review schema only when verified approved reviews exist
  if (stats.totalCount > 0) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${SEO_CONFIG.baseUrl}/#business`,
      name: 'Krishjot Singh - Video Editing & Graphic Design Services',
      url: SEO_CONFIG.baseUrl,
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: stats.averageRating,
        reviewCount: stats.totalCount,
        bestRating: 5,
        worstRating: 1,
      },
      review: reviews.slice(0, 10).map((rev) => ({
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: rev.name,
        },
        datePublished: rev.createdAt.slice(0, 10),
        reviewBody: rev.message,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: rev.rating,
          bestRating: 5,
          worstRating: 1,
        },
      })),
    });
  }

  return (
    <div className="bg-[#050505] text-gray-100 min-h-screen overflow-x-hidden selection:bg-purple-600 selection:text-white">
      <JsonLd data={schema} />
      <CustomCursor />
      <Navbar />

      <main className="pt-28 pb-24 relative">
        <PageHeader
          badge="CLIENT EXPERIENCES & REVIEWS"
          titlePrefix="What Clients"
          titleHighlight="Say"
          description="Read verified feedback from clients who worked with Krishjot Singh—or submit your own review after completing a project."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Client Testimonials' },
          ]}
          accent="cyan"
        />

        {/* Project Stats Row */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 rounded-3xl bg-white/[0.02] border border-white/10">
            {PERSONAL_INFO.stats.map((stat) => (
              <div key={stat.label} className="text-center p-2">
                <p className="font-heading font-black text-3xl text-gradient">{stat.value}</p>
                <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Live Database-Backed Customer Reviews & Write a Review Modal */}
        <CustomerReviews initialReviews={reviews} initialStats={stats} hideHeader />

        {/* CTA */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-900/30 via-indigo-900/25 to-cyan-900/30 border border-purple-500/35 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono text-cyan-300 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Start Your Collaboration
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-white mt-1">
                Ready to Work Together on Your Next Edit or Design?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/portfolio"
                className="px-5 py-2.5 rounded-full bg-white/5 border border-white/15 text-xs font-semibold text-white hover:bg-white/10"
              >
                See Portfolio
              </Link>
              <Link
                href="/contact"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-xs font-bold text-white inline-flex items-center gap-1.5"
              >
                <span>Get In Touch</span>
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
