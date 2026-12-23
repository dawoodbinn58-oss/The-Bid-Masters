import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Globe2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyModal } from '../components/PropertyModal';
import { PROPERTIES } from '../data/properties';
import { Property } from '../types/property';

export const BuyPropertyPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState(searchParams.get('location') || '');
  const [typeFilter, setTypeFilter] = useState(searchParams.get('type') || '');
  const [onlyOverseas, setOnlyOverseas] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const buyListings = useMemo(() => {
    let items = PROPERTIES.filter((p) => p.category === 'buy');

    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (locationFilter) {
      items = items.filter((p) =>
        p.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    if (typeFilter) {
      items = items.filter((p) => p.type === typeFilter);
    }

    if (onlyOverseas) {
      items = items.filter((p) => p.overseasFriendly);
    }

    if (sortBy === 'price-asc') {
      items = [...items].sort((a, b) => a.priceNumericPkr - b.priceNumericPkr);
    } else if (sortBy === 'price-desc') {
      items = [...items].sort((a, b) => b.priceNumericPkr - a.priceNumericPkr);
    }

    return items;
  }, [query, locationFilter, typeFilter, onlyOverseas, sortBy]);

  return (
    <>
      <PageHeader
        eyebrow="Acquisitions"
        title="Buy Verified Luxury Property"
        urduSubtitle="اپنے خوابوں کا گھر یا منافع بخش کمرشل پراپرٹی اعتماد کے ساتھ خریدیں۔"
        description="Explore verified 1 & 2 Kanal architectural residences, luxury penthouses, commercial towers, and prime plots across DHA Lahore, Gulberg, CBD Punjab, Bahria Town, and Islamabad."
        backgroundImage="/images/villa-exterior.jpg"
      />

      <section className="py-12 bg-[#F5F7FA] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Filter Bar */}
          <div className="p-5 rounded-xl bg-white border border-[#061B3A]/10 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#061B3A]">
              <SlidersHorizontal className="w-4 h-4 text-[#D9AA32]" />
              <span>Refine Portfolio</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="relative lg:col-span-2">
                <Search className="w-4 h-4 text-[#102C55]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by title, phase, or society..."
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/10 text-sm focus:outline-none focus:border-[#D9AA32]"
                />
              </div>

              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/10 text-sm font-medium focus:outline-none focus:border-[#D9AA32]"
              >
                <option value="">All Locations</option>
                <option value="DHA">DHA Lahore</option>
                <option value="Gulberg">Gulberg III</option>
                <option value="CBD">CBD Corridor</option>
                <option value="Bahria">Bahria Town</option>
                <option value="Islamabad">Islamabad</option>
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/10 text-sm font-medium focus:outline-none focus:border-[#D9AA32]"
              >
                <option value="">All Property Types</option>
                <option value="Luxury Villa">Luxury Villa</option>
                <option value="Modern House">Modern House</option>
                <option value="Penthouse & Apartment">Penthouse &amp; Apartment</option>
                <option value="Commercial Plaza">Commercial Plaza</option>
                <option value="Residential Plot">Residential Plot</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/10 text-sm font-medium focus:outline-none focus:border-[#D9AA32]"
              >
                <option value="featured">Sort: Curated Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#061B3A]/10">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#102C55] cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyOverseas}
                  onChange={(e) => setOnlyOverseas(e.target.checked)}
                  className="accent-[#D9AA32] w-4 h-4"
                />
                <Globe2 className="w-4 h-4 text-[#D9AA32]" />
                <span>Show Overseas / RDA-Verified Eligible Only</span>
              </label>

              <p className="text-xs font-semibold text-[#102C55]/75">
                Showing {buyListings.length} verified properties
              </p>
            </div>
          </div>

          {/* Grid */}
          {buyListings.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-xl border border-[#061B3A]/10 space-y-3">
              <p className="font-serif-luxury text-2xl font-bold text-[#061B3A]">
                No Exact Match Found
              </p>
              <p className="text-sm text-[#102C55]/75">
                Reset filters or contact our Lahore Private Desk for off-market listings matching your brief.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setLocationFilter('');
                  setTypeFilter('');
                  setOnlyOverseas(false);
                }}
                className="px-5 py-2.5 rounded-md bg-[#D9AA32] text-[#061B3A] text-xs font-bold uppercase tracking-wider"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {buyListings.map((property, idx) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onSelect={setSelectedProperty}
                  index={idx}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </>
  );
};
