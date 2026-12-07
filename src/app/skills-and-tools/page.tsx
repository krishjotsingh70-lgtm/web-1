import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Film, Layers, Palette, Sparkles } from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import Navbar from '../../components/Navbar';
import PageHeader from '../../components/PageHeader';
import Skills from '../../components/Skills';
import Marquee from '../../components/Marquee';
import Footer from '../../components/Footer';
import JsonLd from '../../components/JsonLd';
import { PAGES_SEO, buildPageMetadata } from '../../data/pagesSeoData';
import { SEO_CONFIG } from '../../data/seoData';

export const metadata: Metadata = buildPageMetadata(PAGES_SEO.skills);

const CLIENT_BENEFITS = [
  {
    icon: Film,
    title: 'Video Editing & Pacing',
    software: 'Adobe Premiere Pro',
    benefit:
      'Multi-camera synchronization, rhythmic cutting, audio cleanup, and cohesive color grading keep viewers watching from the first second to the final call to action.',
  },
  {
    icon: Sparkles,
    title: 'Motion Graphics & Visual Hooks',
    software: 'Adobe After Effects',
    benefit:
      'Animated captions, kinetic typography, lower thirds, and logo reveals clarify complex ideas and give reels and promos a refined studio finish.',
  },
  {
    icon: Palette,
    title: 'Thumbnails & Photo Compositing',
    software: 'Photoshop & Canva',
    benefit:
      'High-contrast subject cutouts, balanced lighting, and readable typography help YouTube videos and social campaigns earn stronger click-through rates.',
  },
  {
    icon: Layers,
    title: 'Scalable Vector & Print Design',
    software: 'Illustrator & Corel Draw',
    benefit:
      'Sharp vector logos, wedding invitation artwork, and print-ready layouts ensure your brand stays crisp across phone screens, banners, and physical print.',
  },
];

export default function SkillsAndToolsPage() {
  const pageUrl = `${SEO_CONFIG.baseUrl}${PAGES_SEO.skills.path}`;

  const skillsSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: PAGES_SEO.skills.title,
      description: PAGES_SEO.skills.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SEO_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Skills & Tools', item: pageUrl },
      ],
    },
  ];

  return (
    <div className="bg-[#050505] text-gray-100 min-h-screen overflow-x-hidden selection:bg-purple-600 selection:text-white">
      <JsonLd data={skillsSchema} />
      <CustomCursor />
      <Navbar />

      <main className="pt-28 pb-20 relative">
        <PageHeader
          badge="CREATIVE WORKFLOW STACK"
          titlePrefix="Tools &"
          titleHighlight="Skill Arsenal"
          description="Every project combines industry-standard video editing, motion graphics, and graphic design software—applied with practical storytelling and clean file delivery."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Skills & Tools' },
          ]}
          accent="cyan"
        />

        <Skills hideHeader />

        <div className="my-12">
          <Marquee />
        </div>

        {/* How These Skills Help Clients */}
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">
              CLIENT OUTCOMES
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-white mt-2">
              How My Software Stack Helps <span className="text-gradient">Your Brand</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLIENT_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-cyan-500/40 transition-colors space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-cyan-500/15 text-cyan-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-purple-300">
                      {item.software}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                    {item.benefit}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-cyan-400 shrink-0" />
              <div>
                <h2 className="font-heading font-bold text-lg text-white">
                  See these tools applied across real projects
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Browse video edits, wedding reels, posters, and thumbnails in the portfolio.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/portfolio"
                className="px-5 py-2.5 rounded-full bg-white/5 border border-white/15 text-xs font-semibold text-white hover:bg-white/10 inline-flex items-center gap-1.5"
              >
                <span>Browse Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-xs font-bold text-white inline-flex items-center gap-1.5"
              >
                <span>Start a Project</span>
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
