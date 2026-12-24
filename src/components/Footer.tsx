import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Globe2, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#061B3A] text-white relative overflow-hidden">
      {/* Subtle Top Luxury Gold Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#061B3A] via-[#D9AA32] to-[#061B3A]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column + Dedicated Logo Placement */}
          <motion.div
            className="lg:col-span-4 space-y-5"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
          >
            <Link to="/" className="inline-block">
              <BrandLogo variant="footer" />
            </Link>
            <p className="text-sm font-semibold tracking-[0.14em] uppercase text-[#D9AA32]">
              Your Property. Our Priority.
            </p>
            <p className="font-urdu text-base text-white/90" dir="rtl">
              آپ کی پراپرٹی، آپ کا خواب، ہماری ذمہ داری۔
            </p>
            <p className="text-sm text-white/75 leading-relaxed">
              Premier real estate advisory headquartered in Lahore, Pakistan—delivering trusted residential, commercial, and investment solutions across Pakistan and for Overseas Pakistanis worldwide.
            </p>
          </motion.div>

          {/* Navigation Column */}
          <motion.div
            className="lg:col-span-2 space-y-4"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D9AA32]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                { label: 'Home', to: '/' },
                { label: 'Buy Property', to: '/buy' },
                { label: 'Sell Property', to: '/sell' },
                { label: 'Rent Property', to: '/rent' },
                { label: 'Investment', to: '/investment' },
                { label: 'Overseas Pakistanis', to: '/overseas-pakistanis' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#D9AA32] transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Prime Markets Column */}
          <motion.div
            className="lg:col-span-3 space-y-4"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.16 }}
          >
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D9AA32]">
              Prime Focus Areas
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>DHA Lahore (Phases 1 – 9 Prism)</li>
              <li>Gulberg II &amp; III / MM Alam Corridor</li>
              <li>CBD Punjab &amp; Main Boulevard</li>
              <li>Bahria Town &amp; Lake City Lahore</li>
            </ul>
          </motion.div>

          {/* Contact & Lahore Office Column */}
          <motion.div
            className="lg:col-span-3 space-y-4"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.24 }}
          >
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D9AA32]">
              Lahore Headquarters
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9AA32] shrink-0 mt-0.5" />
                <span>Main Boulevard, Gulberg III / DHA Phase 6 Advisory Lounge, Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D9AA32] shrink-0" />
                <a href="tel:+9242111243627" className="hover:text-[#D9AA32] transition-colors">
                  +92 42 111 243 627
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D9AA32] shrink-0" />
                <a
                  href="mailto:info@thebidmasters.com"
                  className="hover:text-[#D9AA32] transition-colors"
                >
                  info@thebidmasters.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe2 className="w-4 h-4 text-[#D9AA32] shrink-0" />
                <span>UK • UAE • USA • KSA • Canada Desk</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#D9AA32] hover:bg-[#c59622] text-[#061B3A] text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Schedule Private Advisory</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} THE BID MASTERS. All rights reserved. Lahore, Pakistan.</p>
          <p>Trusted Property Solutions in Pakistan &amp; International Markets.</p>
        </div>
      </div>
    </footer>
  );
};
