import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { HERO_SLIDES, WEDDING_TRADITIONS } from '../data/weddingData';
import type { PageRoute } from '../types/routing';
import type { CurrencyCode } from '../types/wedding';

interface HeroAndQuickBarProps {
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  shortlistCount: number;
  savedInquiriesCount: number;
  onOpenShortlist: () => void;
  onOpenInquiries: () => void;
  onOpenTour: () => void;
  onQuickCheck: (payload: { date: string; guests: string; tradition: string }) => void;
  onPrimaryCta: () => void;
  onNavigate: (route: PageRoute) => void;
}

const JUMP_PAGES: { label: string; route: PageRoute }[] = [
  { label: 'Overview', route: { page: 'overview' } },
  { label: 'Traditions', route: { page: 'traditions' } },
  { label: 'Packages', route: { page: 'packages' } },
  { label: 'Estimator', route: { page: 'estimator' } },
  { label: 'Venues', route: { page: 'venues' } },
  { label: 'Dining', route: { page: 'dining' } },
  { label: 'Hotels', route: { page: 'hotels' } },
  { label: 'Spa & Club', route: { page: 'wellness' } },
  { label: 'Team', route: { page: 'team' } },
  { label: 'Gallery', route: { page: 'gallery' } },
  { label: 'Real Weddings', route: { page: 'real-weddings' } },
  { label: 'E-Brochures', route: { page: 'brochures' } },
  { label: 'Estate Map', route: { page: 'estate-map' } },
  { label: 'FAQ', route: { page: 'faq' } },
];

export function HeroAndQuickBar({
  currency,
  onCurrencyChange,
  shortlistCount,
  savedInquiriesCount,
  onOpenShortlist,
  onOpenInquiries,
  onOpenTour,
  onQuickCheck,
  onPrimaryCta,
  onNavigate,
}: HeroAndQuickBarProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('150–400 guests');
  const [tradition, setTradition] = useState(WEDDING_TRADITIONS[0].name);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[slideIdx];
  const minDate = '2026-12-20';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickCheck({ date, guests, tradition });
  };

  return (
    <div id="top">
      {/* Full-bleed hero showcase */}
      <section className="relative min-h-[600px] h-[84vh] max-h-[820px] w-full bg-[#071426] overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 w-full h-full object-cover ${slide.position} transition-opacity duration-700 ${
              idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        ))}

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#071426]/92 via-[#071426]/48 to-[#071426]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto h-full px-6 pt-28 pb-12 flex flex-col justify-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#DEC082] tracking-wide mb-3">
              {current.kicker}
            </p>
            <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.95rem)] font-semibold leading-[1.06] text-white tracking-tight">
              {current.headline}
            </h1>
            <p className="mt-4 text-base md:text-lg text-slate-200 leading-relaxed max-w-xl">
              {current.subhead}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onPrimaryCta}
                className="px-6 py-3 bg-[#C5A059] text-[#071426] text-sm font-semibold hover:bg-[#DEC082] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request Proposal
              </button>
              <button
                type="button"
                onClick={onOpenTour}
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#DEC082] border-b border-white/50 hover:border-[#DEC082] pb-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Explore Virtual Tour</span>
              </button>
            </div>
          </div>

          {/* Slide switcher */}
          <div className="mt-10 pt-5 border-t border-white/20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-slate-200 tabular-nums">
              <span>0{slideIdx + 1} / 0{HERO_SLIDES.length}</span>
              <span aria-hidden="true">·</span>
              <span>{current.venueLabel}</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIdx}
                    aria-label={`Show slide ${idx + 1}: ${s.venueLabel}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-0.5 transition-all cursor-pointer ${
                      idx === slideIdx ? 'w-10 bg-[#DEC082]' : 'w-5 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label="Previous wedding photo"
                  className="p-2 border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next wedding photo"
                  className="p-2 border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width 4-column Quick Availability Strip */}
      <section aria-label="Quick date availability check" className="bg-[#0B1F3A] text-white border-b border-[#1C4273]">
        <form
          onSubmit={handleSubmit}
          className="max-w-[1280px] mx-auto px-6 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
        >
          <label className="block">
            <span className="block text-xs text-slate-300 mb-1.5">Preferred Wedding Date</span>
            <input
              type="date"
              min={minDate}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full h-11 px-3 bg-[#122E54] border border-white/20 text-sm text-white tabular-nums focus:border-[#DEC082]"
            />
          </label>

          <label className="block">
            <span className="block text-xs text-slate-300 mb-1.5">Estimated Guests</span>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full h-11 px-3 bg-[#122E54] border border-white/20 text-sm text-white focus:border-[#DEC082]"
            >
              <option>Up to 50 guests</option>
              <option>50–150 guests</option>
              <option>150–400 guests</option>
              <option>400–1,000 guests</option>
              <option>1,000–8,000 guests</option>
            </select>
          </label>

          <label className="block">
            <span className="block text-xs text-slate-300 mb-1.5">Ceremony Style</span>
            <select
              value={tradition}
              onChange={(e) => setTradition(e.target.value)}
              className="w-full h-11 px-3 bg-[#122E54] border border-white/20 text-sm text-white focus:border-[#DEC082]"
            >
              {WEDDING_TRADITIONS.map((t) => (
                <option key={t.id} value={t.name}>
                  {t.name}
                </option>
              ))}
              <option value="Multi-Cultural / Fusion Wedding">Multi-Cultural / Fusion Wedding</option>
            </select>
          </label>

          <button
            type="submit"
            className="h-11 px-6 bg-white text-[#0B1F3A] text-sm font-semibold hover:bg-[#DEC082] hover:text-[#071426] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Check Availability
          </button>
        </form>
      </section>

      {/* Dedicated Sub-Pages Explorer Strip + Currency & Shortlist utilities */}
      <div className="bg-[#F8F9FB] border-b border-[#E2E6EC]">
        <div className="max-w-[1280px] mx-auto px-6 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <nav
            aria-label="Dedicated sections"
            className="flex items-center gap-4 overflow-x-auto no-scrollbar text-xs font-medium text-slate-700"
          >
            {JUMP_PAGES.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="whitespace-nowrap shrink-0 py-1 hover:text-[#83611F] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4 shrink-0 text-xs text-slate-700 border-t lg:border-t-0 border-[#E2E6EC] pt-2 lg:pt-0">
            <div className="flex items-center gap-1" role="group" aria-label="Display currency">
              {(['INR', 'USD', 'GBP'] as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onCurrencyChange(code)}
                  aria-pressed={currency === code}
                  className={`px-2 py-1 font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    currency === code
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  {code === 'INR' ? 'INR ₹' : code === 'USD' ? 'USD $' : 'GBP £'}
                </button>
              ))}
            </div>
            <span className="text-[#CBD2DC]" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={onOpenShortlist}
              className="font-medium text-[#0B1F3A] hover:text-[#83611F] whitespace-nowrap shrink-0 tabular-nums cursor-pointer"
            >
              Shortlist ({shortlistCount})
            </button>
            {savedInquiriesCount > 0 && (
              <>
                <span className="text-[#CBD2DC]" aria-hidden="true">|</span>
                <button
                  type="button"
                  onClick={onOpenInquiries}
                  className="font-medium text-[#83611F] hover:text-[#0B1F3A] whitespace-nowrap shrink-0 tabular-nums cursor-pointer"
                >
                  My Inquiries ({savedInquiriesCount})
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
