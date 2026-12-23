import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  MapPin,
  Building2,
  Home,
  KeyRound,
  TrendingUp,
  Globe2,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Quote,
  Sparkles,
} from 'lucide-react';
import { PROPERTIES, SERVICES, TESTIMONIALS } from '../data/properties';
import { Property } from '../types/property';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyModal } from '../components/PropertyModal';

const SERVICE_ICONS = {
  Home,
  Building2,
  KeyRound,
  TrendingUp,
  Globe2,
  ShieldCheck,
};

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchMode, setSearchMode] = useState<'buy' | 'rent'>('buy');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const featuredProperties = PROPERTIES.filter((p) => p.featured).slice(0, 6);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchLocation) params.set('location', searchLocation);
    if (searchType) params.set('type', searchType);
    const target = searchMode === 'rent' ? '/rent' : '/buy';
    const qs = params.toString();
    navigate(qs ? `${target}?${qs}` : target);
  };

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center bg-[#061B3A] text-white overflow-hidden">
        {/* Full-width Architectural Luxury Background */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-estate.jpg"
            alt="Luxury contemporary residential estate architecture"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061B3A]/95 via-[#061B3A]/75 to-[#061B3A]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061B3A] via-transparent to-[#061B3A]/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-4xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#D9AA32]/40"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D9AA32]" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C563]">
                THE BID MASTERS • Lahore, Pakistan
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08]"
            >
              Your Property. <span className="text-[#D9AA32]">Our Priority.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              dir="rtl"
              className="font-urdu text-2xl sm:text-3xl text-[#E8C563] text-right sm:text-left"
            >
              آپ کی پراپرٹی، آپ کا خواب، ہماری ذمہ داری۔
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="space-y-2.5 max-w-2xl"
            >
              <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                Whether you want to buy your dream home, sell your property, rent a property, or explore profitable real estate investments, The Bid Masters is here to guide you.
              </p>
              <p className="text-sm font-semibold tracking-wider uppercase text-[#D9AA32]">
                Trusted Property Solutions in Pakistan &amp; International Markets.
              </p>
            </motion.div>

            {/* Dual Hero CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/buy"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#D9AA32] hover:bg-[#c59622] text-[#061B3A] font-bold text-sm tracking-wide shadow-[0_10px_28px_rgba(217,170,50,0.35)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Properties</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-semibold text-sm tracking-wide transition-all duration-200"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4 text-[#D9AA32]" />
              </Link>
            </motion.div>
          </div>

          {/* Modern Property Search Bar */}
          <motion.form
            onSubmit={handleHeroSearch}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-10 md:mt-12 p-3 sm:p-4 rounded-xl bg-white/95 backdrop-blur-md shadow-[0_25px_60px_rgba(6,27,58,0.45)] border border-[#D9AA32]/30 text-[#061B3A]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
              {/* Property Location */}
              <div className="lg:col-span-4 flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/10">
                <MapPin className="w-4 h-4 text-[#D9AA32] shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#102C55]/70">
                    Property Location
                  </label>
                  <select
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="w-full bg-transparent text-sm font-semibold text-[#061B3A] focus:outline-none"
                  >
                    <option value="">All Prime Locations (Lahore &amp; Pakistan)</option>
                    <option value="DHA">DHA Lahore (Phases 1 – 9)</option>
                    <option value="Gulberg">Gulberg II &amp; III</option>
                    <option value="CBD">CBD Corridor / Main Boulevard</option>
                    <option value="Bahria">Bahria Town Lahore</option>
                    <option value="Islamabad">Islamabad (F-7 / E-7)</option>
                  </select>
                </div>
              </div>

              {/* Property Type */}
              <div className="lg:col-span-3 flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/10">
                <Building2 className="w-4 h-4 text-[#D9AA32] shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#102C55]/70">
                    Property Type
                  </label>
                  <select
                    value={searchType}
                    onChange={(e) => setSearchType(e.target.value)}
                    className="w-full bg-transparent text-sm font-semibold text-[#061B3A] focus:outline-none"
                  >
                    <option value="">All Property Types</option>
                    <option value="Luxury Villa">Luxury Villa</option>
                    <option value="Modern House">Modern House</option>
                    <option value="Penthouse & Apartment">Penthouse &amp; Apartment</option>
                    <option value="Commercial Plaza">Commercial Plaza</option>
                    <option value="Residential Plot">Residential Plot</option>
                  </select>
                </div>
              </div>

              {/* Buy / Rent */}
              <div className="lg:col-span-3 flex items-center gap-2 p-1.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/10">
                <button
                  type="button"
                  onClick={() => setSearchMode('buy')}
                  className={`flex-1 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    searchMode === 'buy'
                      ? 'bg-[#061B3A] text-white shadow'
                      : 'text-[#102C55] hover:bg-white'
                  }`}
                >
                  Buy
                </button>
                <button
                  type="button"
                  onClick={() => setSearchMode('rent')}
                  className={`flex-1 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    searchMode === 'rent'
                      ? 'bg-[#061B3A] text-white shadow'
                      : 'text-[#102C55] hover:bg-white'
                  }`}
                >
                  Rent
                </button>
              </div>

              {/* Search Button */}
              <div className="lg:col-span-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-5 rounded-lg bg-[#D9AA32] hover:bg-[#c59622] text-[#061B3A] font-bold text-sm tracking-wide inline-flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </button>
              </div>
            </div>
          </motion.form>
        </div>
      </section>

      {/* 2. INTRODUCTION SECTION */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Editorial Architectural Photo */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(6,27,58,0.14)] border border-[#061B3A]/10">
                <img
                  src="/images/courtyard-residence.jpg"
                  alt="Luxury architectural courtyard residence in Lahore"
                  className="w-full h-[420px] sm:h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061B3A]/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9AA32]">
                      Lahore &amp; Global Advisory
                    </p>
                    <p className="font-serif-luxury text-2xl font-bold mt-1">
                      Bespoke Brokerage &amp; Asset Stewardship
                    </p>
                  </div>
                </div>
              </div>
              {/* Floating Gold Badge */}
              <div className="hidden sm:block absolute -bottom-6 -right-4 bg-[#061B3A] text-white px-6 py-4 rounded-xl shadow-xl border border-[#D9AA32]/40">
                <p className="text-2xl font-bold text-[#D9AA32]">100%</p>
                <p className="text-xs text-white/85 font-medium">
                  Verified Title &amp; Transfer Due Diligence
                </p>
              </div>
            </motion.div>

            {/* Welcome Content + Exact Urdu Messaging */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5">
                <span className="w-8 h-[2px] bg-[#D9AA32]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#102C55]">
                  Introduction
                </span>
              </div>

              <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#061B3A] leading-tight">
                Welcome to The Bid Masters
              </h2>

              <div className="p-6 rounded-xl bg-[#F5F7FA] border-r-4 border-[#D9AA32] space-y-4" dir="rtl">
                <p className="font-urdu text-xl sm:text-2xl font-bold text-[#061B3A]">
                  آپ کی پراپرٹی، آپ کا خواب، ہماری ذمہ داری۔
                </p>
                <p className="font-urdu text-base sm:text-lg text-[#102C55]">
                  چاہے آپ اپنا گھر خریدنا چاہتے ہوں، پراپرٹی فروخت کرنا چاہتے ہوں یا کرایہ پر دینا چاہتے ہوں، دی بِڈ ماسٹرز آپ کی معاونت کے لیے حاضر ہے۔
                </p>
                <p className="font-urdu text-base sm:text-lg text-[#102C55]">
                  پاکستان اور بیرونِ ملک رہائشی و کمرشل پراپرٹیز اور سرمایہ کاری کے مواقع۔
                </p>
                <p className="font-urdu text-base sm:text-lg font-bold text-[#061B3A]">
                  اعتماد، پیشہ ورانہ رہنمائی اور بہتر فیصلے۔
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  { label: 'Verified Legal Files', sub: 'DHA, LDA & CDA Audits' },
                  { label: 'Prime Lahore Desk', sub: 'Gulberg, DHA & CBD' },
                  { label: 'Overseas Concierge', sub: 'Remote Video Closings' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-lg bg-white border border-[#061B3A]/10 shadow-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#D9AA32] mb-2" />
                    <p className="text-sm font-bold text-[#061B3A]">{item.label}</p>
                    <p className="text-xs text-[#102C55]/75 mt-0.5">{item.sub}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES (6 Cards with Premium Images & Icons) */}
      <section className="py-20 lg:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-8 h-[2px] bg-[#D9AA32]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#102C55]">
                  Bespoke Real Estate Solutions
                </span>
              </div>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#061B3A]">
                Our Services
              </h2>
              <p className="text-base text-[#102C55]/80">
                Six specialized pillars tailored for private homeowners, institutional investors, and Overseas Pakistanis seeking enduring value.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#061B3A] hover:bg-[#102C55] text-white text-sm font-semibold transition-colors self-start md:self-auto"
            >
              <span>Consult an Advisor</span>
              <ArrowUpRight className="w-4 h-4 text-[#D9AA32]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service, idx) => {
              const IconComponent = SERVICE_ICONS[service.iconName];
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="group rounded-xl overflow-hidden bg-white border border-[#061B3A]/10 shadow-[0_12px_32px_rgba(6,27,58,0.05)] hover:shadow-[0_22px_50px_rgba(6,27,58,0.12)] hover:border-[#D9AA32]/60 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden bg-[#061B3A]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061B3A]/75 via-[#061B3A]/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 w-11 h-11 rounded-lg bg-[#061B3A]/90 backdrop-blur-sm border border-[#D9AA32]/60 flex items-center justify-center text-[#D9AA32] shadow-lg">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <h3 className="font-serif-luxury text-2xl font-bold text-[#061B3A] leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#102C55]/80 leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>

                    <Link
                      to={service.link}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#061B3A] group-hover:text-[#D9AA32] transition-colors pt-2 border-t border-[#061B3A]/10"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED LUXURY PORTFOLIO */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-8 h-[2px] bg-[#D9AA32]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#102C55]">
                  Curated Collection
                </span>
              </div>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#061B3A]">
                Signature Luxury Properties
              </h2>
              <p className="text-base text-[#102C55]/80">
                Handpicked architectural residences, Grade-A commercial floors, and executive rentals across Lahore and Islamabad.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/buy"
                className="px-5 py-2.5 rounded-md bg-[#061B3A] text-white text-sm font-semibold hover:bg-[#102C55] transition-colors"
              >
                All For Sale
              </Link>
              <Link
                to="/rent"
                className="px-5 py-2.5 rounded-md border border-[#061B3A]/20 text-[#061B3A] text-sm font-semibold hover:border-[#D9AA32] transition-colors"
              >
                Executive Rentals
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProperties.map((property, idx) => (
              <PropertyCard
                key={property.id}
                property={property}
                onSelect={setSelectedProperty}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. OVERSEAS PAKISTANIS DEDICATED SPOTLIGHT */}
      <section className="py-20 bg-[#061B3A] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="/images/aerial-development.jpg"
            alt="Master-planned Pakistani urban development"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D9AA32]/15 border border-[#D9AA32]/40 text-xs font-bold uppercase tracking-[0.18em] text-[#D9AA32]">
                <Globe2 className="w-3.5 h-3.5" />
                Overseas Pakistanis Concierge
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Invest in Pakistan from London, Dubai, New York, or Riyadh with Total Certainty
              </h2>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                Our Overseas Desk eliminates uncertainty with live HD property walk-throughs, independent legal title audits, Roshan Digital Account (RDA) guidance, and end-to-end Power of Attorney transfer support.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/overseas-pakistanis"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#D9AA32] hover:bg-[#c59622] text-[#061B3A] font-bold text-sm tracking-wide transition-colors"
                >
                  <span>Explore Overseas Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/investment"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-white/25 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
                >
                  <span>View ROI Opportunities</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {[
                { metric: 'Live Video', desc: 'On-site WhatsApp & Zoom walkthroughs' },
                { metric: 'RDA Ready', desc: 'Compliant banking & repatriation guidance' },
                { metric: 'Legal Audit', desc: 'DHA, LDA & CDA file verification' },
                { metric: '24/7 Desk', desc: 'Time-zone aligned senior advisors' },
              ].map((box) => (
                <div
                  key={box.metric}
                  className="p-5 rounded-xl bg-[#102C55]/80 backdrop-blur-sm border border-[#D9AA32]/25"
                >
                  <p className="font-serif-luxury text-2xl font-bold text-[#D9AA32]">
                    {box.metric}
                  </p>
                  <p className="text-xs text-white/80 mt-1.5 leading-relaxed">{box.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CLIENT TESTIMONIALS */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D9AA32]">
              Client Trust
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#061B3A]">
              Endorsed by Local &amp; Overseas Families
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="p-7 rounded-xl bg-white border border-[#061B3A]/10 shadow-sm flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <Quote className="w-7 h-7 text-[#D9AA32]" />
                  <p className="text-sm text-[#102C55]/85 leading-relaxed italic">
                    “{t.quote}”
                  </p>
                </div>
                <div className="pt-4 border-t border-[#061B3A]/10">
                  <p className="font-bold text-sm text-[#061B3A]">{t.name}</p>
                  <p className="text-xs text-[#D9AA32] font-semibold">{t.origin}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </>
  );
};
