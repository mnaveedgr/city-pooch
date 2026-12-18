import React, { useState } from 'react';
import { ArrowRight, Check, Clock, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  COAT_SIZE_ESTIMATES,
  GROOMING_PACKAGES,
  PageRoute,
  SALON_IMAGES,
} from '../data/salonData';
import { ResilientImage } from '../components/ResilientImage';
import { RevealSection } from '../components/RevealSection';

interface GroomingServicesPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

export const GroomingServicesPage: React.FC<GroomingServicesPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [selectedSizeId, setSelectedSizeId] = useState(COAT_SIZE_ESTIMATES[1].id);
  const activeSize =
    COAT_SIZE_ESTIMATES.find((s) => s.id === selectedSizeId) || COAT_SIZE_ESTIMATES[0];

  return (
    <div className="bg-[#FAFAFA]">
      {/* Page Header Split */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="hover:text-[#D80076] cursor-pointer"
                >
                  Services
                </button>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-[#D80076]">Grooming Services</span>
              </div>

              <h1
                className="font-display font-semibold text-[#1E2B7B] leading-[1.12] tracking-tight"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)', textWrap: 'balance' }}
              >
                Tailored grooming for dogs and cats of every breed and coat.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                From crisp breed-standard trims and hand-scissored Teddy Bear silhouettes to creative mixed-breed styling and gentle feline sessions, City Pooch documents every coat detail in your pet’s personal grooming log.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Full-Service Grooming (Dog)')}
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book Grooming Appointment
                </button>
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#1E2B7B] border border-slate-300 hover:border-[#D80076] rounded-lg transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D80076]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[300px] lg:min-h-[420px]">
              <ResilientImage
                src={SALON_IMAGES.serviceStyling}
                alt="Hand-scissored miniature poodle portrait at City Pooch Miami"
                fallbackTitle="Breed-Specific & Custom Styling"
                priority
                className="w-full h-full rounded-2xl border border-slate-200"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Size & Time Estimator */}
      <section className="py-14 lg:py-20 bg-[#F3F4F6] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-8">
            <p className="text-xs font-semibold text-[#D80076]">Session Planner</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E2B7B]">
              Estimate session time by coat size &amp; species
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Pet Size Selector">
            {COAT_SIZE_ESTIMATES.map((size) => {
              const active = size.id === selectedSizeId;
              return (
                <button
                  key={size.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSizeId(size.id)}
                  className={`px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#D80076] border-[#D80076] text-white'
                      : 'bg-white border-slate-200 text-[#1E2B7B] hover:border-[#D80076]/50'
                  }`}
                >
                  {size.label}
                </button>
              );
            })}
          </div>

          <div
            key={activeSize.id}
            className="animate-fade-slide-up bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5 space-y-2">
              <div className="text-xs font-semibold text-[#D80076]">Common Companions</div>
              <h3 className="font-display text-2xl font-semibold text-[#1E2B7B]">
                {activeSize.label}
              </h3>
              <p className="text-sm text-slate-600">{activeSize.breeds}</p>
              <p className="text-xs text-slate-500 pt-1 leading-relaxed">{activeSize.careNote}</p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
                <div className="text-xs font-medium text-slate-500">Full-Service Groom</div>
                <div className="flex items-center gap-1.5 text-base font-semibold text-[#1E2B7B] tabular-nums">
                  <Clock className="w-4 h-4 text-[#D80076]" aria-hidden="true" />
                  <span>{activeSize.fullGroomTime}</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
                <div className="text-xs font-medium text-slate-500">Bath &amp; Brush</div>
                <div className="flex items-center gap-1.5 text-base font-semibold text-[#1E2B7B] tabular-nums">
                  <Clock className="w-4 h-4 text-[#D80076]" aria-hidden="true" />
                  <span>{activeSize.bathBrushTime}</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
                <div className="text-xs font-medium text-slate-500">Mini-Groom Tidy</div>
                <div className="flex items-center gap-1.5 text-base font-semibold text-[#1E2B7B] tabular-nums">
                  <Clock className="w-4 h-4 text-[#D80076]" aria-hidden="true" />
                  <span>{activeSize.miniGroomTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Grooming Packages */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-semibold text-[#D80076]">Grooming Menu</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E2B7B]">
                Four structured grooming packages
              </h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {GROOMING_PACKAGES.map((pkg, idx) => (
              <RevealSection key={pkg.id} delayMs={idx * 60}>
                <article className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs font-semibold text-[#D80076] tabular-nums">
                        0{idx + 1}. {pkg.subtitle}
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#1E2B7B] mt-1">
                        {pkg.name}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {pkg.description}
                    </p>

                    <ul className="space-y-2.5 pt-2 border-t border-slate-100">
                      {pkg.includes.map((step) => (
                        <li key={step} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check
                            className="w-4 h-4 text-[#D80076] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 space-y-4">
                    <p className="text-xs text-slate-500">
                      <span className="font-semibold text-[#1E2B7B]">Best for:</span>{' '}
                      {pkg.recommendedFor}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(pkg.name)}
                      className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer"
                    >
                      Request {pkg.name}
                    </button>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>

          {/* Feline Spotlight & Cross-Link */}
          <div className="mt-12 bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 min-h-[260px]">
              <ResilientImage
                src={SALON_IMAGES.serviceCat}
                alt="Silky silver shaded Persian cat groomed calmly at City Pooch"
                fallbackTitle="Gentle Cat Grooming"
                className="w-full h-full"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-4">
              <p className="text-xs font-semibold text-[#D80076]">Pair With Hygiene &amp; Dental</p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E2B7B]">
                Complete your pet’s visit with Non-Anesthetic Teeth Cleaning or Spa Add-Ons.
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Many Coral Way clients combine a Bath &amp; Brush or Full Groom with anesthesia-free dental scaling, blueberry facials, or deep de-shedding treatments in one smooth appointment.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('/services/teeth-cleaning');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#D80076] hover:text-[#B80064] cursor-pointer"
                >
                  <span>Explore Non-Anesthetic Teeth Cleaning</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('/services/additional');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E2B7B] hover:text-[#D80076] cursor-pointer"
                >
                  <span>Browse Additional Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
