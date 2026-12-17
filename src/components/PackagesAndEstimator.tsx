import { useMemo, useState } from 'react';
import { Bookmark, Check, Scale } from 'lucide-react';
import { SEASONAL_OFFERS, WEDDING_PACKAGES } from '../data/weddingData';
import type { PageRoute } from '../types/routing';
import type {
  BudgetEstimate,
  CurrencyCode,
  PackageCategory,
  ShortlistItem,
  WeddingPackage,
} from '../types/wedding';
import { formatCurrency, formatInrCompact } from '../utils/format';

interface PackagesAndEstimatorProps {
  currency: CurrencyCode;
  shortlist: ShortlistItem[];
  onToggleShortlist: (item: ShortlistItem) => void;
  onSelectPackage: (pkg: WeddingPackage) => void;
  onApplyOffer: (offerTitle: string) => void;
  onOpenCompare: (ids: string[]) => void;
  onAttachEstimate: (estimate: BudgetEstimate) => void;
  onNavigate: (route: PageRoute) => void;
}

const FILTER_TABS: { id: PackageCategory; label: string }[] = [
  { id: 'all', label: 'All Packages' },
  { id: 'intimate', label: 'Intimate (10–100)' },
  { id: 'destination', label: 'Destination (150–300)' },
  { id: 'grand', label: 'Grand Royal (500+)' },
  { id: 'prewedding', label: 'Pre-Wedding Shoot' },
];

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

export function PackagesAndEstimator({
  currency,
  shortlist,
  onToggleShortlist,
  onSelectPackage,
  onApplyOffer,
  onOpenCompare,
  onAttachEstimate,
  onNavigate,
}: PackagesAndEstimatorProps) {
  const [filter, setFilter] = useState<PackageCategory>('all');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [expandedPkg, setExpandedPkg] = useState<string | null>(null);

  // Estimator state
  const [guests, setGuests] = useState(250);
  const [nights, setNights] = useState(2);
  const [functions, setFunctions] = useState(4);
  const [hotelTier, setHotelTier] = useState<BudgetEstimate['hotelTier']>('mixed');
  const [beverageTier, setBeverageTier] = useState<BudgetEstimate['beverageTier']>('classic');

  const visiblePackages = useMemo(() => {
    if (filter === 'all') return WEDDING_PACKAGES;
    return WEDDING_PACKAGES.filter((p) => p.category === filter);
  }, [filter]);

  const estimate: BudgetEstimate = useMemo(() => {
    const estimatedRooms = Math.max(4, Math.ceil(guests / 2.2));
    const roomsCostInr = estimatedRooms * nights * HOTEL_RATES[hotelTier].rate;
    const mealPerGuestPerFn = guests >= 500 ? 3900 : guests >= 200 ? 4400 : 4900;
    const bevPerGuest = BEV_PER_GUEST[beverageTier].perFn;
    const cateringCostInr = guests * functions * (mealPerGuestPerFn + bevPerGuest * 0.55);
    const venueBasePerFn =
      guests >= 1000 ? 950000 : guests >= 450 ? 520000 : guests >= 180 ? 290000 : 140000;
    const venueCostInr = functions * venueBasePerFn;
    const decorEstimateInr = Math.round(functions * (guests >= 500 ? 550000 : guests >= 200 ? 280000 : 140000));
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

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const isShortlisted = (id: string) => shortlist.some((s) => s.id === `pkg-${id}`);

  return (
    <section id="packages" className="py-20 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#83611F] mb-2">
              Wedding Packages &amp; Exclusive Privileges
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.1]">
              Curated Celebration Packages
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              Every package serves as a transparent starting framework and can be tailored to your
              guest count, regional menus, and auspicious dates. Prices exclude applicable Indian GST.
            </p>
          </div>

          {compareIds.length >= 2 && (
            <button
              type="button"
              onClick={() => onOpenCompare(compareIds)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#122E54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Scale className="w-4 h-4" />
              <span>Compare Selected ({compareIds.length})</span>
            </button>
          )}
        </div>

        {/* Category filter tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E6EC] pb-4">
          <div className="flex items-center gap-1 p-1 bg-[#F2F4F7] overflow-x-auto no-scrollbar" role="tablist" aria-label="Package categories">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#0B1F3A] border border-[#E2E6EC]'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-600">
            Select 2 or 3 packages to compare inclusions side by side.
          </p>
        </div>

        {/* Packages grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {visiblePackages.map((pkg) => {
            const compared = compareIds.includes(pkg.id);
            const saved = isShortlisted(pkg.id);
            const expanded = expandedPkg === pkg.id;
            const visibleInclusions = expanded ? pkg.inclusions : pkg.inclusions.slice(0, 5);

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between p-7 border transition-colors ${
                  pkg.featured
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-[#0B1F3A] border-[#E2E6EC] hover:border-[#CBD2DC]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={pkg.featured ? 'text-[#DEC082] font-medium' : 'text-[#83611F] font-medium'}>
                      {pkg.featured ? 'Most Selected · ' : ''}
                      {pkg.categoryLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onToggleShortlist({
                          id: `pkg-${pkg.id}`,
                          kind: 'Package',
                          name: pkg.name,
                          meta: `${formatInrCompact(pkg.priceInr, currency)}++ · ${pkg.guestRange}`,
                        })
                      }
                      aria-label={saved ? `Remove ${pkg.name} from shortlist` : `Save ${pkg.name} to shortlist`}
                      className={`p-1.5 transition-colors cursor-pointer ${
                        saved
                          ? pkg.featured
                            ? 'text-[#DEC082]'
                            : 'text-[#83611F]'
                          : pkg.featured
                          ? 'text-slate-300 hover:text-white'
                          : 'text-slate-500 hover:text-[#0B1F3A]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold leading-tight">
                    {pkg.name}
                  </h3>

                  <div className="mt-4 pb-4 border-b border-current/15">
                    <p className="text-xs opacity-75">Starting from</p>
                    <p className="font-display text-4xl font-semibold tabular-nums mt-0.5">
                      {formatCurrency(pkg.priceInr, currency)}
                      <span className="text-base font-sans font-normal opacity-75">++</span>
                    </p>
                    <p className={`text-xs mt-1 ${pkg.featured ? 'text-slate-300' : 'text-slate-600'}`}>
                      {pkg.guestRange} · {pkg.nights}
                    </p>
                  </div>

                  <p className={`mt-4 text-sm leading-relaxed ${pkg.featured ? 'text-slate-200' : 'text-slate-700'}`}>
                    {pkg.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm">
                    {visibleInclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 leading-snug">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.featured ? 'text-[#DEC082]' : 'text-[#83611F]'
                          }`}
                        />
                        <span className={pkg.featured ? 'text-slate-100' : 'text-slate-700'}>
                          {inc}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {pkg.inclusions.length > 5 && (
                    <button
                      type="button"
                      onClick={() => setExpandedPkg(expanded ? null : pkg.id)}
                      className={`mt-3 text-xs font-medium underline underline-offset-4 cursor-pointer ${
                        pkg.featured ? 'text-[#DEC082] hover:text-white' : 'text-[#83611F] hover:text-[#0B1F3A]'
                      }`}
                    >
                      {expanded ? 'Show fewer inclusions' : `Show all ${pkg.inclusions.length} inclusions`}
                    </button>
                  )}
                </div>

                <div className="mt-7 pt-5 border-t border-current/15 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'packages', id: pkg.id })}
                    className={`flex-1 py-2.5 px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      pkg.featured
                        ? 'bg-[#C5A059] text-[#071426] hover:bg-[#DEC082]'
                        : 'bg-[#0B1F3A] text-white hover:bg-[#122E54]'
                    }`}
                  >
                    Full Package Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className={`py-2.5 px-3 text-xs font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      pkg.featured
                        ? 'border-white/25 text-slate-200 hover:border-white'
                        : 'border-[#CBD2DC] text-[#0B1F3A] hover:border-[#0B1F3A]'
                    }`}
                  >
                    Inquire
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCompare(pkg.id)}
                    aria-pressed={compared}
                    className={`py-2.5 px-3 text-xs font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      compared
                        ? pkg.featured
                          ? 'border-[#DEC082] text-[#DEC082] bg-white/10'
                          : 'border-[#0B1F3A] text-[#0B1F3A] bg-[#F2F4F7]'
                        : pkg.featured
                        ? 'border-white/25 text-slate-200 hover:border-white'
                        : 'border-[#CBD2DC] text-slate-700 hover:border-[#0B1F3A]'
                    }`}
                  >
                    {compared ? 'Comparing' : 'Compare'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Special Seasonal Offers */}
        <div className="mt-14 pt-10 border-t border-[#E2E6EC]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Seasonal Wedding Privileges &amp; Offers
            </h3>
            <p className="text-xs text-slate-600">Select an offer to attach directly to your proposal request.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEASONAL_OFFERS.map((offer) => (
              <div
                key={offer.id}
                className="p-6 bg-[#F8F9FB] border border-[#E2E6EC] flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#83611F]">{offer.period}</p>
                  <h4 className="mt-1.5 font-display text-xl font-semibold text-[#0B1F3A]">
                    {offer.title}
                  </h4>
                  <p className="mt-1.5 text-sm font-semibold text-[#0B1F3A]">{offer.benefit}</p>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{offer.detail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onApplyOffer(offer.title)}
                  className="mt-5 self-start text-xs font-semibold text-[#0B1F3A] border-b border-[#0B1F3A] hover:text-[#83611F] hover:border-[#83611F] pb-0.5 transition-colors cursor-pointer"
                >
                  Apply to Proposal
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Budget & Room-Block Estimator */}
        <div id="estimator" className="mt-16 bg-[#0B1F3A] text-white p-7 md:p-11 border border-[#1C4273]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#DEC082]">
                Interactive Planning Calculator
              </p>
              <h3 className="mt-1.5 font-display text-3xl md:text-4xl font-semibold text-white">
                Estimate Your Wedding Investment
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed max-w-xl">
                Adjust guest count, nights, celebration functions, and hotel tier to calculate an
                indicative all-in budget and required room block in real time.
              </p>

              <div className="mt-7 space-y-6">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="est-guests" className="text-slate-200">Estimated Guests</label>
                    <span className="font-semibold text-[#DEC082] tabular-nums">
                      {guests.toLocaleString('en-IN')} guests ({estimate.estimatedRooms} rooms est.)
                    </span>
                  </div>
                  <input
                    id="est-guests"
                    type="range"
                    min={20}
                    max={2000}
                    step={10}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full accent-[#C5A059] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 tabular-nums mt-1">
                    <span>20</span>
                    <span>500</span>
                    <span>1,000</span>
                    <span>2,000</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label htmlFor="est-nights" className="text-slate-200">Stay Duration</label>
                      <span className="font-semibold text-[#DEC082] tabular-nums">
                        {nights} {nights === 1 ? 'night' : 'nights'}
                      </span>
                    </div>
                    <input
                      id="est-nights"
                      type="range"
                      min={1}
                      max={4}
                      step={1}
                      value={nights}
                      onChange={(e) => setNights(Number(e.target.value))}
                      className="w-full accent-[#C5A059] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label htmlFor="est-fn" className="text-slate-200">Wedding Functions</label>
                      <span className="font-semibold text-[#DEC082] tabular-nums">
                        {functions} {functions === 1 ? 'event' : 'events'}
                      </span>
                    </div>
                    <input
                      id="est-fn"
                      type="range"
                      min={1}
                      max={6}
                      step={1}
                      value={functions}
                      onChange={(e) => setFunctions(Number(e.target.value))}
                      className="w-full accent-[#C5A059] cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="block text-xs text-slate-300 mb-1.5">Preferred Hotel Tier</span>
                    <select
                      value={hotelTier}
                      onChange={(e) => setHotelTier(e.target.value as BudgetEstimate['hotelTier'])}
                      className="w-full h-11 px-3 bg-[#122E54] border border-white/20 text-sm text-white"
                    >
                      {Object.entries(HOTEL_RATES).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v.label} ({formatCurrency(v.rate, currency)}/nt)
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="block text-xs text-slate-300 mb-1.5">Beverage Tier</span>
                    <select
                      value={beverageTier}
                      onChange={(e) => setBeverageTier(e.target.value as BudgetEstimate['beverageTier'])}
                      className="w-full h-11 px-3 bg-[#122E54] border border-white/20 text-sm text-white"
                    >
                      {Object.entries(BEV_PER_GUEST).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#122E54] p-7 border border-white/15">
              <p className="text-xs text-slate-300">Indicative Total Investment</p>
              <p className="font-display text-4xl md:text-5xl font-semibold text-white tabular-nums mt-1">
                {formatInrCompact(estimate.totalInr, currency)}
                <span className="text-base font-sans font-normal text-slate-300">++</span>
              </p>
              <p className="text-xs text-slate-300 tabular-nums mt-1">
                Approx. {formatCurrency(estimate.totalInr, currency)} · Excludes GST &amp; external artists
              </p>

              <dl className="mt-6 pt-5 border-t border-white/15 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-300">
                    Accommodations ({estimate.estimatedRooms} rooms × {nights} nt)
                  </dt>
                  <dd className="font-medium tabular-nums text-white">
                    {formatInrCompact(estimate.roomsCostInr, currency)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-300">
                    Dining &amp; Beverages ({functions} events)
                  </dt>
                  <dd className="font-medium tabular-nums text-white">
                    {formatInrCompact(estimate.cateringCostInr, currency)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-300">Venue Hire &amp; Indoor Backups</dt>
                  <dd className="font-medium tabular-nums text-white">
                    {formatInrCompact(estimate.venueCostInr, currency)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-300">Est. Floral &amp; Stage Decor</dt>
                  <dd className="font-medium tabular-nums text-white">
                    {formatInrCompact(estimate.decorEstimateInr, currency)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onAttachEstimate(estimate)}
                className="mt-7 w-full py-3 px-5 bg-[#C5A059] text-[#071426] text-sm font-semibold hover:bg-[#DEC082] transition-colors cursor-pointer"
              >
                Attach Estimate &amp; Request Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
