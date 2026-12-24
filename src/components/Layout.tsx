import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#061B3A]">
        <Navbar />
        <main className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />

        {/* Subtle Floating Private Consultation Pill */}
        <Link
          to="/contact"
          aria-label="Speak with a Senior Advisor"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#061B3A] text-white border border-[#D9AA32]/60 shadow-[0_12px_30px_rgba(6,27,58,0.35)] hover:bg-[#102C55] transition-all duration-200 hover:-translate-y-0.5"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#D9AA32] animate-pulse" />
          <MessageSquare className="w-4 h-4 text-[#D9AA32]" />
          <span className="text-xs font-semibold tracking-wide hidden sm:inline">
            Private Advisor
          </span>
        </Link>
      </div>
    </MotionConfig>
  );
};
