import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  Download,
  Maximize2,
  Search,
  X,
} from 'lucide-react';
import {
  AWARDS,
  BROCHURES,
  ESTATE_METRICS,
  FAQ_ITEMS,
  GALLERY_ITEMS,
  REAL_WEDDINGS,
  TEAM_MEMBERS,
  TESTIMONIALS,
  VENUES,
  WEDDING_PACKAGES,
  WEDDING_TRADITIONS,
  WELLNESS_ITEMS,
  WHY_CHOOSE_ITEMS,
} from '../../data/weddingData';
import type { PageRoute } from '../../types/routing';
import type {
  BudgetEstimate,
  CurrencyCode,
  FaqItem,
  GalleryItem,
  InquiryRecord,
  RealWedding,
  ShortlistItem,
} from '../../types/wedding';
import {
  downloadBrochureFile,
  downloadInquirySummary,
  formatCurrency,
  formatInrCompact,
} from '../../utils/format';
import type { InquiryPrefill } from '../MapFaqInquiry';
import { RealIndiaEstateMap } from '../RealIndiaEstateMap';
import { ResilientImage } from '../ResilientImage';
import { SubPageShell } from './SubPageShell';

/* 1. Overview Page */
export function OverviewPage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'Why Rajvansh Cliff' }]}
      eyebrow="Heritage & Distinction · Est. 1984 · South Goa"
      title="Why Families Choose Rajvansh Cliff"
      subtitle="Over four decades of hosting landmark Indian destination weddings across 64 private coastal acres, four five-star hotels, and western India’s largest beachfront celebration arena."
      onNavigate={onNavigate}
      action={{ label: 'Explore Venues', onClick: () => onNavigate({ page: 'venues' }) }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14 space-y-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#E2E6EC] divide-y lg:divide-y-0 lg:divide-x divide-[#E2E6EC]">
          {ESTATE_METRICS.map((m) => (
            <div key={m.label} className="p-6">
              <p className="font-display text-4xl md:text-5xl font-semibold text-[#0B1F3A] tabular-nums">
                {m.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#0B1F3A]">{m.label}</p>
              <p className="mt-1 text-xs text-slate-600">{m.detail}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div key={item.number} className="border-t border-[#E2E6EC] pt-5">
              <p className="text-xs font-semibold text-[#83611F] tabular-nums">{item.number}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#F8F9FB] border border-[#E2E6EC] p-8">
          <h2 className="font-display text-3xl font-semibold text-[#0B1F3A] mb-6">
            Awards &amp; Hospitality Accreditations
          </h2>
          <div className="divide-y divide-[#E2E6EC]">
            {AWARDS.map((aw) => (
              <div key={aw.title} className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#0B1F3A]">{aw.title}</p>
                  <p className="text-xs text-slate-600">{aw.body}</p>
                </div>
                <span className="text-sm font-semibold text-[#83611F] tabular-nums">{aw.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}

/* 2. Full Budget & Room-Block Estimator Page */
const HOTEL_RATES = {
  beach: { label: 'Rajvansh Beach Hotel', rate: 14500 },
  mixed: { label: 'Blended (Beach + Grand)', rate: 17800 },
  grand: { label: 'Rajvansh Grand Hotel', rate: 21500 },
  wing: { label: 'Rajvansh Wing Suites', rate: 38000 },
} as const;

const BEV_PER_GUEST = {
  soft: { label: 'Non-Alcoholic, Kahwa & Mocktails', perFn: 750 },
  classic: { label: 'Classic Indian & Imported Bar', perFn: 2600 },
  reserve: { label: 'Reserve Spirits & Vintage Champagne', perFn: 4800 },
} as const;

export function EstimatorPage({
  currency,
  onNavigate,
  onAttachEstimate,
}: {
  currency: CurrencyCode;
  onNavigate: (route: PageRoute) => void;
  onAttachEstimate: (est: BudgetEstimate) => void;
}) {
  const [guests, setGuests] = useState(250);
  const [nights, setNights] = useState(2);
  const [functions, setFunctions] = useState(4);
  const [hotelTier, setHotelTier] = useState<BudgetEstimate['hotelTier']>('mixed');
  const [beverageTier, setBeverageTier] = useState<BudgetEstimate['beverageTier']>('classic');

  const estimate = useMemo<BudgetEstimate>(() => {
    const estimatedRooms = Math.max(4, Math.ceil(guests / 2.2));
    const roomsCostInr = estimatedRooms * nights * HOTEL_RATES[hotelTier].rate;
    const mealPerGuestPerFn = guests >= 500 ? 3900 : guests >= 200 ? 4400 : 4900;
    const bevPerGuest = BEV_PER_GUEST[beverageTier].perFn;
    const cateringCostInr = guests * functions * (mealPerGuestPerFn + bevPerGuest * 0.55);
    const venueBasePerFn =
      guests >= 1000 ? 950000 : guests >= 450 ? 520000 : guests >= 180 ? 290000 : 140000;
    const venueCostInr = functions * venueBasePerFn;
    const decorEstimateInr = Math.round(
      functions * (guests >= 500 ? 550000 : guests >= 200 ? 280000 : 140000)
    );
    const totalInr = Math.round(roomsCostInr + cateringCostInr + venueCostInr + decorEstimateInr);
    return {
      guests,
      nights,
      functions,
      hotelTier,
      beverageTier,
      estimatedRooms,
      venueCostInr,
      cateringCostInr: Math.round(cateringCostInr),
      roomsCostInr,
      decorEstimateInr,
      totalInr,
    };
  }, [guests, nights, functions, hotelTier, beverageTier]);

  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'Budget Estimator' }]}
      eyebrow="Interactive Financial Planner"
      title="Wedding Budget & Room-Block Estimator"
      subtitle="Model your complete South Goa celebration across accommodations, dining, venues, and floral decor, then attach the estimate directly to your official proposal request."
      onNavigate={onNavigate}
      action={{
        label: 'Attach & Request Quote',
        onClick: () => onAttachEstimate(estimate),
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-[#F8F9FB] border border-[#E2E6EC] p-7 md:p-10 space-y-7">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="p-est-guests" className="font-semibold text-[#0B1F3A]">
                  Estimated Guest Count
                </label>
                <span className="font-semibold text-[#83611F] tabular-nums">
                  {guests.toLocaleString('en-IN')} guests ({estimate.estimatedRooms} rooms est.)
                </span>
              </div>
              <input
                id="p-est-guests"
                type="range"
                min={20}
                max={2000}
                step={10}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full accent-[#0B1F3A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="p-est-nights" className="font-semibold text-[#0B1F3A]">
                    Stay Nights
                  </label>
                  <span className="font-semibold text-[#83611F] tabular-nums">
                    {nights} {nights === 1 ? 'night' : 'nights'}
                  </span>
                </div>
                <input
                  id="p-est-nights"
                  type="range"
                  min={1}
                  max={4}
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                  className="w-full accent-[#0B1F3A]"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="p-est-fn" className="font-semibold text-[#0B1F3A]">
                    Functions / Rituals
                  </label>
                  <span className="font-semibold text-[#83611F] tabular-nums">
                    {functions} events
                  </span>
                </div>
                <input
                  id="p-est-fn"
                  type="range"
                  min={1}
                  max={6}
                  value={functions}
                  onChange={(e) => setFunctions(Number(e.target.value))}
                  className="w-full accent-[#0B1F3A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="block">
                <span className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Hotel Tier Selection
                </span>
                <select
                  value={hotelTier}
                  onChange={(e) => setHotelTier(e.target.value as BudgetEstimate['hotelTier'])}
                  className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A]"
                >
                  {Object.entries(HOTEL_RATES).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.label} ({formatCurrency(v.rate, currency)}/nt)
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Beverage &amp; Bar Package
                </span>
                <select
                  value={beverageTier}
                  onChange={(e) => setBeverageTier(e.target.value as BudgetEstimate['beverageTier'])}
                  className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A]"
                >
                  {Object.entries(BEV_PER_GUEST).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed pt-4 border-t border-[#E2E6EC]">
              Note: Figures represent indicative pre-GST tariffs for peak October–March wedding
              dates. Monsoon dates (July–September) qualify for 15–18% seasonal reductions.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#0B1F3A] text-white p-8 border border-[#1C4273]">
            <p className="text-xs text-[#DEC082] font-medium">Estimated Total Investment</p>
            <p className="font-display text-5xl font-semibold tabular-nums mt-1">
              {formatInrCompact(estimate.totalInr, currency)}
              <span className="text-lg font-sans font-normal text-slate-300">++</span>
            </p>
            <p className="text-xs text-slate-300 tabular-nums mt-1">
              {formatCurrency(estimate.totalInr, currency)} · {estimate.estimatedRooms} rooms estimated
            </p>

            <dl className="mt-6 pt-6 border-t border-white/15 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-300">Guest Rooms ({estimate.estimatedRooms} × {nights} nt)</dt>
                <dd className="font-semibold tabular-nums">{formatInrCompact(estimate.roomsCostInr, currency)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-300">Culinary &amp; Beverages ({functions} events)</dt>
                <dd className="font-semibold tabular-nums">{formatInrCompact(estimate.cateringCostInr, currency)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-300">Venue Rentals &amp; Backup Holds</dt>
                <dd className="font-semibold tabular-nums">{formatInrCompact(estimate.venueCostInr, currency)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-300">Indicative Floral &amp; Stage Decor</dt>
                <dd className="font-semibold tabular-nums">{formatInrCompact(estimate.decorEstimateInr, currency)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => onAttachEstimate(estimate)}
              className="mt-8 w-full py-3 bg-[#C5A059] text-[#071426] text-sm font-semibold hover:bg-[#DEC082] cursor-pointer"
            >
              Send Estimate to Romance Desk
            </button>
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}

/* 3. Wellness, Spa & Team Page */
export function WellnessAndTeamPage({
  focus,
  onNavigate,
  onConsultDirector,
}: {
  focus: 'wellness' | 'team';
  onNavigate: (route: PageRoute) => void;
  onConsultDirector: (name: string) => void;
}) {
  const [tab, setTab] = useState<'all' | 'spa' | 'leisure'>('all');
  const visibleWellness =
    tab === 'all' ? WELLNESS_ITEMS : WELLNESS_ITEMS.filter((w) => w.club === tab);

  return (
    <SubPageShell
      breadcrumbs={[
        { label: 'Home', route: { page: 'home' } },
        { label: focus === 'team' ? 'Wedding Specialists' : 'Spa & Leisure Club' },
      ]}
      eyebrow="AyurCliff Spa · Khel Leisure Club · Romance Command Team"
      title={
        focus === 'team'
          ? 'Meet Your Dedicated Romance & Operations Team'
          : 'Pre-Bridal Wellness, Sports & Specialist Team'
      }
      subtitle="From sunrise ubtan and 4:00 AM saree-draping salons to family cricket tournaments and seasoned wedding directors overseeing every ritual."
      onNavigate={onNavigate}
      action={{ label: 'Book a Consultation', onClick: () => onNavigate({ page: 'inquiry' }) }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14 space-y-16">
        {/* Team */}
        <div>
          <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
            Dedicated Wedding Directors &amp; Culinary Leadership
          </h2>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((m) => (
              <div key={m.id} className="p-6 border border-[#E2E6EC] bg-[#F8F9FB] flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 bg-[#0B1F3A] text-[#DEC082] font-display text-2xl font-semibold flex items-center justify-center">
                    {m.initials}
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#0B1F3A]">{m.name}</h3>
                  <p className="text-xs font-semibold text-[#83611F] mt-0.5">{m.role}</p>
                  <p className="text-xs text-slate-600 mt-2">{m.experience}</p>
                  <p className="text-xs text-slate-700 mt-3 leading-relaxed">{m.specialty}</p>
                  <p className="text-[11px] text-slate-500 mt-3">Languages: {m.languages}</p>
                  <p className="text-[11px] text-slate-600 mt-1">{m.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onConsultDirector(m.name)}
                  className="mt-5 self-start text-xs font-semibold text-[#0B1F3A] border-b border-[#0B1F3A] hover:text-[#83611F] pb-0.5 cursor-pointer"
                >
                  Schedule Consultation
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Spa & Leisure */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E6EC]">
            <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
              AyurCliff Spa &amp; Khel Leisure Club Experiences
            </h2>
            <div className="flex items-center gap-1 bg-[#F2F4F7] p-1">
              {(
                [
                  ['all', 'All Experiences'],
                  ['spa', 'AyurCliff Spa'],
                  ['leisure', 'Khel & Leisure Club'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                    tab === id ? 'bg-[#0B1F3A] text-white' : 'text-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleWellness.map((w) => (
              <div key={w.id} className="p-6 border border-[#E2E6EC] bg-white">
                <p className="text-xs font-medium text-[#83611F]">
                  {w.club === 'spa' ? 'AyurCliff Spa' : 'Khel & Leisure Club'} · {w.duration} · {w.guests}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0B1F3A]">{w.name}</h3>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">{w.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}

/* 4. Gallery Page */
const GAL_CATS = ['All', 'Mandap & Pheras', 'Sangeet & Gala', 'Haldi & Mehendi', 'Beachfront', 'Dining & Decor'] as const;

export function GalleryPage({
  onNavigate,
  onOpenLightbox,
}: {
  onNavigate: (route: PageRoute) => void;
  onOpenLightbox: (idx: number, items: GalleryItem[]) => void;
}) {
  const [cat, setCat] = useState<(typeof GAL_CATS)[number]>('All');
  const visible = cat === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === cat);

  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'Wedding Gallery' }]}
      eyebrow="Curated Visual Archive"
      title="Photography & Real Celebrations Portfolio"
      subtitle="Click any photograph to open the full-resolution lightbox with venue details and photographer credits."
      onNavigate={onNavigate}
      action={{ label: 'Explore Real Wedding Stories', onClick: () => onNavigate({ page: 'real-weddings' }) }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-5 border-b border-[#E2E6EC]">
          {GAL_CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer ${
                cat === c ? 'bg-[#0B1F3A] text-white' : 'bg-[#F2F4F7] text-slate-700'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visible.map((item, idx) => (
            <figure key={item.id} className="group border border-[#E2E6EC] bg-white">
              <button
                type="button"
                onClick={() => onOpenLightbox(idx, visible)}
                className="relative block w-full aspect-[4/3] overflow-hidden cursor-pointer"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full"
                  imgClassName="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 right-3 p-2 bg-[#071426]/80 text-white">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>
              <figcaption className="p-5">
                <p className="text-xs text-[#83611F] font-medium">
                  {item.category} · {item.venue}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#0B1F3A] mt-1">
                  {item.title}
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  {item.couple} · Photo: {item.photographer}
                </p>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </SubPageShell>
  );
}

/* 5. Real Weddings List & Detail Pages */
export function RealWeddingsPage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'Real Weddings' }]}
      eyebrow="Couple Stories & Family Testimonials"
      title="Real Indian Celebrations at Rajvansh Cliff"
      subtitle="Step inside multi-day weddings hosted across our cliff lawns, private cove, and Grand Chamber—with venue timelines and words from our families."
      onNavigate={onNavigate}
      action={{ label: 'Plan Your Story', onClick: () => onNavigate({ page: 'inquiry' }) }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {REAL_WEDDINGS.map((rw) => (
            <article key={rw.id} className="border border-[#E2E6EC] bg-white flex flex-col justify-between">
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'real-weddings', id: rw.id })}
                  className="block w-full aspect-[4/3] overflow-hidden cursor-pointer"
                >
                  <ResilientImage
                    src={rw.image}
                    alt={rw.couple}
                    fallbackTitle={rw.couple}
                    className="w-full h-full"
                    imgClassName="object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                </button>
                <div className="p-6">
                  <p className="text-xs text-slate-600 tabular-nums">
                    {rw.cities} · {rw.guests} guests · {rw.nights} nights
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#0B1F3A]">{rw.couple}</h2>
                  <p className="text-xs font-medium text-[#83611F] mt-0.5">{rw.tradition}</p>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">{rw.summary}</p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'real-weddings', id: rw.id })}
                  className="px-4 py-2 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] cursor-pointer"
                >
                  Read Full Wedding Story
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="border-t border-[#E2E6EC] pt-12">
          <h2 className="font-display text-3xl font-semibold text-[#0B1F3A] mb-6">
            Family Testimonials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote key={t.id} className="p-6 bg-[#F8F9FB] border border-[#E2E6EC]">
                <p className="font-display text-xl italic text-[#0B1F3A] leading-snug">“{t.quote}”</p>
                <footer className="mt-4 text-xs text-slate-600">
                  <strong className="text-[#0B1F3A]">{t.name}</strong> · {t.relation} · {t.city} · {t.scale}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}

export function RealWeddingDetailPage({
  wedding,
  onNavigate,
}: {
  wedding: RealWedding;
  onNavigate: (route: PageRoute) => void;
}) {
  return (
    <SubPageShell
      breadcrumbs={[
        { label: 'Home', route: { page: 'home' } },
        { label: 'Real Weddings', route: { page: 'real-weddings' } },
        { label: wedding.couple },
      ]}
      eyebrow={`${wedding.tradition} · ${wedding.cities} · ${wedding.date}`}
      title={wedding.couple}
      subtitle={wedding.headline}
      onNavigate={onNavigate}
      action={{ label: 'Plan a Similar Celebration', onClick: () => onNavigate({ page: 'inquiry' }) }}
    >
      <div className="max-w-[1000px] mx-auto px-6 py-14 space-y-10">
        <div className="aspect-[16/9] overflow-hidden border border-[#E2E6EC]">
          <ResilientImage src={wedding.image} alt={wedding.couple} fallbackTitle={wedding.couple} className="w-full h-full" />
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-[#E2E6EC] py-5 text-sm tabular-nums">
          <div>
            <dt className="text-xs text-slate-600">Guest Count</dt>
            <dd className="font-semibold text-[#0B1F3A]">{wedding.guests} guests</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-600">Duration</dt>
            <dd className="font-semibold text-[#0B1F3A]">{wedding.nights} nights</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-600">Families From</dt>
            <dd className="font-semibold text-[#0B1F3A]">{wedding.cities}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-600">Celebration Month</dt>
            <dd className="font-semibold text-[#0B1F3A]">{wedding.date}</dd>
          </div>
        </dl>

        <div className="space-y-4 text-base text-slate-700 leading-relaxed">
          {wedding.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <blockquote className="p-7 bg-[#F8F9FB] border border-[#E2E6EC] font-display text-2xl italic text-[#0B1F3A]">
          “{wedding.quote}”
        </blockquote>

        <div>
          <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-3">
            Estate Venues Featured
          </h3>
          <div className="flex flex-wrap gap-3">
            {wedding.venuesUsed.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => onNavigate({ page: 'venues' })}
                className="px-4 py-2 border border-[#CBD2DC] text-xs font-semibold text-[#0B1F3A] hover:border-[#0B1F3A] cursor-pointer"
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}

/* 6. Brochures Interactive Digital Reader Page */
export function BrochuresPage({
  initialId,
  onNavigate,
}: {
  initialId?: string;
  onNavigate: (route: PageRoute) => void;
}) {
  const [selectedId, setSelectedId] = useState(initialId ?? BROCHURES[0].id);
  const current = BROCHURES.find((b) => b.id === selectedId) ?? BROCHURES[0];

  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'E-Brochures & Fact Sheets' }]}
      eyebrow="Digital Library · English & हिन्दी Editions"
      title="Wedding E-Brochures & Technical Guides"
      subtitle="Read any brochure section right inside your browser or download a printable edition to share with parents and planners."
      onNavigate={onNavigate}
      action={{
        label: `Download ${current.language} Edition`,
        onClick: () => downloadBrochureFile(current),
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-2">
          {BROCHURES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`w-full text-left p-4 border transition-colors cursor-pointer ${
                b.id === current.id
                  ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                  : 'bg-[#F8F9FB] text-[#0B1F3A] border-[#E2E6EC] hover:border-[#0B1F3A]'
              }`}
            >
              <p className={`text-[11px] font-medium tabular-nums ${b.id === current.id ? 'text-[#DEC082]' : 'text-[#83611F]'}`}>
                {b.language} · {b.pages} pages · {b.fileSize}
              </p>
              <p className="font-display text-xl font-semibold mt-0.5">{b.title}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8 border border-[#E2E6EC] bg-white p-7 md:p-10 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E2E6EC]">
            <div>
              <p className="text-xs text-[#83611F] font-medium tabular-nums">
                {current.language} · {current.pages} Pages · Updated {current.updated}
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#0B1F3A]">
                {current.title}
              </h2>
              <p className="text-sm text-slate-600 mt-1">{current.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => downloadBrochureFile(current)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Guide</span>
            </button>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#83611F] mb-3">Key Highlights</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              {current.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#83611F] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {current.previewSections.map((sec) => (
            <div key={sec.heading} className="pt-5 border-t border-[#E2E6EC]">
              <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">{sec.heading}</h3>
              <p className="mt-2 text-sm md:text-base text-slate-700 leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>
      </div>
    </SubPageShell>
  );
}

/* 7. Estate Map Page */
export function EstateMapPage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'Estate Map & Travel' }]}
      eyebrow="Cabo de Rama Coast · South Goa 403702, India"
      title="Interactive South Goa Coastal & Estate Map"
      subtitle="Explore real satellite coastline, all four five-star hotels, eight wedding venues, and live Goa airport & rail transit links on one interactive Indian map."
      onNavigate={onNavigate}
      action={{ label: 'Schedule Site Walkthrough', onClick: () => onNavigate({ page: 'inquiry' }) }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14">
        <RealIndiaEstateMap heightClass="h-[500px]" />
      </div>
    </SubPageShell>
  );
}

/* 8. FAQ Page */
const FAQ_CATS: (FaqItem['category'] | 'All')[] = ['All', 'Planning', 'Venues & Rules', 'Dining', 'Stays & Travel'];

export function FaqPage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  const [cat, setCat] = useState<FaqItem['category'] | 'All'>('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const items = FAQ_ITEMS.filter((i) => {
    const cOk = cat === 'All' || i.category === cat;
    const q = query.trim().toLowerCase();
    return cOk && (!q || i.question.toLowerCase().includes(q) || i.answer.toLowerCase().includes(q));
  });

  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'FAQ' }]}
      eyebrow="Frequently Asked Questions"
      title="Planning Answers & Estate Policies"
      subtitle="Clear policies on outside planners, Goa sound curfews, baraat routes, monsoon contingencies, strict Jain kitchens, and multi-hotel room blocks."
      onNavigate={onNavigate}
      action={{ label: 'Ask Our Wedding Desk', onClick: () => onNavigate({ page: 'inquiry' }) }}
    >
      <div className="max-w-[960px] mx-auto px-6 py-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar bg-[#F2F4F7] p-1">
            {FAQ_CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  cat === c ? 'bg-[#0B1F3A] text-white' : 'text-slate-700'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="relative block sm:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full h-10 pl-9 pr-3 border border-[#CBD2DC] text-xs"
            />
          </label>
        </div>

        <div className="mt-6 border border-[#E2E6EC] divide-y divide-[#E2E6EC]">
          {items.map((item) => {
            const open = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : item.id)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#F8F9FB] cursor-pointer"
                >
                  <div>
                    <span className="text-[11px] font-medium text-[#83611F] block">{item.category}</span>
                    <span className="text-base font-semibold text-[#0B1F3A]">{item.question}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && (
                  <div className="px-6 pb-5 text-sm text-slate-700 leading-relaxed">{item.answer}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </SubPageShell>
  );
}

/* 9. Full Proposal & Inquiry Page */
export function InquiryPage({
  prefill,
  shortlist,
  onRemoveShortlist,
  estimateSummary,
  onClearEstimate,
  onSubmitInquiry,
  savedInquiries,
  onNavigate,
}: {
  prefill: InquiryPrefill | null;
  shortlist: ShortlistItem[];
  onRemoveShortlist: (id: string) => void;
  estimateSummary: string | null;
  onClearEstimate: () => void;
  onSubmitInquiry: (record: InquiryRecord) => void;
  savedInquiries: InquiryRecord[];
  onNavigate: (route: PageRoute) => void;
}) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [city, setCity] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [nights, setNights] = useState('2 Nights / 3 Days');
  const [guests, setGuests] = useState('150–400 guests');
  const [tradition, setTradition] = useState(WEDDING_TRADITIONS[0].name);
  const [preferredVenue, setPreferredVenue] = useState('');
  const [selectedPackage, setSelectedPackage] = useState('');
  const [selectedOffer, setSelectedOffer] = useState('');
  const [budgetRange, setBudgetRange] = useState('₹60 Lakh – ₹1.2 Crore');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<InquiryRecord | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.weddingDate !== undefined) setWeddingDate(prefill.weddingDate);
    if (prefill.guests) setGuests(prefill.guests);
    if (prefill.tradition) setTradition(prefill.tradition);
    if (prefill.preferredVenue) setPreferredVenue(prefill.preferredVenue);
    if (prefill.selectedPackage) setSelectedPackage(prefill.selectedPackage);
    if (prefill.selectedOffer) setSelectedOffer(prefill.selectedOffer);
    if (prefill.notes) {
      setNotes((prev) => (prev.includes(prefill.notes!) ? prev : prev ? `${prev}\n${prefill.notes}` : prefill.notes!));
    }
    setSubmitted(null);
  }, [prefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = 'Please enter a valid email address.';
    if (phone.replace(/\D/g, '').length < 10) errs.phone = 'Please enter a valid phone number.';
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    const record: InquiryRecord = {
      refId: `RVC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      weddingDate,
      nights,
      guests,
      tradition,
      preferredVenue,
      selectedPackage,
      selectedOffer,
      budgetRange,
      notes: notes.trim(),
      shortlist: [...shortlist],
      estimateSummary: estimateSummary ?? undefined,
    };
    onSubmitInquiry(record);
    setSubmitted(record);
  };

  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'Request Proposal' }]}
      eyebrow="Direct South Goa Wedding Concierge"
      title="Request Your Bespoke Wedding Proposal"
      subtitle="Our Romance Director responds within 24 hours with date availability, custom venue pairings, and a tailored INR proposal."
      onNavigate={onNavigate}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-6 bg-[#F8F9FB] border border-[#E2E6EC] p-7">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Direct Concierge Contacts
            </h2>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-xs text-slate-600">Wedding Desk Phone</p>
                <p className="font-semibold text-[#0B1F3A] tabular-nums">+91 832 674 8800 (Ext. 2868)</p>
              </div>
              <div>
                <p className="text-xs text-slate-600">WhatsApp Specialist</p>
                <p className="font-semibold text-[#0B1F3A] tabular-nums">+91 98220 44190</p>
              </div>
              <div>
                <p className="text-xs text-slate-600">Email</p>
                <p className="font-semibold text-[#0B1F3A]">weddings@rajvanshcliff.in</p>
              </div>
              <div>
                <p className="text-xs text-slate-600">Location</p>
                <p className="text-slate-700 leading-relaxed">
                  Rajvansh Cliff Hotels &amp; Resorts, Cabo de Rama Coast, Canacona, South Goa 403702, India
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 border border-[#E2E6EC] bg-white p-7 md:p-10">
            {submitted ? (
              <div className="space-y-5">
                <div className="w-11 h-11 bg-[#0B1F3A] text-[#DEC082] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-[#83611F] tabular-nums">
                  Inquiry Confirmed · Reference {submitted.refId}
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
                  Dhanyavaad, {submitted.fullName}
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Your inquiry is saved and queued for our South Goa Romance Team. Expect a tailored
                  response at <strong>{submitted.email}</strong> within 24 hours.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => downloadInquirySummary(submitted)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3A] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Summary (.txt)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="px-5 py-2.5 border border-[#CBD2DC] text-xs font-semibold cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {(shortlist.length > 0 || estimateSummary) && (
                  <div className="p-4 bg-[#F8F9FB] border border-[#E2E6EC] space-y-2">
                    <p className="text-xs font-semibold text-[#0B1F3A]">Attached Shortlist &amp; Estimate</p>
                    {estimateSummary && (
                      <div className="flex items-center justify-between text-xs bg-white px-3 py-2 border border-[#E2E6EC]">
                        <span>{estimateSummary}</span>
                        <button type="button" onClick={onClearEstimate} aria-label="Remove estimate">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {shortlist.map((s) => (
                        <span key={s.id} className="inline-flex items-center gap-1.5 text-xs bg-white border border-[#E2E6EC] px-2.5 py-1">
                          <span>{s.kind}: {s.name}</span>
                          <button type="button" onClick={() => onRemoveShortlist(s.id)} aria-label={`Remove ${s.name}`}>
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-medium mb-1">Full Name / Couple Name *</span>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Arjun & Priya Sharma"
                      className="w-full h-11 px-3 border border-[#CBD2DC] text-sm"
                    />
                    {errors.fullName && <span className="text-xs text-red-700">{errors.fullName}</span>}
                  </label>
                  <label className="block">
                    <span className="block text-xs font-medium mb-1">Email Address *</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-11 px-3 border border-[#CBD2DC] text-sm"
                    />
                    {errors.email && <span className="text-xs text-red-700">{errors.email}</span>}
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-medium mb-1">Phone / WhatsApp *</span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-11 px-3 border border-[#CBD2DC] text-sm tabular-nums"
                    />
                    {errors.phone && <span className="text-xs text-red-700">{errors.phone}</span>}
                  </label>
                  <label className="block">
                    <span className="block text-xs font-medium mb-1">City</span>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Mumbai, Delhi, Bengaluru..."
                      className="w-full h-11 px-3 border border-[#CBD2DC] text-sm"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="block">
                    <span className="block text-xs font-medium mb-1">Preferred Start Date</span>
                    <input
                      type="date"
                      min="2026-12-20"
                      value={weddingDate}
                      onChange={(e) => setWeddingDate(e.target.value)}
                      className="w-full h-11 px-3 border border-[#CBD2DC] text-sm tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-medium mb-1">Duration</span>
                    <select value={nights} onChange={(e) => setNights(e.target.value)} className="w-full h-11 px-3 border border-[#CBD2DC] text-sm">
                      <option>1 Night / 2 Days</option>
                      <option>2 Nights / 3 Days</option>
                      <option>3 Nights / 4 Days</option>
                      <option>4+ Nights Estate Buyout</option>
                      <option>Single-Day / Pre-Wedding Shoot</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="block text-xs font-medium mb-1">Guests</span>
                    <select value={guests} onChange={(e) => setGuests(e.target.value)} className="w-full h-11 px-3 border border-[#CBD2DC] text-sm">
                      <option>Up to 50 guests</option>
                      <option>50–150 guests</option>
                      <option>150–400 guests</option>
                      <option>400–1,000 guests</option>
                      <option>1,000–8,000 guests</option>
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-medium mb-1">Ceremony Style</span>
                    <select value={tradition} onChange={(e) => setTradition(e.target.value)} className="w-full h-11 px-3 border border-[#CBD2DC] text-sm">
                      {WEDDING_TRADITIONS.map((t) => (
                        <option key={t.id} value={t.name}>{t.name}</option>
                      ))}
                      <option value="Multi-Cultural / Fusion Wedding">Multi-Cultural / Fusion Wedding</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="block text-xs font-medium mb-1">Preferred Venue</span>
                    <select value={preferredVenue} onChange={(e) => setPreferredVenue(e.target.value)} className="w-full h-11 px-3 border border-[#CBD2DC] text-sm">
                      <option value="">Recommend best match</option>
                      {VENUES.map((v) => (
                        <option key={v.id} value={v.name}>{v.name}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-medium mb-1">Package of Interest</span>
                    <select value={selectedPackage} onChange={(e) => setSelectedPackage(e.target.value)} className="w-full h-11 px-3 border border-[#CBD2DC] text-sm">
                      <option value="">Bespoke Custom Proposal</option>
                      {WEDDING_PACKAGES.map((p) => (
                        <option key={p.id} value={p.name}>{p.name}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="block text-xs font-medium mb-1">Budget Range (INR)</span>
                    <select value={budgetRange} onChange={(e) => setBudgetRange(e.target.value)} className="w-full h-11 px-3 border border-[#CBD2DC] text-sm">
                      <option>Under ₹30 Lakh</option>
                      <option>₹30 Lakh – ₹60 Lakh</option>
                      <option>₹60 Lakh – ₹1.2 Crore</option>
                      <option>₹1.2 Crore – ₹2.5 Crore</option>
                      <option>₹2.5 Crore+ (Estate Buyout)</option>
                    </select>
                  </label>
                </div>

                {selectedOffer && (
                  <div className="flex items-center justify-between px-3 py-2 border border-[#C5A059] text-xs">
                    <span>Applied privilege: <strong>{selectedOffer}</strong></span>
                    <button type="button" onClick={() => setSelectedOffer('')} aria-label="Remove offer">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <label className="block">
                  <span className="block text-xs font-medium mb-1">Special Notes &amp; Dietary Needs</span>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full p-3 border border-[#CBD2DC] text-sm"
                    placeholder="Share Jain/Halal requirements, hotel splits, or preferred call timings..."
                  />
                </label>

                <button
                  type="submit"
                  className="px-7 py-3 bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#122E54] cursor-pointer"
                >
                  Submit Proposal Request
                </button>
              </form>
            )}
          </div>
        </div>

        {savedInquiries.length > 0 && (
          <div className="border-t border-[#E2E6EC] pt-10">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-4">
              Your Previously Saved Inquiries
            </h2>
            <div className="divide-y divide-[#E2E6EC] border border-[#E2E6EC]">
              {savedInquiries.map((rec) => (
                <div key={rec.refId} className="p-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#83611F] tabular-nums">{rec.refId} · {rec.submittedAt}</p>
                    <p className="text-sm font-semibold text-[#0B1F3A]">{rec.fullName} — {rec.tradition}</p>
                    <p className="text-xs text-slate-600">{rec.weddingDate || 'Flexible date'} · {rec.guests}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadInquirySummary(rec)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#CBD2DC] text-xs font-semibold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </SubPageShell>
  );
}

/* 10. Legal Page */
export function LegalPage({
  topic,
  onNavigate,
}: {
  topic: 'privacy' | 'terms';
  onNavigate: (route: PageRoute) => void;
}) {
  return (
    <SubPageShell
      breadcrumbs={[
        { label: 'Home', route: { page: 'home' } },
        { label: topic === 'privacy' ? 'Privacy Policy' : 'Booking Terms' },
      ]}
      eyebrow="Rajvansh Cliff Hotels & Resorts Pvt. Ltd."
      title={topic === 'privacy' ? 'Privacy Policy (DPDP Act Compliant)' : 'Wedding Booking Terms & Sound Policy'}
      subtitle="Transparent commitments protecting your family’s personal data, venue holds, and event timelines."
      onNavigate={onNavigate}
    >
      <div className="max-w-[820px] mx-auto px-6 py-14 space-y-6 text-sm md:text-base text-slate-700 leading-relaxed">
        {topic === 'privacy' ? (
          <>
            <p>
              Rajvansh Cliff Hotels &amp; Resorts Pvt. Ltd. respects the confidentiality of every
              family planning a celebration at our South Goa campus in accordance with India’s
              Digital Personal Data Protection Act (DPDP Act).
            </p>
            <p>
              Information entered in the Wedding Availability Check, Budget Estimator, Shortlist, and
              Proposal Inquiry forms is stored locally in your browser so your selections persist
              between page views and visits. We never sell or share guest lists or contact details
              with unauthorized third parties.
            </p>
          </>
        ) : (
          <>
            <p>
              All starting tariffs displayed across packages and room blocks are quoted in Indian
              Rupees (INR) exclusive of applicable Goods &amp; Services Tax (GST) and statutory Goa
              excise/entertainment permits. USD and GBP conversions are indicative references.
            </p>
            <p>
              In accordance with Goa state noise regulations, outdoor amplified music concludes at
              10:00 PM. All indoor venues—GACH Arena, Rajdarbar Grand Chamber, and Neelam Opal
              Theatre—are acoustically isolated and licensed for celebrations until 2:00 AM.
            </p>
            <p>
              Every confirmed outdoor venue hold includes a complimentary parallel indoor ballroom
              backup of matching capacity at no additional venue rental fee in case of rain.
            </p>
          </>
        )}
      </div>
    </SubPageShell>
  );
}
