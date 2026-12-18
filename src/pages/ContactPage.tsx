import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [petDetails, setPetDetails] = useState('');
  const [topic, setTopic] = useState('Full-Service Grooming');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim() || !petDetails.trim()) {
      setError('Please include your name and your pet’s breed or species.');
      return;
    }
    if (digits.length < 10) {
      setError('Please provide a valid 10-digit phone number.');
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="bg-[#FAFAFA]">
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#D80076]">
              Visit or Call City Pooch
            </p>
            <h1
              className="font-display font-semibold text-[#1E2B7B] leading-[1.12] tracking-tight"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)', textWrap: 'balance' }}
            >
              1686 Coral Way, Miami — welcoming pets Tuesday through Saturday.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Call us directly at{' '}
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="font-semibold text-[#D80076] hover:underline tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>{' '}
              or send an appointment request below. We happily serve Coral Way, Coral Gables, Brickell, Coconut Grove, and nearby Miami neighborhoods.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details + Form */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Address, Phone, Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 space-y-6">
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#1E2B7B]">
                  Salon Information
                </h2>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D80076] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Address</div>
                    <div className="text-base font-medium text-[#1E2B7B] mt-0.5">
                      {BUSINESS_INFO.addressLine1}
                      <br />
                      {BUSINESS_INFO.addressLine2}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D80076] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Phone</div>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneRaw}`}
                      className="text-base font-semibold text-[#D80076] hover:underline mt-0.5 inline-block tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D80076] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Email</div>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-base font-medium text-[#1E2B7B] hover:text-[#D80076] mt-0.5 inline-block"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1E2B7B]">
                  <Clock className="w-4 h-4 text-[#D80076]" aria-hidden="true" />
                  <span>Salon Hours</span>
                </div>
                <dl className="divide-y divide-slate-100 text-sm tabular-nums">
                  {BUSINESS_INFO.hours.map((row) => (
                    <div key={row.day} className="py-2 flex items-center justify-between gap-4">
                      <dt className="text-slate-600">{row.day}</dt>
                      <dd className={row.open ? 'font-medium text-[#1E2B7B]' : 'text-slate-400'}>
                        {row.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="bg-[#F3F4F6] border border-slate-200 rounded-2xl p-6 space-y-2">
              <h3 className="font-display text-lg font-semibold text-[#1E2B7B]">
                Getting Here on Coral Way
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Located right along SW 22nd Street (Coral Way) between SW 16th and 17th Avenues, just a short drive from Brickell, Shenandoah, Coral Gables, and Coconut Grove.
              </p>
            </div>
          </div>

          {/* Right Column: Contact / Appointment Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-7 sm:p-10">
            {sent ? (
              <div className="py-12 space-y-5 animate-fade-slide-up">
                <div className="w-12 h-12 rounded-full bg-[#D80076]/10 text-[#D80076] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E2B7B]">
                    Message received for {petDetails}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
                    Thank you, {name}. Our Coral Way front desk will reach out to{' '}
                    <span className="font-semibold text-[#1E2B7B] tabular-nums">{phone}</span>{' '}
                    during salon hours to confirm availability for <span className="font-semibold text-[#1E2B7B]">{topic}</span>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="space-y-1">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E2B7B]">
                    Send a message or booking request
                  </h2>
                  <p className="text-sm text-slate-600">
                    Tell us about your dog or cat and the service you’re looking for.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-800"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(305) 555-0192"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-pet" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                      Pet’s Name &amp; Breed *
                    </label>
                    <input
                      id="contact-pet"
                      type="text"
                      required
                      value={petDetails}
                      onChange={(e) => setPetDetails(e.target.value)}
                      placeholder="e.g., Lola — Maltese"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                    Service Interest
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                  >
                    <option>Full-Service Grooming</option>
                    <option>Bath &amp; Brush / Mini-Groom</option>
                    <option>Feline Grooming</option>
                    <option>Non-Anesthetic Teeth Cleaning</option>
                    <option>Additional Services (Nails, De-Matting, Spa)</option>
                    <option>General Question</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                    Preferred Days &amp; Notes
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share preferred appointment days, coat notes, or questions for our stylists..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer"
                >
                  Submit Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
