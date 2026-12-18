import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, PageRoute, SALON_IMAGES } from '../data/salonData';
import { ResilientImage } from '../components/ResilientImage';
import { RevealSection } from '../components/RevealSection';
import { TestimonialSlider } from '../components/TestimonialSlider';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

const STUDIO_GALLERY = [
  {
    src: SALON_IMAGES.aboutStudio,
    alt: 'City Pooch reception lounge on Coral Way Miami',
    caption: '01. Our sunlit Coral Way reception lounge welcoming dogs and cats by appointment.',
  },
  {
    src: SALON_IMAGES.heroGrooming,
    alt: 'Open modern grooming floor at City Pooch',
    caption: '02. Spacious, bright styling stations designed for calm one-on-one attention.',
  },
  {
    src: SALON_IMAGES.heroDental,
    alt: 'Gentle non-anesthetic dental care space',
    caption: '03. Quiet wellness corner dedicated to gentle non-anesthetic teeth cleaning.',
  },
  {
    src: SALON_IMAGES.heroSpa,
    alt: 'Freshly bathed dogs resting on white spa towels',
    caption: '04. Botanical bath and plush towel wrap finishing area.',
  },
];

const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'Personalized Grooming Logs',
    description:
      'We keep detailed care notes for every dog and cat—blade numbers, scissor silhouettes, coat sensitivities, and temperament cues—ensuring consistent comfort on every return visit.',
  },
  {
    number: '02',
    title: 'Unhurried, Calm Handling',
    description:
      'We believe great grooming happens without rushing. Pets are greeted warmly, paired with gentle handlers, and given attentive breaks whenever senior joints or nervous pups need a pause.',
  },
  {
    number: '03',
    title: 'Coat-First Botanical Formulas',
    description:
      'South Florida’s sun and humidity demand thoughtful skin care. We use high-quality specialty shampoos and conditioners selected specifically for curl retention, shedding control, or sensitive skin.',
  },
  {
    number: '04',
    title: 'Dogs & Cats of Every Size',
    description:
      'From tiny Toy Poodles and Persian cats to gentle giant breeds, our team adapts table ergonomics, drying airflow, and styling tools to fit each companion safely.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenBooking }) => {
  const [galleryIdx, setGalleryIdx] = useState(0);

  return (
    <div className="bg-[#FAFAFA]">
      {/* Page Hero Split */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold text-[#D80076]">
                About City Pooch · 1686 Coral Way, Miami
              </p>
              <h1
                className="font-display font-semibold text-[#1E2B7B] leading-[1.12] tracking-tight"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)', textWrap: 'balance' }}
              >
                A Coral Way neighborhood salon built around gentle, consistent pet care.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                City Pooch is a full-service pet grooming salon and non-anesthetic dental care studio serving Coral Way, Coral Gables, Brickell, and Coconut Grove. We cater to dogs and cats of all breeds and sizes with an emphasis on calm handling, healthy coats, and attentive craftsmanship.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book a Visit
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

            <div className="lg:col-span-6 min-h-[320px] lg:min-h-[440px]">
              <ResilientImage
                src={SALON_IMAGES.aboutStudio}
                alt="City Pooch Coral Way reception desk and welcoming Cavalier King Charles Spaniel"
                fallbackTitle="City Pooch Coral Way"
                priority
                className="w-full h-full rounded-2xl border border-slate-200"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-semibold text-[#D80076]">How We Work</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[#1E2B7B] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Quiet care, technical scissoring, and honest guidance.
              </h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <RevealSection key={pillar.number} delayMs={idx * 60}>
                <div className="bg-white border border-slate-200 rounded-2xl p-8 h-full space-y-3">
                  <div className="text-xs font-semibold text-[#D80076] tabular-nums">
                    {pillar.number}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#1E2B7B]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Studio Photo Slider */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#D80076]">Inside 1686 Coral Way</p>
              <h2 className="font-display text-3xl font-semibold text-[#1E2B7B]">
                Tour our Miami salon
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setGalleryIdx((i) => (i - 1 + STUDIO_GALLERY.length) % STUDIO_GALLERY.length)
                }
                aria-label="Previous studio photo"
                className="w-11 h-11 rounded-lg border border-slate-200 hover:border-[#D80076] hover:bg-[#D80076] hover:text-white text-[#1E2B7B] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setGalleryIdx((i) => (i + 1) % STUDIO_GALLERY.length)}
                aria-label="Next studio photo"
                className="w-11 h-11 rounded-lg border border-slate-200 hover:border-[#D80076] hover:bg-[#D80076] hover:text-white text-[#1E2B7B] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl overflow-hidden">
            <div className="aspect-[16/9] max-h-[520px] w-full relative overflow-hidden">
              <ResilientImage
                key={STUDIO_GALLERY[galleryIdx].src}
                src={STUDIO_GALLERY[galleryIdx].src}
                alt={STUDIO_GALLERY[galleryIdx].alt}
                fallbackTitle="City Pooch Salon"
                className="w-full h-full animate-fade-slide-up"
              />
            </div>
            <div className="px-6 py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm font-medium text-[#1E2B7B]">
                {STUDIO_GALLERY[galleryIdx].caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                {STUDIO_GALLERY.map((item, idx) => (
                  <button
                    key={item.caption}
                    type="button"
                    onClick={() => setGalleryIdx(idx)}
                    aria-label={`Select studio image ${idx + 1}`}
                    className={`px-2.5 py-1 rounded text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                      idx === galleryIdx
                        ? 'bg-[#D80076] text-white'
                        : 'bg-slate-100 text-[#1E2B7B] hover:bg-slate-200'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials & Next Step */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <TestimonialSlider />

          <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <MapPin className="w-4 h-4 text-[#D80076]" aria-hidden="true" />
                <span>1686 Coral Way, Miami, FL 33145</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#1E2B7B]">
                Explore our grooming, dental, and spa services
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onNavigate('/services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('/contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-3 text-sm font-semibold text-white bg-[#1E2B7B] hover:bg-[#141B4D] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Visit &amp; Contact
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
