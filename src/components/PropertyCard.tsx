import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, BedDouble, Bath, Maximize2, Globe2, ArrowUpRight } from 'lucide-react';
import { Property } from '../types/property';

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
  index?: number;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onSelect,
  index = 0,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.32) }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onSelect(property)}
      className="group cursor-pointer rounded-xl overflow-hidden bg-white border border-[#061B3A]/10 shadow-[0_10px_30px_rgba(6,27,58,0.05)] hover:shadow-[0_20px_50px_rgba(6,27,58,0.12)] hover:border-[#D9AA32]/60 transition-all duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative h-60 overflow-hidden bg-[#061B3A]">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061B3A]/80 via-[#061B3A]/15 to-transparent" />

        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full bg-[#061B3A]/90 backdrop-blur-sm text-white text-[11px] font-semibold tracking-wider uppercase border border-[#D9AA32]/40">
            {property.type}
          </span>
          {property.badge && (
            <span className="px-3 py-1 rounded-full bg-[#D9AA32] text-[#061B3A] text-[11px] font-bold tracking-wider uppercase">
              {property.badge}
            </span>
          )}
        </div>

        {property.overseasFriendly && (
          <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#061B3A] text-[10px] font-bold uppercase tracking-wider shadow">
            <Globe2 className="w-3 h-3 text-[#D9AA32]" />
            <span>RDA / Overseas</span>
          </div>
        )}

        <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white">
          <div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#D9AA32] font-semibold">
              {property.category === 'buy' ? 'For Sale' : 'For Lease'}
            </p>
            {property.priceLabel && (
              <p className="text-xl font-bold tracking-tight">{property.priceLabel}</p>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#102C55]/80 mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#D9AA32] shrink-0" />
            <span>{property.location}</span>
          </div>
          <h3 className="font-serif-luxury text-xl font-bold text-[#061B3A] group-hover:text-[#102C55] transition-colors leading-snug">
            {property.title}
          </h3>
          <p className="mt-2 text-sm text-[#102C55]/75 line-clamp-2 leading-relaxed">
            {property.description}
          </p>
        </div>

        <div className="pt-4 border-t border-[#061B3A]/10 flex items-center justify-between text-xs text-[#102C55] font-medium">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex items-center gap-1">
              <Maximize2 className="w-3.5 h-3.5 text-[#D9AA32]" />
              {property.area}
            </span>
            {property.bedrooms !== undefined && (
              <span className="inline-flex items-center gap-1">
                <BedDouble className="w-3.5 h-3.5 text-[#D9AA32]" />
                {property.bedrooms} Beds
              </span>
            )}
            {property.bathrooms !== undefined && (
              <span className="inline-flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-[#D9AA32]" />
                {property.bathrooms} Baths
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1 text-[#061B3A] font-bold group-hover:text-[#D9AA32] transition-colors">
            Details <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </motion.article>
  );
};
