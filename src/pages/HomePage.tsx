import React, { useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, MapPin, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  PageRoute,
  SALON_IMAGES,
  SERVICE_PILLARS,
} from '../data/salonData';
import { HeroSlider } from '../components/HeroSlider';
import { ResilientImage } from '../components/ResilientImage';
import { RevealSection } from '../components/RevealSection';
import { TestimonialSlider } from '../components/TestimonialSlider';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

const STUDIO_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Individual Grooming History Logs',
    summary:
      'Every visit is documented in your pet’s personal profile—blade lengths, scissor preferences, shampoo sensitivities, and comfort notes—so consistency never depends on guesswork.',
    detail: 'Recorded after every session for consistent styling across visits.',
    image: SALON_IMAGES.serviceStyling,
    imageAlt: 'Hand-scissored miniature poodle styled with consistent breed precision',
    route: '/services/grooming' as PageRoute,
  },
  {
    number: '02',
    title: 'Anesthesia-Free Dental Maintenance',
    summary:
      'Our gentle non-anesthetic teeth cleaning removes surface tartar and refreshes gums without sedation, ideal for dogs who benefit from regular preventive oral hygiene.',
    detail: '45–60 minute calm sessions with hand scaling and enzymatic polish.',
    image: SALON_IMAGES.heroDental,
    imageAlt: 'Gentle non-anesthetic teeth cleaning session at City Pooch',
    route: '/services/teeth-cleaning' as PageRoute,
  },
  {
    number: '03',
    title: 'Botanical Coat & Skin Treatments',
    summary:
      'Miami heat and humidity challenge sensitive skin. We pair high-quality natural shampoos, deep conditioners, and blueberry facials tailored to your pet’s coat texture.',
    detail: 'Hypoallergenic, oatmeal-aloe, and brightening formulas selected per coat.',
    image: SALON_IMAGES.heroSpa,
    imageAlt: 'Freshly bathed dogs wrapped in plush white towels after coat care',
    route: '/services/additional' as PageRoute,
  },
  {
    number: '04',
    title: 'Dedicated Quiet Cat Grooming',
    summary:
      'Cats require unhurried pacing and quiet acoustics. Our feline-experienced stylists work in calm windows to release mats, de-shed undercoats, and trim nails gently.',
    detail: 'Available for Persians, Maine Coons, Ragdolls, and domestic coats.',
    image: SALON_IMAGES.serviceCat,
    imageAlt: 'Calm long-haired Persian cat sitting gracefully in a quiet studio',
    route: '/services/grooming' as PageRoute,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenBooking }) => {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const currentSpotlight = STUDIO_HIGHLIGHTS[spotlightIndex];

  const goToPage = (route: PageRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1. Hero Slider */}
      <HeroSlider onNavigate={goToPage} onOpenBooking={onOpenBooking} />

      {/* 2. Quick Coral Way Salon Strip */}
      <section aria-label="Salon Quick Information" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            <div className="pt-2 sm:pt-0 sm:pr-4">
              <div className="text-xs font-medium text-slate-500">Coral Way Studio</div>
              <div className="text-sm font-semibold text-[#1E2B7B] mt-1">
                {BUSINESS_INFO.addressLine1}, {BUSINESS_INFO.addressLine2}
              </div>
            </div>
            <div className="pt-4 sm:pt-0 sm:pl-6 lg:pr-4">
              <div className="text-xs font-medium text-slate-500">Appointments &amp; Desk</div>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-block text-sm font-semibold text-[#D80076] hover:underline mt-1 tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
            <div className="pt-4 sm:pt-0 lg:pl-6 lg:pr-4">
              <div className="text-xs font-medium text-slate-500">Guests Welcome</div>
              <div className="text-sm font-semibold text-[#1E2B7B] mt-1">
                Dogs &amp; Cats · All Breeds &amp; Sizes
              </div>
            </div>
            <div className="pt-4 sm:pt-0 sm:pl-6">
              <div className="text-xs font-medium text-slate-500">Open Salon Hours</div>
              <div className="text-sm font-semibold text-[#1E2B7B] mt-1 tabular-nums">
                Tue–Sat · From 8:00 AM
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Services Architecture */}
      <section className="py-16 lg:py-24 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold text-[#D80076]">Our Core Services</p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-semibold text-[#1E2B7B] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Thoughtful grooming and preventive dental care under one roof.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => goToPage('/services')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#D80076] hover:text-[#B80064] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>View all services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {SERVICE_PILLARS.map((service, idx) => {
              const isLead = idx === 0;
              return (
                <RevealSection
                  key={service.route}
                  delayMs={idx * 75}
                  className={isLead ? 'lg:col-span-12' : 'lg:col-span-6'}
                >
                  <article
                    className={`group bg-white border border-slate-200 rounded-2xl overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-slate-300 hover:shadow-md h-full ${
                      isLead ? 'grid grid-cols-1 lg:grid-cols-12 items-stretch' : 'flex flex-col'
                    }`}
                  >
                    <div
                      className={
                        isLead
                          ? 'lg:col-span-6 min-h-[280px] lg:min-h-[380px] relative overflow-hidden'
                          : 'aspect-[4/3] w-full relative overflow-hidden'
                      }
                    >
                      <ResilientImage
                        src={service.image}
                        alt={service.imageAlt}
                        fallbackTitle={service.title}
                        className="w-full h-full"
                        imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div
                      className={`p-7 sm:p-9 flex flex-col justify-between ${
                        isLead ? 'lg:col-span-6' : 'flex-1'
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                          <span className="tabular-nums font-semibold text-[#D80076]">
                            {service.number}.
                          </span>
                          <span>{service.category}</span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E2B7B] tracking-tight">
                          {service.title}
                        </h3>

                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          {service.summary}
                        </p>

                        <ul className="space-y-2 pt-2">
                          {service.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                              <Check
                                className="w-4 h-4 text-[#D80076] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-7 mt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => goToPage(service.route)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E2B7B] hover:text-[#D80076] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Explore {service.title}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenBooking(service.title)}
                          className="px-4 py-2 text-xs font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Request Slot
                        </button>
                      </div>
                    </div>
                  </article>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Studio Craft Slider */}
      <section className="py-16 lg:py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-2.5">
                <p className="text-xs font-semibold text-[#D80076]">The City Pooch Standard</p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-semibold text-[#1E2B7B] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Why Coral Way pet parents trust our salon week after week.
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSpotlightIndex(
                      (i) => (i - 1 + STUDIO_HIGHLIGHTS.length) % STUDIO_HIGHLIGHTS.length
                    )
                  }
                  aria-label="Previous salon highlight"
                  className="w-11 h-11 rounded-lg border border-slate-200 hover:border-[#D80076] hover:bg-[#D80076] hover:text-white text-[#1E2B7B] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSpotlightIndex((i) => (i + 1) % STUDIO_HIGHLIGHTS.length)
                  }
                  aria-label="Next salon highlight"
                  className="w-11 h-11 rounded-lg border border-slate-200 hover:border-[#D80076] hover:bg-[#D80076] hover:text-white text-[#1E2B7B] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </RevealSection>

          {/* Interactive Selector Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {STUDIO_HIGHLIGHTS.map((item, idx) => {
              const active = idx === spotlightIndex;
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => setSpotlightIndex(idx)}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1E2B7B] border-[#1E2B7B] text-white'
                      : 'bg-[#F8FAFC] border-slate-200 text-[#1E2B7B] hover:border-[#D80076]/50'
                  }`}
                >
                  <div
                    className={`text-xs tabular-nums mb-1 font-semibold ${
                      active ? 'text-[#C4DC3A]' : 'text-[#D80076]'
                    }`}
                  >
                    {item.number}
                  </div>
                  <div className="text-sm font-semibold leading-snug">{item.title}</div>
                </button>
              );
            })}
          </div>

          {/* Active Slide Panel */}
          <div
            key={currentSpotlight.number}
            className="animate-fade-slide-up bg-[#F8FAFC] border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="text-xs font-semibold text-[#D80076] tabular-nums">
                  {currentSpotlight.number} · City Pooch Protocol
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E2B7B]">
                  {currentSpotlight.title}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                  {currentSpotlight.summary}
                </p>
                <p className="text-sm font-semibold text-[#1E2B7B] pt-1">
                  {currentSpotlight.detail}
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => goToPage(currentSpotlight.route)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Read Service Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goToPage('/about')}
                  className="text-sm font-semibold text-[#1E2B7B] hover:text-[#D80076] transition-colors cursor-pointer whitespace-nowrap"
                >
                  About our Miami studio
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 min-h-[280px] lg:min-h-[380px]">
              <ResilientImage
                src={currentSpotlight.image}
                alt={currentSpotlight.imageAlt}
                fallbackTitle={currentSpotlight.title}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Client Testimonials Slider */}
      <section className="py-16 lg:py-24 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <RevealSection>
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-semibold text-[#D80076]">Client Stories</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E2B7B] tracking-tight">
                Trusted by Miami pet parents.
              </h2>
            </div>
          </RevealSection>

          <RevealSection delayMs={60}>
            <TestimonialSlider />
          </RevealSection>
        </div>
      </section>

      {/* 6. Coral Way Call-to-Action Band */}
      <section className="py-16 lg:py-20 bg-[#1E2B7B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C4DC3A]">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>1686 Coral Way, Miami, FL 33145 · Minutes from Brickell &amp; Coral Gables</span>
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Ready to reserve your pet’s next grooming or dental visit?
              </h2>
              <p className="text-sm sm:text-base text-slate-200">
                Request an appointment online or call our Coral Way desk directly Tuesday through Saturday.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="px-6 py-3.5 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Book Appointment
              </button>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C4DC3A]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
