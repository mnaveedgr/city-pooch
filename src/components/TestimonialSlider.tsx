import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/salonData';

export const TestimonialSlider: React.FC = () => {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  const active = TESTIMONIALS[index];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 lg:p-12">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-6 max-w-3xl">
          <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
            <Quote className="w-4 h-4 text-[#D80076]" aria-hidden="true" />
            <span className="font-semibold text-[#D80076]">{active.service}</span>
            <span aria-hidden="true">·</span>
            <span>{active.neighborhood}</span>
          </div>

          <blockquote
            key={active.id}
            className="animate-fade-slide-up font-display text-xl sm:text-2xl text-[#1E2B7B] leading-snug"
          >
            “{active.quote}”
          </blockquote>

          <div className="pt-1">
            <div className="text-sm font-semibold text-[#1E2B7B]">{active.author}</div>
            <div className="text-xs text-slate-500 mt-0.5">{active.petDetails}</div>
          </div>
        </div>

        <div className="flex lg:flex-col items-center lg:items-end justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous client story"
              className="w-11 h-11 rounded-lg border border-slate-200 hover:border-[#D80076] hover:bg-[#D80076] hover:text-white text-[#1E2B7B] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next client story"
              className="w-11 h-11 rounded-lg border border-slate-200 hover:border-[#D80076] hover:bg-[#D80076] hover:text-white text-[#1E2B7B] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
            <span>
              0{index + 1} / 0{TESTIMONIALS.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
