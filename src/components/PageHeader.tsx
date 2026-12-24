import React from 'react';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  urduSubtitle?: string;
  description: string;
  backgroundImage?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  urduSubtitle,
  description,
  backgroundImage = '/images/hero-estate.jpg',
}) => {
  return (
    <section className="relative bg-[#061B3A] text-white overflow-hidden">
      <div className="absolute inset-0">
        <motion.img
          src={backgroundImage}
          alt={title}
          className="w-full h-full object-cover opacity-30"
          initial={{ scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061B3A] via-[#061B3A]/90 to-[#102C55]/75" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl space-y-4"
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="w-8 h-[2px] bg-[#D9AA32]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D9AA32]">
              {eyebrow}
            </span>
          </div>

          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            {title}
          </h1>

          {urduSubtitle && (
            <p className="font-urdu text-xl sm:text-2xl text-[#E8C563]" dir="rtl">
              {urduSubtitle}
            </p>
          )}

          <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
