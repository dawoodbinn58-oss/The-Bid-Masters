import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, MapPin, Globe2, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Buy Property', path: '/buy' },
  { label: 'Sell Property', path: '/sell' },
  { label: 'Rent Property', path: '/rent' },
  { label: 'Investment', path: '/investment' },
  { label: 'Overseas Pakistanis', path: '/overseas-pakistanis' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact Us', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Strip */}
      <div className="bg-[#061B3A] text-white/85 text-xs border-b border-[#D9AA32]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 truncate">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#D9AA32]" />
              Lahore, Pakistan
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap">
              <Globe2 className="w-3.5 h-3.5 text-[#D9AA32]" />
              Dedicated Overseas Desk: UK • UAE • USA • KSA
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="tel:+9242111243627"
              className="inline-flex items-center gap-1.5 hover:text-[#D9AA32] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#D9AA32]" />
              <span>+92 42 111 243 627</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(6,27,58,0.08)] border-b border-[#061B3A]/10'
            : 'bg-white border-b border-[#061B3A]/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Dedicated Logo Placement */}
          <Link to="/" aria-label="THE BID MASTERS Home" className="flex items-center shrink-0">
            <BrandLogo variant="navbar" />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative px-2.5 py-2 text-[13px] font-semibold tracking-wide whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#061B3A]'
                      : 'text-[#102C55]/80 hover:text-[#061B3A]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute left-2.5 right-2.5 -bottom-0.5 h-[2px] bg-[#D9AA32] rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Prominent Gold Get in Touch CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[#D9AA32] hover:bg-[#c59622] text-[#061B3A] text-sm font-bold tracking-wide shadow-[0_6px_20px_rgba(217,170,50,0.32)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#061B3A]/15 text-[#061B3A] hover:bg-[#F5F7FA] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile / Tablet Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="xl:hidden overflow-hidden bg-[#061B3A] text-white border-t border-[#D9AA32]/30"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-1.5">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#102C55] text-[#D9AA32] border-l-2 border-[#D9AA32]'
                          : 'text-white/90 hover:bg-[#102C55]/60 hover:text-white'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-60" />
                  </NavLink>
                ))}
                <div className="pt-3">
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-[#D9AA32] hover:bg-[#c59622] text-[#061B3A] text-sm font-bold tracking-wide"
                  >
                    <span>Get in Touch</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
