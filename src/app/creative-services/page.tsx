import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, MessageCircle, Send, Sparkles } from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import Navbar from '../../components/Navbar';
import PageHeader from '../../components/PageHeader';
import Footer from '../../components/Footer';
import JsonLd from '../../components/JsonLd';
import { PAGES_SEO, buildPageMetadata } from '../../data/pagesSeoData';
import { SERVICES } from '../../data/portfolioData';
import { SEO_CONFIG } from '../../data/seoData';

export const metadata: Metadata = buildPageMetadata(PAGES_SEO.services);

const SERVICE_EXTRAS: Record<
  string,
  { benefits: string; useCases: string[]; detailHref?: string }
> = {
  'video-editing': {
    benefits:
      'Keeps viewers engaged with crisp pacing, clean audio levels, and balanced color grading across every camera angle.',
    useCases: ['YouTube vlogs & podcasts', 'Brand documentaries', 'Educational courses'],
    detailHref: '/services/video-editing',
  },
  'graphic-design': {
    benefits:
      'Delivers print-ready and digital-ready layouts engineered for readability, strong hierarchy, and instant visual polish.',
    useCases: ['Admission & college banners', 'Event & concert posters', 'Commercial product flyers'],
    detailHref: '/services/graphic-design',
  },
  'social-media': {
    benefits:
      'Helps brands stand out in crowded feeds with consistent grid aesthetics, swipeable carousels, and clear messaging.',
    useCases: ['Instagram carousel series', 'Product launch stories', 'Paid ad creatives'],
  },
  'reels-editing': {
    benefits:
      'Maximizes watch time and replay value using opening hooks, kinetic captions, speed ramps, and layered sound effects.',
    useCases: ['Instagram Reels', 'YouTube Shorts', 'Creator highlight clips'],
    detailHref: '/services/instagram-reels-editing',
  },
  'thumbnail-design': {
    benefits:
      'Boosts organic click-through rates through expressive subject cutouts, bold focal contrast, and legible mobile-first titles.',
    useCases: ['Punjabi & lifestyle vlogs', 'Podcast episodes', 'Gaming & commentary channels'],
    detailHref: '/services/youtube-thumbnail-design',
  },
  'brand-identity': {
    benefits:
      'Establishes a unified, trustworthy brand presence with cohesive color palettes, typography pairings, and logo kits.',
    useCases: ['New startups & studios', 'Creator channel rebrands', 'Local business identity'],
  },
  'ad-videos': {
    benefits:
      'Turns product features into concise, persuasive commercial promos built for social ads and landing pages.',
    useCases: ['Product promo reels', 'Event invitations & teasers', 'Local business campaigns'],
  },
  'motion-graphics': {
    benefits:
      'Adds clarity and energy to videos using custom animated logos, lower thirds, and dynamic kinetic text.',
    useCases: ['Logo stingers & intros', 'Infographic overlays', 'Broadcast lower thirds'],
    detailHref: '/services/motion-graphics',
  },
};

export default function CreativeServicesPage() {
  const pageUrl = `${SEO_CONFIG.baseUrl}${PAGES_SEO.services.path}`;

  const servicesSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#servicespage`,
      url: pageUrl,
      name: PAGES_SEO.services.title,
      description: PAGES_SEO.services.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SEO_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Creative Services', item: pageUrl },
      ],
    },
  ];

  return (
    <div className="bg-[#050505] text-gray-100 min-h-screen overflow-x-hidden selection:bg-purple-600 selection:text-white">
      <JsonLd data={servicesSchema} />
      <CustomCursor />
      <Navbar />

      <main className="pt-28 pb-24 relative">
        <PageHeader
          badge="TAILORED CREATIVE SOLUTIONS"
          titlePrefix="Creative Services &"
          titleHighlight="Offerings"
          description="Explore every video editing and graphic design service available—including deliverables, practical benefits, and direct booking options for creators, wedding studios, and businesses."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services & Offerings' },
          ]}
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {SERVICES.map((service) => {
              const extra = SERVICE_EXTRAS[service.id];
              return (
                <article
                  key={service.id}
                  className="p-7 sm:p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="text-3xl w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                          {service.icon}
                        </div>
                        <div>
                          <h2 className="font-heading font-bold text-2xl text-white">
                            {service.title}
                          </h2>
                          <p className="text-xs font-mono text-cyan-400 mt-0.5">
                            Custom Project &amp; Retainer Available
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-gray-300 leading-relaxed font-light">
                      {service.description}
                    </p>

                    {extra && (
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-2">
                        <h3 className="text-xs font-mono uppercase tracking-wider text-purple-300">
                          Client Benefit
                        </h3>
                        <p className="text-xs text-gray-400 leading-relaxed font-light">
                          {extra.benefits}
                        </p>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <h3 className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                          Included Features
                        </h3>
                        <ul className="space-y-1.5">
                          {service.features.map((feat) => (
                            <li key={feat} className="flex items-center gap-2 text-xs text-gray-300">
                              <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {extra && (
                        <div>
                          <h3 className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                            Ideal Use Cases
                          </h3>
                          <ul className="space-y-1.5">
                            {extra.useCases.map((useCase) => (
                              <li
                                key={useCase}
                                className="flex items-center gap-2 text-xs text-gray-300"
                              >
                                <Sparkles className="w-3 h-3 text-purple-400 shrink-0" />
                                <span>{useCase}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    {extra?.detailHref ? (
                      <Link
                        href={extra.detailHref}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-white transition-colors"
                      >
                        <span>Full Service Guide</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-white transition-colors"
                      >
                        <span>See Portfolio Samples</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}

                    <div className="flex items-center gap-2">
                      <Link
                        href="/contact"
                        className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                      >
                        <Send className="w-3 h-3" />
                        <span>Enquire Now</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Dedicated Wedding Film & Reels Highlight */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-purple-900/30 via-indigo-900/25 to-cyan-900/30 border border-purple-500/40 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono text-pink-300 uppercase tracking-widest">
                SPECIALIZED WEDDING POST-PRODUCTION
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                Wedding Video Editing, Reels &amp; Custom Invitations
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                Need cinematic wedding teasers, vertical Haldi &amp; Sangeet reels, or royal save-the-date invitation designs? Explore our dedicated wedding showcase or chat directly on WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/cinematic-wedding-reels"
                className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-white hover:bg-white/20 transition-colors"
              >
                Watch Wedding Reels &rarr;
              </Link>
              <a
                href={`${SEO_CONFIG.contact.whatsapp}?text=Hi%20Krishjot,%20I%20would%20like%20to%20enquire%20about%20your%20creative%20services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-xs font-bold text-white inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
