import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, ShieldCheck, Calculator, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { INVESTMENT_OPPORTUNITIES } from '../data/properties';

export const InvestmentPage: React.FC = () => {
  const [capitalCrore, setCapitalCrore] = useState(5);
  const [years, setYears] = useState(4);
  const [annualAppreciation, setAnnualAppreciation] = useState(16);
  const [annualYield, setAnnualYield] = useState(7.5);

  const projectedCapitalValue =
    capitalCrore * Math.pow(1 + annualAppreciation / 100, years);
  const cumulativeRent = capitalCrore * (annualYield / 100) * years;
  const totalProjected = projectedCapitalValue + cumulativeRent;

  return (
    <>
      <PageHeader
        eyebrow="Capital & Yield Advisory"
        title="Strategic Real Estate Investment"
        urduSubtitle="پاکستان کے مستحکم اور منافع بخش رئیل اسٹیٹ منصوبوں میں محفوظ سرمایہ کاری۔"
        description="Institutional-grade real estate consultancy focused on LDA/DHA-approved high-growth corridors, commercial rental cashflows, and risk-mitigated capital appreciation."
        backgroundImage="/images/aerial-development.jpg"
      />

      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Curated Opportunities */}
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9AA32]">
                Vetted Portfolios
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#061B3A]">
                High-Conviction Corridors
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
              {INVESTMENT_OPPORTUNITIES.map((opp) => (
                <div
                  key={opp.id}
                  className="rounded-xl overflow-hidden bg-white border border-[#061B3A]/10 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-52 bg-[#061B3A]">
                      <img
                        src={opp.image}
                        alt={opp.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061B3A]/85 via-transparent to-transparent" />
                      <div className="absolute top-3.5 left-3.5 flex gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#D9AA32] text-[#061B3A] text-[11px] font-bold uppercase">
                          {opp.sector}
                        </span>
                        {opp.ldaApproved && (
                          <span className="px-3 py-1 rounded-full bg-[#061B3A]/90 text-white text-[11px] font-semibold border border-[#D9AA32]/40">
                            Authority Approved
                          </span>
                        )}
                      </div>
                      <p className="absolute bottom-3.5 left-4 text-xs font-semibold text-[#E8C563]">
                        {opp.location}
                      </p>
                    </div>

                    <div className="p-6 space-y-4">
                      <h3 className="font-serif-luxury text-2xl font-bold text-[#061B3A]">
                        {opp.title}
                      </h3>
                      <p className="text-sm text-[#102C55]/80 leading-relaxed">
                        {opp.summary}
                      </p>

                      <div className="grid grid-cols-2 gap-3 p-3.5 rounded-lg bg-[#F5F7FA] text-xs">
                        <div>
                          <p className="text-[#102C55]/65">Min. Entry</p>
                          <p className="font-bold text-[#061B3A] mt-0.5">{opp.minimumTicket}</p>
                        </div>
                        <div>
                          <p className="text-[#102C55]/65">Target Horizon</p>
                          <p className="font-bold text-[#061B3A] mt-0.5">{opp.horizon}</p>
                        </div>
                        <div>
                          <p className="text-[#102C55]/65">Annual Yield</p>
                          <p className="font-bold text-[#D9AA32] mt-0.5">
                            {opp.expectedAnnualYield}
                          </p>
                        </div>
                        <div>
                          <p className="text-[#102C55]/65">Appreciation</p>
                          <p className="font-bold text-[#061B3A] mt-0.5">
                            {opp.capitalAppreciation}
                          </p>
                        </div>
                      </div>

                      <ul className="space-y-1.5 text-xs text-[#102C55]">
                        {opp.features.map((f) => (
                          <li key={f} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#D9AA32] shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <Link
                      to="/contact"
                      className="w-full py-3 rounded-md bg-[#061B3A] hover:bg-[#102C55] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>Request Investment Dossier</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D9AA32]" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Investment ROI Estimator */}
          <div className="rounded-2xl bg-[#061B3A] text-white p-7 sm:p-10 shadow-xl border border-[#D9AA32]/30">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D9AA32]">
                  <Calculator className="w-4 h-4" />
                  <span>Portfolio Return Estimator</span>
                </div>
                <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold">
                  Simulate Your Capital Growth &amp; Rental Cashflow
                </h2>
                <p className="text-sm text-white/75">
                  Adjust capital allocation, holding horizon, and projected asset performance for indicative planning before booking a tailored feasibility review.
                </p>

                <div className="space-y-4 pt-2">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span>Investment Capital</span>
                      <span className="text-[#D9AA32]">PKR {capitalCrore.toFixed(1)} Crore</span>
                    </div>
                    <input
                      type="range"
                      min={1.5}
                      max={30}
                      step={0.5}
                      value={capitalCrore}
                      onChange={(e) => setCapitalCrore(Number(e.target.value))}
                      className="w-full accent-[#D9AA32]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span>Holding Horizon</span>
                      <span className="text-[#D9AA32]">{years} Years</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={years}
                      onChange={(e) => setYears(Number(e.target.value))}
                      className="w-full accent-[#D9AA32]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span>Capital Growth / yr</span>
                        <span className="text-[#D9AA32]">{annualAppreciation}%</span>
                      </div>
                      <input
                        type="range"
                        min={8}
                        max={25}
                        step={1}
                        value={annualAppreciation}
                        onChange={(e) => setAnnualAppreciation(Number(e.target.value))}
                        className="w-full accent-[#D9AA32]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span>Rental Yield / yr</span>
                        <span className="text-[#D9AA32]">{annualYield}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={12}
                        step={0.5}
                        value={annualYield}
                        onChange={(e) => setAnnualYield(Number(e.target.value))}
                        className="w-full accent-[#D9AA32]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-[#102C55] border border-white/10">
                  <p className="text-xs text-white/70 uppercase tracking-wider">
                    Projected Asset Value
                  </p>
                  <p className="font-serif-luxury text-3xl font-bold text-white mt-2">
                    PKR {projectedCapitalValue.toFixed(2)} Cr
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#102C55] border border-white/10">
                  <p className="text-xs text-white/70 uppercase tracking-wider">
                    Cumulative Rental Income
                  </p>
                  <p className="font-serif-luxury text-3xl font-bold text-[#E8C563] mt-2">
                    PKR {cumulativeRent.toFixed(2)} Cr
                  </p>
                </div>
                <div className="sm:col-span-2 p-6 rounded-xl bg-gradient-to-r from-[#D9AA32] to-[#E8C563] text-[#061B3A] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider">
                      Total Indicative Return Over {years} Years
                    </p>
                    <p className="font-serif-luxury text-4xl font-bold mt-1">
                      PKR {totalProjected.toFixed(2)} Crore
                    </p>
                  </div>
                  <Link
                    to="/contact"
                    className="px-5 py-3 rounded-md bg-[#061B3A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#102C55]"
                  >
                    Build Custom Plan
                  </Link>
                </div>
                <div className="sm:col-span-2 flex items-center gap-2 text-xs text-white/65">
                  <ShieldCheck className="w-4 h-4 text-[#D9AA32] shrink-0" />
                  <span>
                    Indicative model only. Consult our senior analysts for project-specific FBR tax &amp; legal feasibility.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Due Diligence Assurance */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Zero Speculative Files',
                text: 'We prioritize possession-ready, NOC-approved developments and verified DHA/LDA/CDA titles.',
              },
              {
                icon: TrendingUp,
                title: 'Exit Liquidity Strategy',
                text: 'Every acquisition thesis includes clear 18-to-48 month exit channels and rental yield benchmarks.',
              },
              {
                icon: Calculator,
                title: 'Transparent Fee & Tax Guidance',
                text: 'Upfront clarity on filer/non-filer stamp duties, CVT, and capital gains regulations.',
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
    </>
  );
};
