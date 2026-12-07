import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, Compass, CheckCircle2 } from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import Navbar from '../../components/Navbar';
import PageHeader from '../../components/PageHeader';
import Contact from '../../components/Contact';
import Footer from '../../components/Footer';
import JsonLd from '../../components/JsonLd';
import { PAGES_SEO, buildPageMetadata } from '../../data/pagesSeoData';
import { SEO_CONFIG } from '../../data/seoData';

export const metadata: Metadata = buildPageMetadata(PAGES_SEO.contact);

export default function ContactPage() {
  const pageUrl = `${SEO_CONFIG.baseUrl}${PAGES_SEO.contact.path}`;

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      '@id': `${pageUrl}#contactpage`,
      url: pageUrl,
      name: PAGES_SEO.contact.title,
      description: PAGES_SEO.contact.description,
      mainEntity: {
        '@id': `${SEO_CONFIG.baseUrl}/#business`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SEO_CONFIG.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Get In Touch', item: pageUrl },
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
          badge="START A PROJECT"
          titlePrefix="Get In"
          titleHighlight="Touch"
          description="Have a video edit, cinematic wedding reel, YouTube thumbnail, or branding commission in mind? Send your project details below or connect directly on WhatsApp, phone, or email."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Get In Touch' },
          ]}
        />

        <Contact hideHeader />

        {/* Availability & Workflow Info */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 space-y-2">
              <Clock className="w-5 h-5 text-cyan-400" />
              <h2 className="font-heading font-bold text-base text-white">Working Hours</h2>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Monday – Saturday, 09:00 AM to 08:00 PM IST. Messages received outside hours are answered promptly the next business day.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 space-y-2">
              <Compass className="w-5 h-5 text-purple-400" />
              <h2 className="font-heading font-bold text-base text-white">Service Area</h2>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Based in Ludhiana, Punjab, India — collaborating with clients across India and worldwide via Google Drive, Dropbox, and WeTransfer.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h2 className="font-heading font-bold text-base text-white">Before You Message</h2>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Need quick answers on turnaround times or revisions?{' '}
                <Link href="/faqs" className="text-cyan-400 hover:underline font-medium">
                  Visit the FAQs page
                </Link>{' '}
                or check{' '}
                <Link href="/creative-services" className="text-purple-300 hover:underline font-medium">
                  Creative Services
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
