import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import Navbar from '../../components/Navbar';
import PageHeader from '../../components/PageHeader';
import FAQ from '../../components/FAQ';
import Footer from '../../components/Footer';
import JsonLd from '../../components/JsonLd';
import { PAGES_SEO, buildPageMetadata } from '../../data/pagesSeoData';
import { FAQS, FAQItem } from '../../data/portfolioData';
import { SEO_CONFIG } from '../../data/seoData';

export const metadata: Metadata = buildPageMetadata(PAGES_SEO.faqs);

const ALL_FAQS: FAQItem[] = [
  ...FAQS,
  {
    id: 'faq-7',
    question: 'Do you edit wedding reels and cinematic wedding highlights for studios?',
    answer:
      'Yes. I work with both couples and photography studios as a white-label wedding video editor, delivering 60-second Instagram wedding reels, cinematic highlight teasers, and custom invitation cards.',
    category: 'Services',
  },
  {
    id: 'faq-8',
    question: 'What formats do you deliver for videos, reels, and graphic designs?',
    answer:
      'Videos and reels are exported in high-bitrate MP4 (1080p or 4K, 9:16 vertical or 16:9 widescreen). Graphic designs are delivered in high-resolution PNG/JPEG for digital platforms and print-ready CMYK PDFs where needed.',
    category: 'Process & Revisions',
  },
  {
    id: 'faq-9',
    question: 'How is project pricing calculated?',
    answer:
      'Pricing depends on video length, editing complexity, motion graphics requirements, and turnaround urgency. Share your brief via the Contact page or WhatsApp for a transparent quote before we start.',
    category: 'Pricing & Timing',
  },
  {
    id: 'faq-10',
    question: 'Do you work only in Ludhiana, Punjab or with remote clients too?',
    answer:
      'While I am based in Ludhiana, Punjab, India, I collaborate seamlessly with YouTubers, brands, and wedding studios across India and internationally through online file transfer and regular updates.',
    category: 'General',
  },
];

export default function FaqsPage() {
  const pageUrl = `${SEO_CONFIG.baseUrl}${PAGES_SEO.faqs.path}`;

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: ALL_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SEO_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'FAQs', item: pageUrl },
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
          badge="FREQUENTLY ASKED QUESTIONS"
          titlePrefix="Got Questions?"
          titleHighlight="We've Got Answers"
          description="Clear answers on video editing services, software workflow, turnaround times, revisions, file delivery, and working together remotely or in Punjab."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'FAQs' },
          ]}
        />

        <FAQ hideHeader items={ALL_FAQS} />

        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-center">
          <p className="text-xs text-gray-400 mb-4">
            Want to explore services or past work before reaching out?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/creative-services"
              className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-200 hover:bg-white/10 inline-flex items-center gap-1.5"
            >
              <span>Browse Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/portfolio"
              className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-200 hover:bg-white/10 inline-flex items-center gap-1.5"
            >
              <span>View Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
