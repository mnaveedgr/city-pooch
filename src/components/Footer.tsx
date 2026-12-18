import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, PageRoute } from '../data/salonData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  const go = (route: PageRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141B4D] text-slate-200 border-t border-[#1E2B7B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/15">
          {/* Salon Brand & Location */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => go('/')}
              aria-label="City Pooch Home"
              className="inline-flex items-center cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4DC3A]"
            >
              <img
                src="./assets/aistudio/3_d915875e.png"
                alt="City Pooch"
                className="h-11 w-auto object-contain"
              />
            </button>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Full-service dog and cat grooming, botanical coat treatments, and gentle non-anesthetic teeth cleaning in the heart of Coral Way, Miami.
            </p>
            <div className="space-y-2.5 pt-1 text-sm">
              <div className="flex items-start gap-2.5 text-slate-200">
                <MapPin className="w-4 h-4 text-[#C4DC3A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {BUSINESS_INFO.addressLine1}, {BUSINESS_INFO.addressLine2}
                </span>
              </div>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center gap-2.5 text-white hover:text-[#C4DC3A] transition-colors font-semibold tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C4DC3A] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="flex items-center gap-2.5 text-slate-200 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C4DC3A] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Pages Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#C4DC3A]">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go('/')}
                  className="text-slate-200 hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('/about')}
                  className="text-slate-200 hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('/services')}
                  className="text-slate-200 hover:text-white transition-colors cursor-pointer"
                >
                  All Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('/contact')}
                  className="text-slate-200 hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#C4DC3A]">Services</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go('/services/grooming')}
                  className="text-slate-200 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Grooming Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('/services/teeth-cleaning')}
                  className="text-slate-200 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Non-Anesthetic Teeth Cleaning
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('/services/additional')}
                  className="text-slate-200 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Additional Services
                </button>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Request Appointment
                </button>
              </li>
            </ul>
          </div>

          {/* Salon Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#C4DC3A]">Salon Hours</h3>
            <dl className="space-y-1.5 text-xs tabular-nums">
              {BUSINESS_INFO.hours.map((entry) => (
                <div key={entry.day} className="flex justify-between gap-4 py-0.5">
                  <dt className="text-slate-300">{entry.day}</dt>
                  <dd className={entry.open ? 'text-white font-medium' : 'text-slate-400'}>
                    {entry.time}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-300">
          <p>© {new Date().getFullYear()} City Pooch. 1686 Coral Way, Miami, FL 33145.</p>
          <p>Serving Coral Way · Coral Gables · Brickell · Coconut Grove</p>
        </div>
      </div>
    </footer>
  );
};
