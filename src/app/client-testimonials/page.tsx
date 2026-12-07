import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Quote, Star, Sparkles } from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import Navbar from '../../components/Navbar';
import PageHeader from '../../components/PageHeader';
import Testimonials from '../../components/Testimonials';
import Footer from '../../components/Footer';
import JsonLd from '../../components/JsonLd';
import { PAGES_SEO, buildPageMetadata } from '../../data/pagesSeoData';
import { PERSONAL_INFO, TESTIMONIALS } from '../../data/portfolioData';
import { SEO_CONFIG } from '../../data/seoData';

export const metadata: Metadata = buildPageMetadata(PAGES_SEO.testimonials);

export default function ClientTestimonialsPage() {
  const pageUrl = `${SEO_CONFIG.baseUrl}${PAGES_SEO.testimonials.path}`;

  const schema = [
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

  return (
    <div className="bg-[#050505] text-gray-100 min-h-screen overflow-x-hidden selection:bg-purple-600 selection:text-white">
      <JsonLd data={schema} />
      <CustomCursor />
      <Navbar />

      <main className="pt-28 pb-24 relative">
        <PageHeader
          badge="CLIENT EXPERIENCES & FEEDBACK"
          titlePrefix="What Clients"
          titleHighlight="Say"
          description="Read feedback from creators, marketing teams, and educators who collaborated on video editing, thumbnail optimization, and brand design projects."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Client Testimonials' },
          ]}
          accent="cyan"
        />

        {/* Project Stats Row */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 rounded-3xl bg-white/[0.02] border border-white/10">
            {PERSONAL_INFO.stats.map((stat) => (
              <div key={stat.label} className="text-center p-2">
                <p className="font-heading font-black text-3xl text-gradient">{stat.value}</p>
                <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Carousel */}
        <Testimonials hideHeader />

        {/* All Client Feedback Cards */}
        <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
              All Client <span className="text-gradient">Experiences</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between gap-6 relative"
              >
                <Quote className="w-8 h-8 text-purple-500/20 absolute top-5 right-5" />
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(item.rating)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-300 font-light leading-relaxed italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border border-purple-400/50 shrink-0">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-white">{item.name}</h3>
                    <p className="text-[11px] text-gray-400">
                      {item.role} &bull; <span className="text-cyan-400">{item.company}</span>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-purple-900/30 via-indigo-900/25 to-cyan-900/30 border border-purple-500/35 flex flex-col sm:flex-row items-center justify-between gap-6">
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
