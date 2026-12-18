import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Phone, Play } from 'lucide-react';
import { BUSINESS_INFO, HERO_SLIDES, PageRoute } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

interface HeroSliderProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

const SLIDE_DURATION_MS = 6500;

export const HeroSlider: React.FC<HeroSliderProps> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || prefersReduced) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  const goTo = (index: number) => {
    setActiveIndex((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="City Pooch Featured Services Slider"
      className="relative w-full bg-[#141B4D] overflow-hidden"
    >
      {/* Background Slides Layer */}
      <div className="relative h-[560px] sm:h-[620px] lg:h-[680px] w-full">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <ResilientImage
                src={slide.image}
                alt={slide.imageAlt}
                priority={idx === 0}
                fallbackTitle={slide.headline}
                className="w-full h-full"
                imgClassName={`w-full h-full object-cover object-center ${
                  isActive ? 'animate-kenburns' : ''
                }`}
              />
              {/* Measured navy contrast scrim ensuring >= 4.5:1 legibility */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#0F153D]/92 via-[#141B4D]/68 to-[#141B4D]/25"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0F153D]/80 via-transparent to-[#0F153D]/25"
                aria-hidden="true"
              />
            </div>
          );
        })}

        {/* Foreground Content */}
        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between py-10 sm:py-14 lg:py-16">
          <div className="my-auto max-w-2xl">
            <div key={`copy-${currentSlide.id}`} className="animate-fade-slide-up space-y-5">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#C4DC3A]">
                {currentSlide.kicker}
              </p>

              <h1
                className="font-display font-semibold text-white leading-[1.1] tracking-tight"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                {currentSlide.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl">
                {currentSlide.subheadline}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate(currentSlide.ctaRoute)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-white bg-white/12 hover:bg-white/22 border border-white/30 backdrop-blur-xs rounded-lg transition-colors whitespace-nowrap tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone className="w-4 h-4 text-[#C4DC3A]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Slider Controls & Interactive Slide Tabs */}
          <div className="pt-6 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="grid grid-cols-3 gap-3 sm:gap-6 flex-1 max-w-2xl">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                const shortLabels = ['Grooming Salon', 'Teeth Cleaning', 'Coat & Skin Spa'];
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`View slide ${idx + 1}: ${shortLabels[idx]}`}
                    className="group text-left py-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <div className="flex items-center gap-2 text-xs font-medium mb-2">
                      <span className="tabular-nums text-[#C4DC3A]">0{idx + 1}</span>
                      <span
                        className={`truncate transition-colors ${
                          isActive
                            ? 'text-white font-semibold'
                            : 'text-white/70 group-hover:text-white'
                        }`}
                      >
                        {shortLabels[idx]}
                      </span>
                    </div>
                    <div className="h-0.5 w-full bg-white/25 overflow-hidden rounded-full">
                      {isActive ? (
                        <div
                          key={`bar-${activeIndex}-${isPaused}`}
                          className={`h-full bg-[#D80076] ${
                            isPaused ? 'w-full' : 'animate-progress-fill'
                          }`}
                        />
                      ) : (
                        <div className="h-full w-0 bg-white/40" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                className="w-10 h-10 rounded-lg border border-white/25 bg-white/12 hover:bg-[#D80076] hover:border-[#D80076] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                aria-label="Previous slide"
                className="w-10 h-10 rounded-lg border border-white/25 bg-white/12 hover:bg-[#D80076] hover:border-[#D80064] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                aria-label="Next slide"
                className="w-10 h-10 rounded-lg border border-white/25 bg-white/12 hover:bg-[#D80076] hover:border-[#D80064] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
