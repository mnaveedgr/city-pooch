import React, { useEffect, useState } from 'react';
import { CheckCircle2, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface BookingDrawerProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

const SERVICE_CHOICES = [
  'Full-Service Grooming (Dog)',
  'Bath & Brush Refresh',
  'Mini-Groom Tidy',
  'Feline Grooming Session (Cat)',
  'Non-Anesthetic Teeth Cleaning',
  'Full Groom + Non-Anesthetic Teeth Cleaning',
  'Additional Services / À La Carte Maintenance',
];

export const BookingDrawer: React.FC<BookingDrawerProps> = ({
  isOpen,
  initialService,
  onClose,
}) => {
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [petNameBreed, setPetNameBreed] = useState('');
  const [service, setService] = useState(initialService || SERVICE_CHOICES[0]);
  const [preferredDay, setPreferredDay] = useState('Tuesday (8 AM – 6 PM)');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!ownerName.trim() || !petNameBreed.trim()) {
      setErrorMsg('Please enter your name and your pet’s name and breed.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number so our Coral Way desk can confirm.');
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address or leave email blank.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl border-l border-slate-200 flex flex-col">
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4 sticky top-0 bg-white z-10">
          <div>
            <h2 id="booking-drawer-title" className="font-display text-xl font-semibold text-[#1E2B7B]">
              Request an Appointment
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              1686 Coral Way, Miami · {BUSINESS_INFO.phoneDisplay}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close appointment drawer"
            className="w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:text-[#1E2B7B] hover:bg-slate-50 inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex-1">
          {submitted ? (
            <div className="py-10 space-y-5 animate-fade-slide-up">
              <div className="w-12 h-12 rounded-full bg-[#D80076]/10 text-[#D80076] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-semibold text-[#1E2B7B]">
                  Request received for {petNameBreed}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thank you, {ownerName}. Our Coral Way reception team will call you at{' '}
                  <span className="font-medium text-[#1E2B7B] tabular-nums">{phone}</span> during salon hours to confirm your exact appointment time for{' '}
                  <span className="font-medium text-[#1E2B7B]">{service}</span>.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#F3F4F6] border border-slate-200 text-sm text-slate-700 space-y-1.5">
                <p className="font-semibold text-[#1E2B7B]">Need a same-day slot?</p>
                <p className="text-xs text-slate-600">
                  Call our salon desk directly Tuesday through Saturday.
                </p>
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#D80076] hover:underline pt-1 tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              <div>
                <label htmlFor="drawer-owner" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                  Pet Parent Name *
                </label>
                <input
                  id="drawer-owner"
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="e.g., Carolina Mendoza"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="drawer-phone" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="drawer-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(305) 555-0192"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                  />
                </div>
                <div>
                  <label htmlFor="drawer-email" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                    Email (Optional)
                  </label>
                  <input
                    id="drawer-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="drawer-pet" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                  Pet’s Name, Species &amp; Breed *
                </label>
                <input
                  id="drawer-pet"
                  type="text"
                  required
                  value={petNameBreed}
                  onChange={(e) => setPetNameBreed(e.target.value)}
                  placeholder="e.g., Mateo — Miniature Goldendoodle (25 lbs)"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                />
              </div>

              <div>
                <label htmlFor="drawer-service" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                  Requested Service
                </label>
                <select
                  id="drawer-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                >
                  {SERVICE_CHOICES.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                  {!SERVICE_CHOICES.includes(service) && (
                    <option value={service}>{service}</option>
                  )}
                </select>
              </div>

              <div>
                <label htmlFor="drawer-day" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                  Preferred Day
                </label>
                <select
                  id="drawer-day"
                  value={preferredDay}
                  onChange={(e) => setPreferredDay(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                >
                  <option>Tuesday (8 AM – 6 PM)</option>
                  <option>Wednesday (8 AM – 4 PM)</option>
                  <option>Thursday (8 AM – 6 PM)</option>
                  <option>Friday (8 AM – 4 PM)</option>
                  <option>Saturday (8 AM – 4 PM)</option>
                </select>
              </div>

              <div>
                <label htmlFor="drawer-notes" className="block text-xs font-semibold text-[#1E2B7B] mb-1.5">
                  Coat Notes or Special Requests
                </label>
                <textarea
                  id="drawer-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred coat length, sensitive skin, senior mobility notes, or add-on requests..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#D80076] focus:ring-1 focus:ring-[#D80076]"
                />
              </div>

              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer"
                >
                  Send Appointment Request
                </button>
                <p className="text-xs text-slate-500 text-center">
                  Prefer to speak directly? Call{' '}
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="font-semibold text-[#D80076] hover:underline tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
