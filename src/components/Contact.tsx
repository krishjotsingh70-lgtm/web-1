'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  Send,
  CheckCircle2,
  MapPin,
  Instagram,
  Youtube,
  Linkedin,
  MessageSquare,
} from 'lucide-react';
import { PERSONAL_INFO, SERVICES } from '../data/portfolioData';

export default function Contact({ hideHeader = false }: { hideHeader?: boolean }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: SERVICES[0]?.title ?? 'Video Editing',
    message: '',
  });
  const [lastSubmitted, setLastSubmitted] = useState<typeof formData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setLastSubmitted({ ...formData });
      setFormData({
        name: '',
        email: '',
        service: SERVICES[0]?.title ?? 'Video Editing',
        message: '',
      });
    }, 600);
  };

  const whatsappSummaryUrl = lastSubmitted
    ? `${PERSONAL_INFO.socials.whatsapp}?text=${encodeURIComponent(
        `Hi Krishjot, my name is ${lastSubmitted.name} (${lastSubmitted.email}). I am interested in ${lastSubmitted.service}.\n\nProject details: ${lastSubmitted.message}`
      )}`
    : PERSONAL_INFO.socials.whatsapp;

  const mailtoSummaryUrl = lastSubmitted
    ? `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        `Project Inquiry: ${lastSubmitted.service} - ${lastSubmitted.name}`
      )}&body=${encodeURIComponent(
        `Name: ${lastSubmitted.name}\nEmail: ${lastSubmitted.email}\nService: ${lastSubmitted.service}\n\n${lastSubmitted.message}`
      )}`
    : `mailto:${PERSONAL_INFO.email}`;

  return (
    <section
      id="contact"
      className={`relative ${hideHeader ? 'py-8' : 'py-24'} bg-[#050505] overflow-hidden`}
    >
      {/* Background ambient glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        {!hideHeader && (
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono text-purple-400 uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
              START A PROJECT
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed">
              Have a video edit, branding project, or thumbnail inquiry? Drop me a message or reach
              out directly.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info Panel (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-2xl shadow-2xl space-y-8"
          >
            <div>
              <h2 className="font-heading text-2xl font-bold text-white mb-2">
                Let&apos;s build something memorable
              </h2>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                Available for freelance video editing, wedding reels, ongoing creator retainers, and
                custom graphic design projects.
              </p>
            </div>

            {/* Direct Contact List */}
            <div className="space-y-4">
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                data-cursor="hover"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/40 hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-mono block uppercase tracking-wider">
                    Phone / Call
                  </span>
                  <span className="font-bold text-white text-base group-hover:text-purple-300 transition-colors">
                    +91 {PERSONAL_INFO.phone}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                data-cursor="hover"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/40 hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="p-3 rounded-xl bg-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[10px] text-gray-400 font-mono block uppercase tracking-wider">
                    Email Address
                  </span>
                  <span className="font-bold text-white text-base truncate group-hover:text-cyan-300 transition-colors block">
                    {PERSONAL_INFO.email}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="p-3 rounded-xl bg-indigo-500/20 text-indigo-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-mono block uppercase tracking-wider">
                    Based In
                  </span>
                  <span className="font-bold text-white text-base">
                    Ludhiana, {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Instant WhatsApp Action */}
            <a
              href={PERSONAL_INFO.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center justify-center gap-2 hover:bg-emerald-600 hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp Directly</span>
            </a>

            {/* Social Links */}
            <div>
              <span className="text-xs text-gray-400 font-mono block mb-3 uppercase tracking-wider">
                Social Channels
              </span>
              <div className="flex gap-3">
                {[
                  { icon: Instagram, href: PERSONAL_INFO.socials.instagram, label: 'Instagram' },
                  { icon: Youtube, href: PERSONAL_INFO.socials.youtube, label: 'YouTube' },
                  { icon: Linkedin, href: PERSONAL_INFO.socials.linkedin, label: 'LinkedIn' },
                ].map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={idx}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="hover"
                      aria-label={s.label}
                      className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-purple-500/50 hover:bg-purple-500/20 transition-all duration-300"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-2xl shadow-2xl relative"
          >
            {lastSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-5"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-white">
                  Inquiry Prepared for {lastSubmitted.name}!
                </h3>
                <p className="text-sm text-gray-300 max-w-md mx-auto">
                  Send your inquiry directly via WhatsApp or your email app for the fastest
                  response, or reset to edit your message.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoSummaryUrl}
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setLastSubmitted(null)}
                  className="px-6 py-2 text-xs font-bold text-purple-300 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 mt-2 transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-mono text-gray-300 uppercase tracking-wider block"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-mono text-gray-300 uppercase tracking-wider block"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-service"
                    className="text-xs font-mono text-gray-300 uppercase tracking-wider block"
                  >
                    Service Needed
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#0c0c14] border border-white/10 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm"
                  >
                    {SERVICES.map((srv) => (
                      <option key={srv.id} value={srv.title}>
                        {srv.title}
                      </option>
                    ))}
                    <option value="Cinematic Wedding Reels">Cinematic Wedding Reels</option>
                    <option value="Wedding Invitation Design">Wedding Invitation Design</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-mono text-gray-300 uppercase tracking-wider block"
                  >
                    Project Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your video editing, wedding reel, or graphic design project..."
                    className="w-full px-4 py-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-cursor="hover"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(139,92,246,0.7)] hover:scale-[1.01] transition-all duration-300 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Preparing Inquiry...</span>
                  ) : (
                    <>
                      <span>Send Project Request</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
