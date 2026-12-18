import React, { useState } from 'react';
import { ChevronDown, Phone, ShieldCheck } from 'lucide-react';
import {
  BUSINESS_INFO,
  DENTAL_FAQS,
  DENTAL_PROCESS_STEPS,
  PageRoute,
  SALON_IMAGES,
} from '../data/salonData';
import { ResilientImage } from '../components/ResilientImage';
import { RevealSection } from '../components/RevealSection';

interface TeethCleaningPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

export const TeethCleaningPage: React.FC<TeethCleaningPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [temperament, setTemperament] = useState<'calm' | 'shy' | 'reactive'>('calm');
  const [tartarLevel, setTartarLevel] = useState<'mild' | 'moderate' | 'severe'>('mild');

  const getCandidacyResult = () => {
    if (temperament === 'reactive' || tartarLevel === 'severe') {
      return {
        status: 'Veterinary Dental Evaluation Recommended First',
        detail:
          'Pets showing severe tartar/gum inflammation or high stress during mouth handling are safest with a licensed veterinarian under monitored care. Feel free to call us to discuss gentle brushing maintenance afterward.',
        eligible: false,
      };
    }
    return {
      status: 'Strong Candidate for Non-Anesthetic Teeth Cleaning',
      detail:
        'Your companion is likely an ideal match for our calm, anesthesia-free hand scaling and polish session. Our technician always performs a gentle in-person oral check at arrival before beginning.',
      eligible: true,
    };
  };

  const candidacy = getCandidacyResult();

  return (
    <div className="bg-[#FAFAFA]">
      {/* Hero Split */}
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
                <span className="font-semibold text-[#D80076]">
                  Non-Anesthetic Teeth Cleaning
                </span>
              </div>

              <h1
                className="font-display font-semibold text-[#1E2B7B] leading-[1.12] tracking-tight"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)', textWrap: 'balance' }}
              >
                Gentle, anesthesia-free teeth cleaning for fresher breath and healthier gums.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Designed for routine preventive hygiene between veterinary checkups, our non-anesthetic dental care keeps your pet comfortably awake in warm towels while we hand-scale plaque and polish teeth smooth—zero sedation and zero recovery grogginess.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Non-Anesthetic Teeth Cleaning')}
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Schedule Dental Session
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
                src={SALON_IMAGES.heroDental}
                alt="Calm small dog wrapped in white towel receiving gentle non-anesthetic dental scaling"
                fallbackTitle="Non-Anesthetic Teeth Cleaning"
                priority
                className="w-full h-full rounded-2xl border border-slate-200"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Gentle Workflow */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-semibold text-[#D80076]">How a Session Works</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[#1E2B7B] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Four unhurried steps built around your dog’s comfort.
              </h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DENTAL_PROCESS_STEPS.map((item, idx) => (
              <RevealSection key={item.step} delayMs={idx * 65}>
                <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 h-full space-y-3">
                  <div className="text-xs font-semibold text-[#D80076] tabular-nums">
                    Step {item.step}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#1E2B7B]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Candidacy Checker */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-7 sm:p-10 space-y-8">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#D80076]">Interactive Candidacy Guide</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E2B7B]">
                Is non-anesthetic cleaning right for your pet?
              </h2>
              <p className="text-sm text-slate-600">
                Select your pet’s typical comfort level and current tartar buildup to preview our recommendation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-[#1E2B7B]">1. Handling Comfort</div>
                <div className="space-y-2">
                  {[
                    { id: 'calm', label: 'Calm or curious when paws/mouth are touched' },
                    { id: 'shy', label: 'Slightly shy at first, settles with gentle praise' },
                    { id: 'reactive', label: 'Snaps, panics, or strongly resists mouth handling' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTemperament(opt.id as 'calm' | 'shy' | 'reactive')}
                      className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer ${
                        temperament === opt.id
                          ? 'bg-[#D80076] border-[#D80076] text-white font-medium'
                          : 'bg-white border-slate-200 text-[#1E2B7B] hover:border-[#D80076]/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-[#1E2B7B]">2. Visible Tartar &amp; Gum State</div>
                <div className="space-y-2">
                  {[
                    { id: 'mild', label: 'Mild yellowing or light tartar near gumline' },
                    { id: 'moderate', label: 'Moderate visible buildup, gums look pink/healthy' },
                    { id: 'severe', label: 'Heavy calculus, bleeding gums, or loose teeth' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTartarLevel(opt.id as 'mild' | 'moderate' | 'severe')}
                      className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer ${
                        tartarLevel === opt.id
                          ? 'bg-[#1E2B7B] border-[#1E2B7B] text-white font-medium'
                          : 'bg-white border-slate-200 text-[#1E2B7B] hover:border-[#1E2B7B]/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1E2B7B]">
                  <ShieldCheck
                    className={`w-5 h-5 shrink-0 ${
                      candidacy.eligible ? 'text-[#D80076]' : 'text-amber-600'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{candidacy.status}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {candidacy.detail}
                </p>
              </div>

              {candidacy.eligible ? (
                <button
                  type="button"
                  onClick={() => onOpenBooking('Non-Anesthetic Teeth Cleaning')}
                  className="px-5 py-3 text-sm font-semibold text-white bg-[#D80076] hover:bg-[#B80064] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Request Dental Slot
                </button>
              ) : (
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="px-5 py-3 text-sm font-semibold text-white bg-[#1E2B7B] hover:bg-[#141B4D] rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-10">
            <p className="text-xs font-semibold text-[#D80076]">Common Questions</p>
            <h2 className="font-display text-3xl font-semibold text-[#1E2B7B]">
              Non-anesthetic dental care FAQ
            </h2>
          </div>

          <div className="space-y-3">
            {DENTAL_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-base font-semibold text-[#1E2B7B]">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D80076]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 animate-fade-slide-up">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
