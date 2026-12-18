import React from 'react';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { BUSINESS_INFO, PageRoute, SERVICE_PILLARS } from '../data/salonData';
import { ResilientImage } from '../components/ResilientImage';
import { RevealSection } from '../components/RevealSection';

interface ServicesHubPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

export const ServicesHubPage: React.FC<ServicesHubPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const go = (route: PageRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAFAFA]">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#D80076]">
              City Pooch Menu · Dogs &amp; Cats
            </p>
            <h1
              className="font-display font-semibold text-[#1E2B7B] leading-[1.12] tracking-tight"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
            >
              Complete grooming, non-anesthetic dental care, and à la carte maintenance.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Whether your companion needs a full breed-standard cut, gentle anesthesia-free tartar removal, or a quick nail and ear tidy, every appointment at 1686 Coral Way is tailored to coat type and comfort.
            </p>

            {/* Quick Sub-Page Jump Links */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => go('/services/grooming')}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Grooming Services
              </button>
              <button
                type="button"
                onClick={() => go('/services/teeth-cleaning')}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1E2B7B] hover:bg-[#141B4D] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Non-Anesthetic Teeth Cleaning
              </button>
              <button
                type="button"
                onClick={() => go('/services/additional')}
                className="px-4 py-2.5 text-sm font-semibold text-[#1E2B7B] bg-[#F3F4F6] hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Additional Services
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICE_PILLARS.map((pillar, idx) => (
            <RevealSection key={pillar.route} delayMs={idx * 70}>
              <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div
                  className={`lg:col-span-5 min-h-[280px] lg:min-h-[380px] ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <ResilientImage
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fallbackTitle={pillar.title}
                    className="w-full h-full"
                  />
                </div>

                <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-semibold text-[#D80076] tabular-nums">
                        {pillar.number}.
                      </span>
                      <span>{pillar.category}</span>
                    </div>

                    <h2 className="font-display text-3xl font-semibold text-[#1E2B7B]">
                      {pillar.title}
                    </h2>

                    <p className="text-base text-slate-600 leading-relaxed">
                      {pillar.summary}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {pillar.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check
                            className="w-4 h-4 text-[#D80076] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => go(pillar.route)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>View {pillar.title}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(pillar.title)}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1E2B7B] hover:bg-[#141B4D] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </article>
            </RevealSection>
          ))}

          {/* Direct Phone Callout */}
          <div className="bg-[#1E2B7B] text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-semibold text-white">
                Not sure which coat or dental service your pet needs?
              </h3>
              <p className="text-sm text-slate-200">
                Tell us your pet’s breed, coat condition, and age—we’ll recommend the gentlest option.
              </p>
            </div>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
