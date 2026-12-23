import React, { useState } from 'react';
import { CheckCircle2, FileCheck2, Camera, Users, Landmark } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

const SELLING_STEPS = [
  {
    step: '01',
    icon: Landmark,
    title: 'Data-Backed Valuation',
    desc: 'Comparative market benchmarking across DHA, Gulberg, Bahria, and CBD corridors so your asset enters at optimal value.',
  },
  {
    step: '02',
    icon: Camera,
    title: 'Bespoke Visual Presentation',
    desc: 'Architectural photography, twilight showcases, and targeted distribution to our qualified domestic & overseas buyer registry.',
  },
  {
    step: '03',
    icon: Users,
    title: 'Vetted Buyer Qualification',
    desc: 'Financial pre-screening and private scheduled viewings—protecting your privacy and eliminating non-serious inquiries.',
  },
  {
    step: '04',
    icon: FileCheck2,
    title: 'Secure Transfer & Settlement',
    desc: 'Biometric verification, tax clearance guidance, and seamless NDC/transfer execution at DHA, LDA, or CDA.',
  },
];

export const SellPropertyPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [ownerName, setOwnerName] = useState('');
  const [contact, setContact] = useState('');
  const [location, setLocation] = useState('DHA Phase 6, Lahore');
  const [propertyType, setPropertyType] = useState('Residential House / Villa');
  const [areaSize, setAreaSize] = useState('1 Kanal');
  const [expectedPrice, setExpectedPrice] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Dispositions & Valuation"
        title="Sell Your Property with Discretion & Maximum Value"
        urduSubtitle="اپنی رہائشی یا کمرشل پراپرٹی کی درست قیمت اور محفوظ فروخت کے لیے ماہرین کی رہنمائی۔"
        description="Position your residence, commercial plaza, or prime plot before serious local and Overseas Pakistani buyers through The Bid Masters’ private advisory network."
        backgroundImage="/images/courtyard-residence.jpg"
      />

      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* 4-Step Selling Process */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9AA32]">
                Our Methodology
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#061B3A]">
                How We Execute High-Value Sales
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SELLING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-xl bg-white border border-[#061B3A]/10 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif-luxury text-3xl font-bold text-[#D9AA32]">
                      {item.step}
                    </span>
                    <item.icon className="w-5 h-5 text-[#061B3A]" />
                  </div>
                  <h3 className="font-serif-luxury text-xl font-bold text-[#061B3A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#102C55]/80 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Listing & Valuation Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9AA32]">
                Seller Advisory Desk
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#061B3A]">
                Request a Confidential Market Valuation
              </h2>
              <p className="text-sm sm:text-base text-[#102C55]/80 leading-relaxed">
                Whether you reside in Lahore or abroad, submit your property details below. Our senior valuation specialist will prepare a realistic demand appraisal and strategic exit plan within 24 hours.
              </p>
              <div className="p-5 rounded-xl bg-[#061B3A] text-white space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-[#D9AA32]">
                  Why Owners Trust Us
                </p>
                <ul className="space-y-2 text-sm text-white/85">
                  <li>• Direct access to vetted Diaspora &amp; corporate cash buyers</li>
                  <li>• Confidential off-market sale option for high-profile estates</li>
                  <li>• Transparent commission &amp; zero hidden deductions</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-7 sm:p-9 rounded-2xl border border-[#061B3A]/10 shadow-md">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#D9AA32] mx-auto" />
                  <h3 className="font-serif-luxury text-2xl font-bold text-[#061B3A]">
                    Property Submission Received
                  </h3>
                  <p className="text-sm text-[#102C55]/80 max-w-md mx-auto">
                    Thank you, <strong>{ownerName}</strong>. Our Acquisitions &amp; Sales Director will reach out on <strong>{contact}</strong> to schedule your valuation for your {areaSize} {propertyType} in {location}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-md bg-[#061B3A] text-white text-sm font-semibold"
                  >
                    Submit Another Property
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Owner / Representative Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+92 300 ... / +44 ..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Location / Society &amp; Phase *
                      </label>
                      <input
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Property Category
                      </label>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      >
                        <option>Residential House / Villa</option>
                        <option>Apartment / Penthouse</option>
                        <option>Commercial Building / Plaza</option>
                        <option>Residential / Commercial Plot</option>
                        <option>Agricultural / Farmhouse Land</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Plot / Covered Size
                      </label>
                      <select
                        value={areaSize}
                        onChange={(e) => setAreaSize(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      >
                        <option>10 Marla</option>
                        <option>1 Kanal</option>
                        <option>2 Kanal</option>
                        <option>4+ Kanal / Custom</option>
                        <option>Commercial Sq. Ft.</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Expected Demand (PKR)
                      </label>
                      <input
                        type="text"
                        value={expectedPrice}
                        onChange={(e) => setExpectedPrice(e.target.value)}
                        placeholder="e.g. PKR 9.50 Crore"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                      Additional Details (Plot/House No., Corner/Park Facing, Possession Status)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share relevant specifications..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-lg bg-[#D9AA32] hover:bg-[#c59622] text-[#061B3A] font-bold text-sm tracking-wide shadow-md transition-colors cursor-pointer"
                  >
                    Submit Property for Valuation &amp; Sale
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
