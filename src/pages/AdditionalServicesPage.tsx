import React, { useState } from 'react';
import { Check, Clock, Phone, Plus } from 'lucide-react';
import {
  ADDITIONAL_SERVICES,
  BUSINESS_INFO,
  PageRoute,
  SALON_IMAGES,
} from '../data/salonData';
import { ResilientImage } from '../components/ResilientImage';
import { RevealSection } from '../components/RevealSection';

interface AdditionalServicesPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

type CategoryFilter = 'All' | 'Hygiene' | 'Coat Care' | 'Spa Finish';

export const AdditionalServicesPage: React.FC<AdditionalServicesPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const categories: CategoryFilter[] = ['All', 'Hygiene', 'Coat Care', 'Spa Finish'];

  const visibleServices =
    filter === 'All'
      ? ADDITIONAL_SERVICES
      : ADDITIONAL_SERVICES.filter((item) => item.category === filter);

  const toggleAddon = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBookSelected = () => {
    if (selectedIds.length === 0) {
      onOpenBooking('Additional Services / À La Carte Maintenance');
      return;
    }
    const names = ADDITIONAL_SERVICES.filter((s) => selectedIds.includes(s.id)).map((s) => s.name);
    onOpenBooking(`À La Carte: ${names.join(', ')}`);
  };

  return (
    <div className="bg-[#FAFAFA]">
      {/* Page Hero */}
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
                <span className="font-semibold text-[#D80076]">Additional Services</span>
              </div>

              <h1
                className="font-display font-semibold text-[#1E2B7B] leading-[1.12] tracking-tight"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)', textWrap: 'balance' }}
              >
                À la carte hygiene, restorative coat therapy, and finishing spa touches.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Keep nails smooth, ears clean, and seasonal shedding under control between full styling visits—or select custom add-ons below to pair with your next grooming appointment.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleBookSelected}
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book À La Carte Visit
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
                src={SALON_IMAGES.heroSpa}
                alt="Freshly bathed Bichon and Maltese resting on plush spa towels at City Pooch"
                fallbackTitle="Coat & Skin Spa Treatments"
                priority
                className="w-full h-full rounded-2xl border border-slate-200"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Interactive Selection Menu */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div className="space-y-1">
              <h2 className="font-display text-3xl font-semibold text-[#1E2B7B]">
                Build your custom care list
              </h2>
              <p className="text-sm text-slate-600">
                Select one or more maintenance treatments to include in your appointment request.
              </p>
            </div>

            {/* Category Segmented Filter */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start"
              role="group"
              aria-label="Filter additional services"
            >
              {categories.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#1E2B7B] text-white shadow-xs'
                        : 'text-[#1E2B7B] hover:bg-white/60'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleServices.map((service, idx) => {
              const isSelected = selectedIds.includes(service.id);
              return (
                <RevealSection key={service.id} delayMs={idx * 40}>
                  <article
                    className={`bg-white border rounded-2xl p-6 sm:p-7 flex flex-col justify-between h-full transition-colors ${
                      isSelected ? 'border-[#D80076] bg-[#D80076]/[0.02]' : 'border-slate-200'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                        <span className="font-semibold text-[#D80076]">{service.category}</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {service.duration}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1E2B7B]">
                        {service.name}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => toggleAddon(service.id)}
                        className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#D80076] text-white'
                            : 'bg-[#F3F4F6] text-[#1E2B7B] hover:bg-slate-200'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Added to Request</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Select Add-On</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenBooking(service.name)}
                        className="text-xs font-semibold text-[#1E2B7B] hover:text-[#D80076] cursor-pointer whitespace-nowrap"
                      >
                        Book standalone
                      </button>
                    </div>
                  </article>
                </RevealSection>
              );
            })}
          </div>

          {/* Selection Action Bar */}
          {selectedIds.length > 0 && (
            <div className="mt-8 bg-[#1E2B7B] text-white rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-slide-up">
              <div>
                <div className="text-sm font-semibold tabular-nums text-[#C4DC3A]">
                  {selectedIds.length} service{selectedIds.length > 1 ? 's' : ''} selected
                </div>
                <p className="text-xs text-slate-200 mt-0.5">
                  Send your selected treatments directly to our Coral Way booking desk.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="px-4 py-2.5 text-xs font-medium text-slate-200 hover:text-white cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={handleBookSelected}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Request Selected Services
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
