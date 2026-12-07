import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Compass, HeartHandshake, Sparkles, Target } from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import Navbar from '../../components/Navbar';
import PageHeader from '../../components/PageHeader';
import About from '../../components/About';
import Timeline from '../../components/Timeline';
import Footer from '../../components/Footer';
import JsonLd from '../../components/JsonLd';
import { PAGES_SEO, buildPageMetadata } from '../../data/pagesSeoData';
import { SEO_CONFIG } from '../../data/seoData';

export const metadata: Metadata = buildPageMetadata(PAGES_SEO.about);

const PHILOSOPHY_PILLARS = [
  {
    icon: Target,
    title: 'Story Before Effects',
    body: 'Transitions and visual polish only work when they serve the story. Every project begins with pacing, viewer emotion, and a clear message.',
  },
  {
    icon: HeartHandshake,
    title: 'Clear & Reliable Communication',
    body: 'Clients receive honest timelines, structured revision rounds, and organized deliverables without guesswork or missed deadlines.',
  },
  {
    icon: Compass,
    title: 'Built for Real Audiences',
    body: 'From Punjabi wedding families to international YouTube creators, every edit and graphic is tailored to the people watching it.',
  },
];

export default function AboutPage() {
  const pageUrl = `${SEO_CONFIG.baseUrl}${PAGES_SEO.about.path}`;

  const aboutSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': `${pageUrl}#aboutpage`,
      url: pageUrl,
      name: PAGES_SEO.about.title,
      description: PAGES_SEO.about.description,
      mainEntity: {
        '@id': `${SEO_CONFIG.baseUrl}/#person`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SEO_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'About Krishjot Singh', item: pageUrl },
      ],
    },
  ];

  return (
    <div className="bg-[#050505] text-gray-100 min-h-screen overflow-x-hidden selection:bg-purple-600 selection:text-white">
      <JsonLd data={aboutSchema} />
      <CustomCursor />
      <Navbar />

      <main className="pt-28 pb-20 relative">
        <PageHeader
          badge="CREATIVE BACKGROUND & STORY"
          titlePrefix="About"
          titleHighlight="Krishjot Singh"
          description="Video editor and graphic designer based in Ludhiana, Punjab—partnering with creators, wedding studios, and businesses worldwide to craft visual stories that stay memorable."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'About Krishjot Singh' },
          ]}
        />

        <About hideHeader />

        {/* Working Philosophy & Goals */}
        <section className="py-16 bg-[#050505] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                WORKING PHILOSOPHY
              </span>
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-white mt-2">
                How I Approach Every <span className="text-gradient">Creative Project</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PHILOSOPHY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-purple-500/40 transition-colors"
                  >
                    <div className="p-3 rounded-xl bg-purple-500/15 text-purple-300 w-fit mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                      {pillar.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <Timeline />

        {/* Internal Links Footer Strip */}
        <section className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-900/25 via-indigo-900/25 to-cyan-900/25 border border-purple-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono text-cyan-300 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Next Steps
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-white mt-1">
                Explore My Tools, Services, or Completed Work
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/skills-and-tools"
                className="px-5 py-2.5 rounded-full bg-white/5 border border-white/15 text-xs font-semibold text-white hover:bg-white/10 inline-flex items-center gap-1.5"
              >
                <span>Skills &amp; Tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/creative-services"
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-xs font-bold text-white inline-flex items-center gap-1.5"
              >
                <span>View Services</span>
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
