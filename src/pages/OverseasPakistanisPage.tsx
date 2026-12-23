import React, { useState } from 'react';
import {
  Globe2,
  Video,
  FileCheck2,
  Landmark,
  ShieldCheck,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

const OVERSEAS_PILLARS = [
  {
    icon: Video,
    title: 'Live HD Site & Document Inspections',
    desc: 'Scheduled live WhatsApp/Zoom walk-throughs directly from DHA, Gulberg, or Islamabad sites—plus real-time camera verification of original allotment files.',
  },
  {
    icon: Landmark,
    title: 'Roshan Digital Account (RDA) Facilitation',
    desc: 'Guidance on compliant inward remittances via Roshan Apna Ghar & RDA banking channels with clean repatriation documentation.',
  },
  {
    icon: FileCheck2,
    title: 'Power of Attorney & Biometric Coordination',
    desc: 'Structured coordination for embassy-attested Special/General Power of Attorney and priority transfer scheduling when you visit Pakistan.',
  },
  {
    icon: ShieldCheck,
    title: 'Absentee Asset & Rental Management',
    desc: 'We lease your property to vetted corporate tenants, oversee maintenance, handle utility/tax compliance, and provide quarterly reports.',
  },
];

export const OverseasPakistanisPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [country, setCountry] = useState('United Kingdom');
  const [whatsapp, setWhatsapp] = useState('');
  const [goal, setGoal] = useState('Acquire Luxury Home (DHA / Gulberg)');
  const [timezoneSlot, setTimezoneSlot] = useState('UK / Europe Evening (17:00 – 21:00 GMT)');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Global Diaspora Desk"
        title="Trusted Real Estate Solutions for Overseas Pakistanis"
        urduSubtitle="بیرونِ ملک مقیم پاکستانیوں کے لیے بااعتماد، شفاف اور مکمل قانونی رہنمائی۔"
        description="Whether you reside in the UK, UAE, Saudi Arabia, USA, Canada, or Europe, The Bid Masters protects your capital and executes every transaction with complete transparency."
        backgroundImage="/images/courtyard-residence.jpg"
      />

      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Diaspora Hub Regions */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              'United Kingdom',
              'United Arab Emirates',
              'Saudi Arabia',
              'United States',
              'Canada',
              'European Union',
            ].map((region) => (
              <div
                key={region}
                className="p-4 rounded-xl bg-white border border-[#061B3A]/10 text-center shadow-sm"
              >
                <Globe2 className="w-5 h-5 text-[#D9AA32] mx-auto mb-2" />
                <p className="text-xs font-bold text-[#061B3A]">{region}</p>
                <p className="text-[11px] text-[#102C55]/70 mt-0.5">Active Desk</p>
              </div>
            ))}
          </div>

          {/* 4 Core Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {OVERSEAS_PILLARS.map((item) => (
              <div
                key={item.title}
                className="p-7 rounded-xl bg-white border border-[#061B3A]/10 shadow-sm flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-lg bg-[#061B3A] text-[#D9AA32] flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif-luxury text-2xl font-bold text-[#061B3A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#102C55]/80 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Overseas Callback Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#061B3A] text-white rounded-2xl p-7 sm:p-10 shadow-xl">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D9AA32]">
                <Clock className="w-4 h-4" />
                <span>Time-Zone Aligned Advisory</span>
              </div>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold">
                Book a Private Diaspora Video Consultation
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Speak directly with a senior Lahore partner at a time convenient for your country. Receive verified listings, live pricing sheets, and legal checklists before committing a single rupee.
              </p>
              <p className="font-urdu text-lg text-[#E8C563]" dir="rtl">
                اعتماد، پیشہ ورانہ رہنمائی اور بہتر فیصلے۔
              </p>
            </div>

            <div className="lg:col-span-7 bg-white text-[#061B3A] rounded-xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#D9AA32] mx-auto" />
                  <h3 className="font-serif-luxury text-2xl font-bold">
                    Overseas Consultation Scheduled
                  </h3>
                  <p className="text-sm text-[#102C55]/80 max-w-md mx-auto">
                    Thank you, <strong>{name}</strong> ({country}). Our Overseas Desk Director will message you on WhatsApp (<strong>{whatsapp}</strong>) during your preferred window: <strong>{timezoneSlot}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-md bg-[#061B3A] text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Book Another Session
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Imran Siddiqui"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">
                        Country of Residence
                      </label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      >
                        <option>United Kingdom</option>
                        <option>United Arab Emirates</option>
                        <option>Saudi Arabia</option>
                        <option>United States</option>
                        <option>Canada</option>
                        <option>Europe / Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">
                        WhatsApp Number (with Country Code) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="+44 7... / +971 5..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">
                        Preferred Call Window
                      </label>
                      <select
                        value={timezoneSlot}
                        onChange={(e) => setTimezoneSlot(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      >
                        <option>UK / Europe Evening (17:00 – 21:00 GMT)</option>
                        <option>UAE / KSA Evening (18:00 – 22:00 GST)</option>
                        <option>USA / Canada Morning (09:00 – 13:00 EST)</option>
                        <option>Pakistan Business Hours (10:00 – 19:00 PKT)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Primary Objective</label>
                    <select
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                    >
                      <option>Acquire Luxury Home (DHA / Gulberg)</option>
                      <option>High-Yield Commercial Investment</option>
                      <option>Sell Existing Property in Pakistan</option>
                      <option>Manage &amp; Rent Out Family Property</option>
                      <option>Legal Verification / Title Audit</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-lg bg-[#D9AA32] hover:bg-[#c59622] text-[#061B3A] font-bold text-sm tracking-wide shadow-md transition-colors cursor-pointer"
                  >
                    Request Overseas Concierge Call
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
