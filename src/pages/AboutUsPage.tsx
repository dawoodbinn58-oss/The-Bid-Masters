import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Compass, Users, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

export const AboutUsPage: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="Our Heritage & Ethos"
        title="About THE BID MASTERS"
        urduSubtitle="آپ کی پراپرٹی، آپ کا خواب، ہماری ذمہ داری۔"
        description="Headquartered in Lahore, Pakistan, The Bid Masters is a premier real estate advisory and brokerage built on institutional integrity, transparent valuation, and lifelong client trust."
        backgroundImage="/images/hero-estate.jpg"
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Mission & Story */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D9AA32]">
                Who We Are
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#061B3A] leading-tight">
                Raising the Standard of Real Estate Advisory in Pakistan
              </h2>
              <p className="text-base text-[#102C55]/85 leading-relaxed">
                Born in Lahore with an international outlook, <strong>THE BID MASTERS</strong> was founded to replace guesswork and fragmented brokerage with clear financial analysis, verified legal diligence, and white-glove execution.
              </p>
              <p className="text-base text-[#102C55]/85 leading-relaxed">
                From bespoke 1 &amp; 2 Kanal residences in DHA and Gulberg to commercial tower floors along Main Boulevard and CBD Punjab, we advise domestic families, corporate executives, and Overseas Pakistanis across the UK, UAE, USA, Saudi Arabia, and Europe.
              </p>
              <div className="p-5 rounded-xl bg-[#F5F7FA] border-r-4 border-[#D9AA32]" dir="rtl">
                <p className="font-urdu text-lg text-[#061B3A] font-bold">
                  اعتماد، پیشہ ورانہ رہنمائی اور بہتر فیصلے — یہی دی بِڈ ماسٹرز کی پہچان ہے۔
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-[#061B3A]/10">
                <img
                  src="/images/penthouse-interior.jpg"
                  alt="THE BID MASTERS Luxury Interior Standard"
                  className="w-full h-[420px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Uncompromising Due Diligence',
                desc: 'Every listing undergoes strict DHA, LDA, or CDA documentation verification before representation.',
              },
              {
                icon: Compass,
                title: 'Objective Market Intelligence',
                desc: 'We advise clients away from hype and toward liquid, fundamentally sound addresses.',
              },
              {
                icon: Users,
                title: 'Diaspora-First Transparency',
                desc: 'Live video inspections, clear fee schedules, and reliable post-sale asset stewardship.',
              },
              {
                icon: Award,
                title: 'Discretion & Excellence',
                desc: 'Private off-market access for discerning buyers, sellers, and family offices.',
              },
            ].map((val) => (
              <div
                key={val.title}
                className="p-6 rounded-xl bg-[#F5F7FA] border border-[#061B3A]/10 space-y-3"
              >
                <val.icon className="w-6 h-6 text-[#D9AA32]" />
                <h3 className="font-serif-luxury text-xl font-bold text-[#061B3A]">
                  {val.title}
                </h3>
                <p className="text-sm text-[#102C55]/80 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA Band */}
          <div className="p-8 sm:p-10 rounded-2xl bg-[#061B3A] text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9AA32]">
                Your Property. Our Priority.
              </p>
              <h3 className="font-serif-luxury text-3xl font-bold">
                Ready to Discuss Your Next Real Estate Move?
              </h3>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#D9AA32] hover:bg-[#c59622] text-[#061B3A] font-bold text-sm tracking-wide shrink-0"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
