import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  MapPin,
  BedDouble,
  Bath,
  Car,
  Maximize2,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { Property } from '../types/property';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({ property, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [mode, setMode] = useState('Private In-Person Viewing');

  if (!property) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061B3A]/75 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-[#D9AA32]/30"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close property details"
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#061B3A]/85 text-white hover:bg-[#D9AA32] hover:text-[#061B3A] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left / Top Visual & Specs */}
            <div className="lg:col-span-7">
              <div className="relative h-64 sm:h-80 bg-[#061B3A]">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061B3A]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-[#D9AA32] text-[#061B3A] text-[11px] font-bold uppercase tracking-wider mb-1.5">
                    {property.category === 'buy' ? 'For Sale' : 'For Rent'} • {property.type}
                  </span>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold leading-tight">
                    {property.title}
                  </h3>
                  <p className="text-sm text-white/85 flex items-center gap-1.5 mt-1">
                    <MapPin className="w-4 h-4 text-[#D9AA32]" />
                    {property.location}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div
                  className={`flex flex-wrap items-center ${
                    property.priceLabel ? 'justify-between' : 'justify-start'
                  } gap-4 pb-4 border-b border-[#061B3A]/10`}
                >
                  {property.priceLabel && (
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#102C55]/70 font-semibold">
                        Asking Price
                      </p>
                      <p className="text-2xl font-bold text-[#061B3A]">{property.priceLabel}</p>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#102C55]">
                    <span className="px-3 py-1.5 rounded-md bg-[#F5F7FA] inline-flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-[#D9AA32]" />
                      {property.area}
                    </span>
                    {property.bedrooms !== undefined && (
                      <span className="px-3 py-1.5 rounded-md bg-[#F5F7FA] inline-flex items-center gap-1.5">
                        <BedDouble className="w-3.5 h-3.5 text-[#D9AA32]" />
                        {property.bedrooms} Bedrooms
                      </span>
                    )}
                    {property.bathrooms !== undefined && (
                      <span className="px-3 py-1.5 rounded-md bg-[#F5F7FA] inline-flex items-center gap-1.5">
                        <Bath className="w-3.5 h-3.5 text-[#D9AA32]" />
                        {property.bathrooms} Baths
                      </span>
                    )}
                    {property.parking !== undefined && (
                      <span className="px-3 py-1.5 rounded-md bg-[#F5F7FA] inline-flex items-center gap-1.5">
                        <Car className="w-3.5 h-3.5 text-[#D9AA32]" />
                        {property.parking} Cars
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-[#102C55]/85 leading-relaxed">
                  {property.description}
                </p>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#061B3A] mb-3">
                    Verified Property Highlights
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {property.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-[#102C55] bg-[#F5F7FA] px-3 py-2 rounded-md"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#D9AA32] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Private Advisory Inquiry Panel */}
            <div className="lg:col-span-5 bg-[#F5F7FA] p-6 lg:p-7 border-t lg:border-t-0 lg:border-l border-[#061B3A]/10 flex flex-col justify-center">
              {submitted ? (
                <div className="text-center space-y-4 py-8">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#D9AA32]/20 text-[#061B3A] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-[#D9AA32]" />
                  </div>
                  <h4 className="font-serif-luxury text-2xl font-bold text-[#061B3A]">
                    Private Brief Received
                  </h4>
                  <p className="text-sm text-[#102C55]/80">
                    Thank you, {name || 'Valued Client'}. A senior advisor from{' '}
                    <strong className="text-[#061B3A]">THE BID MASTERS</strong> will contact you
                    shortly regarding <strong>{property.title}</strong> ({mode}).
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-md bg-[#061B3A] text-white text-sm font-semibold hover:bg-[#102C55]"
                  >
                    Return to Portfolio
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D9AA32]">
                      Direct Advisory Desk
                    </p>
                    <h4 className="font-serif-luxury text-2xl font-bold text-[#061B3A] mt-1">
                      Request Dossier or Viewing
                    </h4>
                    <p className="text-xs text-[#102C55]/75 mt-1">
                      Available for local in-person tours in Lahore &amp; live WhatsApp/Zoom walk-throughs for Overseas Pakistanis.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#061B3A] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Tariq Mahmood"
                      className="w-full px-3.5 py-2.5 rounded-md bg-white border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#061B3A] mb-1">
                      Phone / WhatsApp (Include Country Code)
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 ... / +44 7..."
                      className="w-full px-3.5 py-2.5 rounded-md bg-white border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#061B3A] mb-1">
                      Preferred Consultation Mode
                    </label>
                    <select
                      value={mode}
                      onChange={(e) => setMode(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-white border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                    >
                      <option>Private In-Person Viewing</option>
                      <option>Live Overseas Video Inspection</option>
                      <option>Request Floorplan &amp; Verification Dossier</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-md bg-[#D9AA32] hover:bg-[#c59622] text-[#061B3A] font-bold text-sm tracking-wide shadow-md transition-colors cursor-pointer"
                  >
                    Connect with Senior Advisor
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
