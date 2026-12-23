import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShieldCheck, KeyRound, Building2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyModal } from '../components/PropertyModal';
import { PROPERTIES } from '../data/properties';
import { Property } from '../types/property';

export const RentPropertyPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [locationFilter, setLocationFilter] = useState(searchParams.get('location') || '');
  const [typeFilter, setTypeFilter] = useState(searchParams.get('type') || '');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const rentListings = useMemo(() => {
    let items = PROPERTIES.filter((p) => p.category === 'rent');
    if (locationFilter) {
      items = items.filter((p) =>
        p.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }
    if (typeFilter) {
      items = items.filter((p) => p.type === typeFilter);
    }
    return items;
  }, [locationFilter, typeFilter]);

  return (
    <>
      <PageHeader
        eyebrow="Executive Leasing"
        title="Rent Luxury Homes & Corporate Floors"
        urduSubtitle="ممتاز رہائشی و کمرشل پراپرٹیز کرایہ پر حاصل کریں یا اپنی پراپرٹی محفوظ طریقے سے لیز پر دیں۔"
        description="Turnkey furnished residences, serviced Gulberg sky suites, and Grade-A corporate offices vetted for expatriates, families, and multinational enterprises."
        backgroundImage="/images/penthouse-interior.jpg"
      />

      <section className="py-12 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Quick Filter */}
          <div className="p-4 rounded-xl bg-white border border-[#061B3A]/10 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/10 text-sm font-medium focus:outline-none focus:border-[#D9AA32]"
              >
                <option value="">All Rental Districts</option>
                <option value="DHA">DHA Lahore</option>
                <option value="Gulberg">Gulberg III &amp; MM Alam</option>
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/10 text-sm font-medium focus:outline-none focus:border-[#D9AA32]"
              >
                <option value="">All Property Types</option>
                <option value="Luxury Villa">Luxury Villa</option>
                <option value="Penthouse & Apartment">Penthouse &amp; Apartment</option>
                <option value="Commercial Plaza">Commercial Plaza</option>
              </select>
            </div>

            <p className="text-xs font-semibold text-[#102C55]">
              {rentListings.length} curated lease listings available
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {rentListings.map((property, idx) => (
              <PropertyCard
                key={property.id}
                property={property}
                onSelect={setSelectedProperty}
                index={idx}
              />
            ))}
          </div>

          {/* Landlord & Tenant Assurance */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Verified Tenancy Contracts',
                text: 'Legally vetted lease deeds protecting landlord assets and tenant occupancy rights under Punjab tenancy laws.',
              },
              {
                icon: KeyRound,
                title: 'Corporate & Diplomatic Placement',
                text: 'Direct relationships with multinational companies, NGOs, and executive relocations into Lahore.',
              },
              {
                icon: Building2,
                title: 'Turnkey Landlord Management',
                text: 'Ideal for Overseas Pakistani homeowners—we collect rent, inspect upkeep, and remit statements transparently.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-white border border-[#061B3A]/10 shadow-sm space-y-2.5"
              >
                <item.icon className="w-6 h-6 text-[#D9AA32]" />
                <h3 className="font-serif-luxury text-xl font-bold text-[#061B3A]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#102C55]/80 leading-relaxed">{item.text}</p>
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
