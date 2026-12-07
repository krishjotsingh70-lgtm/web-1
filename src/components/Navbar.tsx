'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PERSONAL_INFO } from '../data/portfolioData';
import ColorCustomizer from './ColorCustomizer';

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about-krishjot-singh' },
  { label: 'Skills & Tools', href: '/skills-and-tools' },
  { label: 'Services', href: '/creative-services' },
  { label: 'Featured Work', href: '/featured-work' },
  { label: 'Watch In Action', href: '/watch-in-action' },
  { label: 'Wedding Reels', href: '/cinematic-wedding-reels' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Testimonials', href: '/client-testimonials' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#050505]/85 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl'
            : 'bg-[#050505]/50 backdrop-blur-sm py-4'
        }`}
      >
        {/* Scroll Progress Line */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
          {/* Logo Badge */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            data-cursor="hover"
          >
            <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-purple-600 via-indigo-600 to-cyan-500 p-[1px] shadow-[0_0_15px_rgba(139,92,246,0.3)] group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#08080c] rounded-[11px] flex items-center justify-center font-heading font-black text-sm text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                KS
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-white tracking-wide text-sm sm:text-base group-hover:text-purple-400 transition-colors whitespace-nowrap">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest flex items-center gap-1 whitespace-nowrap">
                <Sparkles className="w-2.5 h-2.5 text-cyan-400" /> Editor &amp; Designer
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-0.5 bg-white/5 border border-white/10 backdrop-blur-md px-2.5 py-1.5 rounded-full shadow-inner"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-cursor="hover"
                  aria-current={active ? 'page' : undefined}
                  className={`px-2.5 py-1.5 text-[11px] font-medium rounded-full transition-all duration-200 whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-[0_0_12px_rgba(139,92,246,0.45)]'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA & Customize Colors & Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <ColorCustomizer />

            <Link
              href="/contact"
              data-cursor="hover"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:scale-105 transition-all duration-300 whitespace-nowrap"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile / Tablet menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-cursor="hover"
              className="xl:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-[#050505]/95 backdrop-blur-xl pt-24 px-6 xl:hidden flex flex-col justify-between pb-10 overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {NAV_ITEMS.map((item, index) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`text-lg font-heading font-bold py-3 px-4 rounded-xl border flex items-center justify-between transition-colors ${
                        active
                          ? 'bg-purple-600/20 border-purple-500/50 text-white'
                          : 'border-white/5 bg-white/[0.02] text-gray-200 hover:text-purple-400 hover:border-purple-500/30'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-gray-500" />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="flex flex-col gap-4 pt-6 mt-6 border-t border-white/10">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 text-center text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl shadow-lg"
              >
                Hire Me Now
              </Link>
              <div className="text-center text-xs text-gray-400 font-mono">
                📞 {PERSONAL_INFO.phone} | ✉ {PERSONAL_INFO.email}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
