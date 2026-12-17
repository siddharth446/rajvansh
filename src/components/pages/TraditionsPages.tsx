import { Check } from 'lucide-react';
import { WEDDING_TRADITIONS } from '../../data/weddingData';
import type { PageRoute } from '../../types/routing';
import type { WeddingTradition } from '../../types/wedding';
import { ResilientImage } from '../ResilientImage';
import { SubPageShell } from './SubPageShell';

export function TraditionsListPage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'Wedding Traditions' }]}
      eyebrow="Ceremonies & Cultural Specializations"
      title="Seven Indian & Coastal Wedding Traditions"
      subtitle="Every ritual honored with authentic regional kitchens, auspicious timing coordination, and seamless venue staging. Select any tradition for its complete multi-day schedule."
      onNavigate={onNavigate}
      action={{
        label: 'Customize Multi-Cultural Wedding',
        onClick: () => onNavigate({ page: 'inquiry' }),
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14 space-y-8">
        {WEDDING_TRADITIONS.map((t, idx) => (
          <article
            key={t.id}
            className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E6EC] bg-white items-stretch"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'traditions', id: t.id })}
              className={`lg:col-span-5 min-h-[260px] overflow-hidden cursor-pointer ${
                idx % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <ResilientImage
                src={t.image}
                alt={t.name}
                fallbackTitle={t.shortLabel}
                className="w-full h-full min-h-[280px]"
                imgClassName="object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
            </button>
            <div className="lg:col-span-7 p-7 md:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#83611F] font-medium">
                  {t.region} · {t.guestTypical} · {t.duration}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#0B1F3A]">
                  {t.name}
                </h2>
                <p className="mt-1 font-display text-lg italic text-slate-600">{t.tagline}</p>
                <p className="mt-3 text-sm md:text-base text-slate-700 leading-relaxed">
                  {t.description}
                </p>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                  {t.keyElements.map((el) => (
                    <li key={el} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#83611F] shrink-0 mt-0.5" />
                      <span>{el}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-5 border-t border-[#E2E6EC] flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'traditions', id: t.id })}
                  className="px-5 py-2.5 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] cursor-pointer"
                >
                  Open Complete Multi-Day Guide
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </SubPageShell>
  );
}

export function TraditionDetailPage({
  tradition,
  onNavigate,
  onCustomize,
}: {
  tradition: WeddingTradition;
  onNavigate: (route: PageRoute) => void;
  onCustomize: (name: string) => void;
}) {
  const others = WEDDING_TRADITIONS.filter((t) => t.id !== tradition.id).slice(0, 3);

  return (
    <SubPageShell
      breadcrumbs={[
        { label: 'Home', route: { page: 'home' } },
        { label: 'Traditions', route: { page: 'traditions' } },
        { label: tradition.shortLabel },
      ]}
      eyebrow={`${tradition.region} · ${tradition.guestTypical} · ${tradition.duration}`}
      title={tradition.name}
      subtitle={tradition.tagline}
      onNavigate={onNavigate}
      action={{
        label: `Plan ${tradition.shortLabel} Wedding`,
        onClick: () => onCustomize(tradition.name),
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 min-h-[320px]">
            <ResilientImage
              src={tradition.image}
              alt={tradition.name}
              fallbackTitle={tradition.shortLabel}
              className="w-full h-full min-h-[340px]"
            />
          </div>
          <div className="lg:col-span-6 bg-[#F8F9FB] border border-[#E2E6EC] p-7 md:p-9 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
                Ceremonial Highlights &amp; Estate Readiness
              </h2>
              <p className="mt-3 text-sm md:text-base text-slate-700 leading-relaxed">
                {tradition.description}
              </p>
              <ul className="mt-6 space-y-3">
                {tradition.keyElements.map((el) => (
                  <li key={el} className="flex items-start gap-2.5 text-sm text-slate-800">
                    <Check className="w-4 h-4 text-[#83611F] shrink-0 mt-0.5" />
                    <span>{el}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-7 pt-5 border-t border-[#E2E6EC] flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onCustomize(tradition.name)}
                className="px-5 py-2.5 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] cursor-pointer"
              >
                Request Custom Proposal
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'dining' })}
                className="px-5 py-2.5 border border-[#CBD2DC] bg-white text-[#0B1F3A] text-xs font-semibold hover:border-[#0B1F3A] cursor-pointer"
              >
                Explore Regional Kitchens
              </button>
            </div>
          </div>
        </div>

        {/* Complete day-by-day master timeline */}
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0B1F3A]">
            Complete Multi-Day Celebration Timeline
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Indicative flow tailored around auspicious muhurthams, tide charts, and guest energy.
          </p>
          <div className="mt-8 space-y-6">
            {tradition.itinerary.map((day) => (
              <div key={day.day} className="border border-[#E2E6EC] bg-white">
                <div className="bg-[#0B1F3A] text-white px-6 py-3.5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#DEC082]">{day.day}</span>
                  <span className="font-display text-xl">{day.title}</span>
                </div>
                <div className="divide-y divide-[#E2E6EC]">
                  {day.events.map((ev) => (
                    <div
                      key={`${day.day}-${ev.time}-${ev.ritual}`}
                      className="px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-center text-sm"
                    >
                      <span className="md:col-span-2 font-semibold text-[#83611F] tabular-nums">
                        {ev.time} hrs
                      </span>
                      <div className="md:col-span-4">
                        <p className="font-semibold text-[#0B1F3A]">{ev.ritual}</p>
                        <p className="text-xs text-slate-600">{ev.venue}</p>
                      </div>
                      <p className="md:col-span-6 text-xs md:text-sm text-slate-700 leading-relaxed">
                        {ev.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Other traditions */}
        <div className="pt-8 border-t border-[#E2E6EC]">
          <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-5">
            Explore Other Ceremonies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => onNavigate({ page: 'traditions', id: o.id })}
                className="text-left p-5 border border-[#E2E6EC] hover:border-[#0B1F3A] transition-colors cursor-pointer"
              >
                <p className="text-xs text-[#83611F]">{o.region}</p>
                <p className="font-display text-xl font-semibold text-[#0B1F3A] mt-1">{o.name}</p>
                <p className="text-xs text-slate-600 mt-1">{o.tagline}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}
