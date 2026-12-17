import { useState } from 'react';
import { ESTATE_METRICS, WEDDING_TRADITIONS, WHY_CHOOSE_ITEMS } from '../data/weddingData';
import type { PageRoute } from '../types/routing';
import { ResilientImage } from './ResilientImage';

interface OverviewAndTraditionsProps {
  onSelectTraditionForInquiry: (traditionName: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export function OverviewAndTraditions({
  onSelectTraditionForInquiry,
  onNavigate,
}: OverviewAndTraditionsProps) {
  const [activeTraditionId, setActiveTraditionId] = useState(WEDDING_TRADITIONS[0].id);
  const [activeDayIdx, setActiveDayIdx] = useState(0);

  const tradition =
    WEDDING_TRADITIONS.find((t) => t.id === activeTraditionId) ?? WEDDING_TRADITIONS[0];

  const handleTraditionChange = (id: string) => {
    setActiveTraditionId(id);
    setActiveDayIdx(0);
  };

  return (
    <>
      {/* Overview & Why Choose Rajvansh Cliff */}
      <section id="overview" className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#83611F] mb-2">
                Why Choose Rajvansh Cliff · Est. 1984
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.1]">
                India’s Iconic Multi-Hotel Cliffside Wedding Sanctuary
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-slate-700 leading-relaxed">
                Rising gracefully above South Goa’s serene Cabo de Rama coastline, Rajvansh Cliff
                brings together four distinct five-star hotels, a secluded cove beach, lush sea-view
                lawns, and a landmark pillarless convention arena—so every generation celebrates
                together inside one private gated estate.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'overview' })}
                className="mt-4 text-xs font-semibold text-[#83611F] border-b border-[#83611F] hover:text-[#0B1F3A] hover:border-[#0B1F3A] pb-0.5 cursor-pointer"
              >
                Explore Full Estate Story &amp; Awards
              </button>
            </div>
          </div>

          {/* 4 quantified estate metrics */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-[#E2E6EC] divide-y lg:divide-y-0 lg:divide-x divide-[#E2E6EC]">
            {ESTATE_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-7 ${idx % 2 === 1 ? 'pl-6 lg:pl-8' : 'pr-6'} ${idx > 0 ? 'lg:pl-8' : ''} lg:pr-8`}
              >
                <p className="font-display text-4xl md:text-5xl font-semibold text-[#0B1F3A] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-[#0B1F3A]">{metric.label}</p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{metric.detail}</p>
              </div>
            ))}
          </div>

          {/* 6 numbered differentiators — clean hairline ledger */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.number} className="border-t border-[#E2E6EC] pt-5">
                <p className="text-xs font-semibold text-[#83611F] tabular-nums">
                  {item.number}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wedding Traditions & Interactive 3-Day Multi-Day Itineraries */}
      <section id="traditions" className="py-20 lg:py-24 bg-[#F8F9FB] border-y border-[#E2E6EC]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#83611F] mb-2">
                Ceremonies &amp; Cultural Traditions
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.1]">
                Every Indian Ritual Honored With Precision
              </h2>
              <p className="mt-3 text-base text-slate-700 leading-relaxed">
                Select a tradition below to preview its setup, or open its complete multi-day guide page.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'traditions' })}
              className="px-5 py-2.5 border border-[#0B1F3A] text-xs font-semibold text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
            >
              View All 7 Traditions
            </button>
          </div>

          {/* Interactive tradition tabs */}
          <div
            role="tablist"
            aria-label="Wedding traditions"
            className="mt-9 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 border-b border-[#E2E6EC]"
          >
            {WEDDING_TRADITIONS.map((t) => {
              const active = t.id === tradition.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTraditionChange(t.id)}
                  className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 -mb-[9px] transition-colors cursor-pointer ${
                    active
                      ? 'border-[#0B1F3A] text-[#0B1F3A] bg-white'
                      : 'border-transparent text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  {t.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Active tradition panel — balanced 2-column stretch */}
          <div
            role="tabpanel"
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#E2E6EC]"
          >
            <div className="lg:col-span-5 min-h-[300px]">
              <ResilientImage
                src={tradition.image}
                alt={tradition.name}
                fallbackTitle={tradition.shortLabel}
                className="w-full h-full min-h-[320px]"
                imgClassName="object-cover object-center"
              />
            </div>

            <div className="lg:col-span-7 p-7 md:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs text-slate-600">
                  <span>{tradition.region}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{tradition.guestTypical}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{tradition.duration}</span>
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#0B1F3A]">
                  {tradition.name}
                </h3>
                <p className="mt-1 text-base italic font-display text-[#83611F]">
                  {tradition.tagline}
                </p>
                <p className="mt-4 text-sm md:text-base text-slate-700 leading-relaxed">
                  {tradition.description}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                  {tradition.keyElements.map((el) => (
                    <li key={el} className="pt-2 border-t border-[#F2F4F7] leading-snug">
                      {el}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sample day-by-day itinerary switcher */}
              <div className="mt-8 pt-6 border-t border-[#E2E6EC]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-sm font-semibold text-[#0B1F3A]">
                    Sample Celebration Flow
                  </h4>
                  <div className="flex items-center gap-1 bg-[#F2F4F7] p-1">
                    {tradition.itinerary.map((d, i) => (
                      <button
                        key={d.day}
                        type="button"
                        onClick={() => setActiveDayIdx(i)}
                        className={`px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          i === activeDayIdx
                            ? 'bg-white text-[#0B1F3A] border border-[#E2E6EC]'
                            : 'text-slate-600 hover:text-[#0B1F3A]'
                        }`}
                      >
                        {d.day}
                      </button>
                    ))}
                  </div>
                </div>

                {tradition.itinerary[activeDayIdx] && (
                  <div className="mt-4">
                    <p className="text-xs font-medium text-[#83611F] mb-3">
                      {tradition.itinerary[activeDayIdx].title}
                    </p>
                    <div className="divide-y divide-[#F2F4F7]">
                      {tradition.itinerary[activeDayIdx].events.map((ev) => (
                        <div
                          key={`${ev.time}-${ev.ritual}`}
                          className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                        >
                          <span className="sm:col-span-2 text-xs font-semibold text-[#0B1F3A] tabular-nums pt-0.5">
                            {ev.time}
                          </span>
                          <div className="sm:col-span-5">
                            <p className="font-medium text-[#0B1F3A]">{ev.ritual}</p>
                            <p className="text-xs text-slate-600">{ev.venue}</p>
                          </div>
                          <p className="sm:col-span-5 text-xs text-slate-600 leading-relaxed sm:text-right">
                            {ev.note}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'traditions', id: tradition.id })}
                    className="px-5 py-2.5 bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#122E54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open Full {tradition.shortLabel} Guide
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectTraditionForInquiry(tradition.name)}
                    className="px-5 py-2.5 border border-[#CBD2DC] text-[#0B1F3A] text-sm font-medium hover:border-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Customize This Ceremony
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
