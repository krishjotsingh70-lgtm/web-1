import type { Metadata } from 'next';
import CustomCursor from '../components/CustomCursor';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import HomeShowcase from '../components/HomeShowcase';
import Footer from '../components/Footer';
import JsonLd from '../components/JsonLd';
import { PAGES_SEO, buildPageMetadata } from '../data/pagesSeoData';
import { SEO_CONFIG } from '../data/seoData';
import { getApprovedReviewsSafe } from '../lib/reviewsDb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata(PAGES_SEO.home);

export default async function HomePage() {
  const { reviews, stats } = await getApprovedReviewsSafe('newest');

  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SEO_CONFIG.baseUrl}/#webpage`,
    url: SEO_CONFIG.baseUrl,
    name: PAGES_SEO.home.title,
    description: PAGES_SEO.home.description,
    isPartOf: {
      '@id': `${SEO_CONFIG.baseUrl}/#website`,
    },
    about: {
      '@id': `${SEO_CONFIG.baseUrl}/#person`,
    },
  };

  return (
    <main className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-purple-600 selection:text-white">
      <JsonLd data={homeSchema} />
      <CustomCursor />
      <Navbar />
      <Hero />
      <Marquee />
      <HomeShowcase initialReviews={reviews} initialStats={stats} />
      <Footer />
    </main>
  );
}
