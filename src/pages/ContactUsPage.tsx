import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Globe2, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

export const ContactUsPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('Buy Luxury Property');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Private Advisory Desk"
        title="Contact THE BID MASTERS"
        urduSubtitle="ہماری ٹیم آپ کی پراپرٹی سے متعلق ہر سوال اور مشاورت کے لیے حاضر ہے۔"
        description="Visit our Lahore advisory office or connect remotely from anywhere in the world. Expect prompt, senior-level guidance."
        backgroundImage="/images/commercial-plaza.jpg"
      />

      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Info Panel */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-7 rounded-2xl bg-[#061B3A] text-white space-y-6 shadow-xl">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9AA32]">
                    Lahore Headquarters
                  </span>
                  <h2 className="font-serif-luxury text-3xl font-bold mt-1">
                    THE BID MASTERS
                  </h2>
                  <p className="text-sm text-white/75 mt-1">
                    Your Property. Our Priority.
                  </p>
                </div>

                <div className="space-y-4 text-sm text-white/85 pt-2 border-t border-white/10">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#D9AA32] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Lahore Advisory Office</p>
                      <p className="text-white/75">
                        Main Boulevard, Gulberg III &amp; DHA Phase 6 Commercial Hub, Lahore, Pakistan
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#D9AA32] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Direct Advisory Line</p>
                      <a href="tel:+9242111243627" className="text-white/75 hover:text-[#D9AA32]">
                        +92 42 111 243 627
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#D9AA32] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Official Email</p>
                      <a
                        href="mailto:advisory@thebidmasters.pk"
                        className="text-white/75 hover:text-[#D9AA32]"
                      >
                        advisory@thebidmasters.pk
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe2 className="w-5 h-5 text-[#D9AA32] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Overseas Desk</p>
                      <p className="text-white/75">
                        Dedicated advisors for UK, UAE, USA, KSA, Canada &amp; Europe
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#D9AA32] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Consultation Hours</p>
                      <p className="text-white/75">
                        Monday – Saturday: 10:00 AM – 8:00 PM PKT (Overseas calls by appointment 24/7)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <div className="lg:col-span-7 bg-white p-7 sm:p-10 rounded-2xl border border-[#061B3A]/10 shadow-md">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-14 h-14 text-[#D9AA32] mx-auto" />
                  <h3 className="font-serif-luxury text-3xl font-bold text-[#061B3A]">
                    Thank You for Reaching Out
                  </h3>
                  <p className="text-sm text-[#102C55]/80 max-w-md mx-auto">
                    Your inquiry for <strong>{department}</strong> has been assigned to a senior advisor at THE BID MASTERS. We will contact you shortly at <strong>{phone || email}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-md bg-[#061B3A] text-white text-sm font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9AA32]">
                      Direct Inquiry
                    </span>
                    <h2 className="font-serif-luxury text-3xl font-bold text-[#061B3A] mt-1">
                      Schedule a Consultation
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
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
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+92 300 ... / International"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Advisory Department
                      </label>
                      <select
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                      >
                        <option>Buy Luxury Property</option>
                        <option>Sell Property / Request Valuation</option>
                        <option>Rent Property / Corporate Lease</option>
                        <option>Real Estate Investment Consultancy</option>
                        <option>Overseas Pakistani Desk</option>
                        <option>Property Management &amp; Guidance</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                      Your Requirements *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us your preferred location (e.g., DHA Phase 6, Gulberg), budget, or property details..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] border border-[#061B3A]/15 text-sm focus:outline-none focus:border-[#D9AA32]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-lg bg-[#D9AA32] hover:bg-[#c59622] text-[#061B3A] font-bold text-sm tracking-wide shadow-md transition-colors cursor-pointer"
                  >
                    Send Inquiry to THE BID MASTERS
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
