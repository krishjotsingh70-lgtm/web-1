'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Film,
  Heart,
  Quote,
  Star,
  HelpCircle,
  Send,
  Layers,
  Play,
  Wrench,
  User,
} from 'lucide-react';
import { PERSONAL_INFO, SERVICES, PROJECTS, TESTIMONIALS } from '../data/portfolioData';
import { WEDDING_REELS } from '../data/weddingReelsData';

const QUICK_DIRECTORY = [
  { label: 'About Krishjot', href: '/about-krishjot-singh', icon: User, desc: 'Journey & philosophy' },
  { label: 'Skills & Tools', href: '/skills-and-tools', icon: Wrench, desc: 'Premiere, AE, Photoshop' },
  { label: 'Creative Services', href: '/creative-services', icon: Sparkles, desc: '8 specialized offerings' },
  { label: 'Featured Work', href: '/featured-work', icon: Layers, desc: 'Interactive slideshow' },
  { label: 'Watch In Action', href: '/watch-in-action', icon: Play, desc: 'Short-form reel edits' },
  { label: 'Wedding Reels', href: '/cinematic-wedding-reels', icon: Heart, desc: '8 cinematic highlights' },
  { label: 'Full Portfolio', href: '/portfolio', icon: Film, desc: 'Categorized gallery' },
  { label: 'Testimonials', href: '/client-testimonials', icon: Star, desc: 'Client experiences' },
  { label: 'FAQs', href: '/faqs', icon: HelpCircle, desc: 'Process & turnaround' },
  { label: 'Get In Touch', href: '/contact', icon: Send, desc: 'Start your project' },
];

export default function HomeShowcase() {
  const featuredServices = [SERVICES[0], SERVICES[3], SERVICES[4], SERVICES[7]];
  const selectedProjects = [PROJECTS[0], PROJECTS[2], PROJECTS[3]];
  const previewReels = WEDDING_REELS.slice(0, 3);
  const featuredTestimonial = TESTIMONIALS[0];

  return (
    <>
      {/* 1. Short Introduction & Multi-Page Directory Hub */}
      <section id="home-intro" className="relative py-20 bg-[#050505] border-b border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-3xl overflow-hidden border border-white/10 bg-gray-900 shadow-2xl">
                <Image
                  src="/images/krishjot_about.jpg"
                  alt="Krishjot Singh - Video Editor and Graphic Designer in Ludhiana, Punjab"
                  fill
                  sizes="(max-width: 768px) 90vw, 380px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/10">
                  <p className="font-heading font-bold text-white text-sm">{PERSONAL_INFO.name}</p>
                  <p className="text-[11px] font-mono text-cyan-400">
                    Ludhiana, {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-xs font-mono text-purple-400 uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
                CREATIVE OVERVIEW
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Visual Storytelling Built for <span className="text-gradient">Retention &amp; Impact</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-light">
                I help YouTube creators, wedding studios, and growing brands turn raw footage and ideas
                into high-retention edits, cinematic wedding reels, click-worthy thumbnails, and clean
                brand visuals. Every section of this portfolio lives on its own dedicated page so you
                can jump straight to what you need.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/about-krishjot-singh"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/15 text-xs font-semibold text-white hover:border-purple-400/60 hover:bg-white/10 transition-all"
                >
                  <span>Read My Story</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                </Link>
                <Link
                  href="/skills-and-tools"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/15 text-xs font-semibold text-white hover:border-cyan-400/60 hover:bg-white/10 transition-all"
                >
                  <span>Explore Skills &amp; Tools</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                </Link>
              </div>
            </div>
          </div>

          {/* Explore Every Page Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {QUICK_DIRECTORY.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group p-4 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-purple-500/50 hover:bg-white/[0.05] transition-all duration-200 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="w-4 h-4 text-cyan-400 group-hover:text-purple-400 transition-colors" />
                    <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-xs sm:text-sm text-white group-hover:text-purple-300 transition-colors">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-0.5">{item.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Featured Services Preview */}
      <section className="relative py-20 bg-[#050505] border-b border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">
                CORE CAPABILITIES
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-2">
                Featured <span className="text-gradient">Creative Services</span>
              </h2>
            </div>
            <Link
              href="/creative-services"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-cyan-400 hover:text-white transition-colors"
            >
              <span>View All 8 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((srv) => (
              <div
                key={srv.id}
                className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-purple-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="text-3xl mb-4 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {srv.icon}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-2">{srv.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-light mb-4">
                    {srv.description}
                  </p>
                </div>
                <Link
                  href="/creative-services"
                  className="text-xs font-semibold text-purple-400 hover:text-cyan-300 inline-flex items-center gap-1"
                >
                  <span>Service details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Selected Portfolio Projects Preview */}
      <section className="relative py-20 bg-[#050505] border-b border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                SELECTED PROJECTS
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-2">
                Highlights From My <span className="text-gradient">Portfolio</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/featured-work"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-300 hover:text-white transition-colors"
              >
                <span>Open Slideshow</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-purple-400 hover:text-cyan-300 transition-colors"
              >
                <span>Browse Full Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {selectedProjects.map((project) => (
              <Link
                key={project.id}
                href="/portfolio"
                className="group rounded-3xl overflow-hidden bg-white/[0.02] border border-white/10 hover:border-purple-500/50 transition-all"
              >
                <div className="relative aspect-[16/10] w-full bg-gray-900 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} - ${project.category} by Krishjot Singh`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[10px] font-mono text-cyan-300 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="font-heading font-bold text-base text-white mt-1 group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-2 line-clamp-2 font-light">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Cinematic Wedding Reels Preview */}
      <section className="relative py-20 bg-[#050505] border-b border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono text-pink-300 uppercase tracking-widest">
                WEDDING CINEMATOGRAPHY EDITS
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-2">
                Cinematic <span className="text-gradient">Wedding Reels</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/watch-in-action"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-300 hover:text-white transition-colors"
              >
                <span>Watch In Action</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cinematic-wedding-reels"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-cyan-400 hover:text-white transition-colors"
              >
                <span>Explore All {WEDDING_REELS.length} Wedding Reels</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewReels.map((reel) => (
              <div
                key={reel.id}
                className="rounded-3xl overflow-hidden bg-white/[0.02] border border-white/10 hover:border-purple-500/40 transition-all flex flex-col"
              >
                <div className="relative aspect-[9/16] bg-black">
                  <video
                    src={`${reel.videoSrc}#t=0.1`}
                    controls
                    playsInline
                    preload="metadata"
                    className={`w-full h-full ${
                      reel.aspect === '16:9' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-purple-300 mb-1">
                    <span>{reel.category}</span>
                    <span>{reel.duration}</span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-white">{reel.title}</h3>
                  <p className="text-xs text-gray-400 mt-1.5 line-clamp-2 font-light">
                    {reel.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Client Testimonials Preview + Final CTA */}
      <section className="relative py-20 bg-[#050505] overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
          {featuredTestimonial && (
            <div className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/10 relative">
              <Quote className="w-10 h-10 text-purple-500/25 absolute top-6 right-6" />
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block mb-3">
                CLIENT EXPERIENCE
              </span>
              <p className="text-base sm:text-xl text-gray-200 font-light italic leading-relaxed mb-6">
                &ldquo;{featuredTestimonial.quote}&rdquo;
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border border-purple-400/50">
                    <Image
                      src={featuredTestimonial.avatar}
                      alt={featuredTestimonial.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-white text-sm">
                      {featuredTestimonial.name}
                    </p>
                    <p className="text-xs text-gray-400">
                      {featuredTestimonial.role} &bull; {featuredTestimonial.company}
                    </p>
                  </div>
                </div>

                <Link
                  href="/client-testimonials"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-400 hover:text-cyan-300 transition-colors"
                >
                  <span>Read Client Testimonials</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

          {/* Final Call-to-Action */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-purple-900/35 via-indigo-900/30 to-cyan-900/30 border border-purple-500/40 text-center"
          >
            <h2 className="font-heading text-2xl sm:text-4xl font-black text-white mb-3">
              Ready to Start Your Next Video or Design Project?
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto mb-7 font-light">
              Reach out with your footage, creative brief, or questions. Fast turnarounds and clear
              communication from Ludhiana to clients worldwide.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white text-xs sm:text-sm font-bold hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:scale-105 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Get In Touch</span>
              </Link>
              <Link
                href="/faqs"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/5 border border-white/15 text-gray-200 text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                <HelpCircle className="w-4 h-4 text-cyan-400" />
                <span>Read FAQs</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
