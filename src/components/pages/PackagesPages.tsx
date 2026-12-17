import { useState } from 'react';
import { Bookmark, Check, Scale } from 'lucide-react';
import { SEASONAL_OFFERS, WEDDING_PACKAGES } from '../../data/weddingData';
import type { PageRoute } from '../../types/routing';
import type {
  CurrencyCode,
  PackageCategory,
  ShortlistItem,
  WeddingPackage,
} from '../../types/wedding';
import { formatCurrency, formatInrCompact } from '../../utils/format';
import { SubPageShell } from './SubPageShell';

const FILTER_TABS: { id: PackageCategory; label: string }[] = [
  { id: 'all', label: 'All Packages' },
  { id: 'intimate', label: 'Intimate (10–100)' },
  { id: 'destination', label: 'Destination (150–300)' },
  { id: 'grand', label: 'Grand Royal (500+)' },
  { id: 'prewedding', label: 'Pre-Wedding Shoot' },
];

interface PackagesListPageProps {
  currency: CurrencyCode;
  shortlist: ShortlistItem[];
  onToggleShortlist: (item: ShortlistItem) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenCompare: (ids: string[]) => void;
  onApplyOffer: (offerTitle: string) => void;
}

export function PackagesListPage({
  currency,
  shortlist,
  onToggleShortlist,
  onNavigate,
  onOpenCompare,
  onApplyOffer,
}: PackagesListPageProps) {
  const [filter, setFilter] = useState<PackageCategory>('all');
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const visible =
    filter === 'all'
      ? WEDDING_PACKAGES
      : WEDDING_PACKAGES.filter((p) => p.category === filter);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'Wedding Packages' }]}
      eyebrow="Curated Celebration Packages & Seasonal Offers"
      title="Transparent All-Inclusive Wedding Frameworks"
      subtitle="Select any package to open its complete multi-day breakdown, customizable add-ons, deposit schedule, and venue pairings."
      onNavigate={onNavigate}
      action={{
        label: 'Open Budget Estimator',
        onClick: () => onNavigate({ page: 'estimator' }),
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E6EC]">
          <div className="flex items-center gap-1 p-1 bg-[#F2F4F7] overflow-x-auto no-scrollbar">
            {FILTER_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilter(t.id)}
                className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  filter === t.id ? 'bg-[#0B1F3A] text-white' : 'text-slate-700 hover:text-[#0B1F3A]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          {compareIds.length >= 2 && (
            <button
              type="button"
              onClick={() => onOpenCompare(compareIds)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B1F3A] text-white text-xs font-semibold cursor-pointer"
            >
              <Scale className="w-4 h-4" />
              <span>Compare Selected ({compareIds.length})</span>
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {visible.map((pkg) => {
            const saved = shortlist.some((s) => s.id === `pkg-${pkg.id}`);
            const compared = compareIds.includes(pkg.id);
            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between p-7 border ${
                  pkg.featured
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-[#0B1F3A] border-[#E2E6EC]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={pkg.featured ? 'text-[#DEC082] font-medium' : 'text-[#83611F] font-medium'}>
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
                      aria-label={`Shortlist ${pkg.name}`}
                      className={`p-1 cursor-pointer ${
                        saved
                          ? pkg.featured
                            ? 'text-[#DEC082]'
                            : 'text-[#83611F]'
                          : pkg.featured
                          ? 'text-slate-300'
                          : 'text-slate-500'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold">{pkg.name}</h2>
                  <p className="font-display text-4xl font-semibold tabular-nums mt-3">
                    {formatCurrency(pkg.priceInr, currency)}
                    <span className="text-base font-sans font-normal opacity-75">++</span>
                  </p>
                  <p className={`text-xs mt-1 ${pkg.featured ? 'text-slate-300' : 'text-slate-600'}`}>
                    {pkg.guestRange} · {pkg.nights}
                  </p>
                  <p className={`mt-4 text-sm leading-relaxed ${pkg.featured ? 'text-slate-200' : 'text-slate-700'}`}>
                    {pkg.summary}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2 leading-snug">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.featured ? 'text-[#DEC082]' : 'text-[#83611F]'
                          }`}
                        />
                        <span className={pkg.featured ? 'text-slate-100' : 'text-slate-700'}>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-current/15 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'packages', id: pkg.id })}
                    className={`flex-1 py-2.5 px-3 text-xs font-semibold cursor-pointer ${
                      pkg.featured
                        ? 'bg-[#C5A059] text-[#071426] hover:bg-[#DEC082]'
                        : 'bg-[#0B1F3A] text-white hover:bg-[#122E54]'
                    }`}
                  >
                    Full Package Details
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCompare(pkg.id)}
                    className={`py-2.5 px-3 text-xs font-medium border cursor-pointer ${
                      compared
                        ? pkg.featured
                          ? 'border-[#DEC082] text-[#DEC082]'
                          : 'border-[#0B1F3A] text-[#0B1F3A] bg-[#F2F4F7]'
                        : pkg.featured
                        ? 'border-white/25 text-slate-200'
                        : 'border-[#CBD2DC] text-slate-700'
                    }`}
                  >
                    {compared ? 'Comparing' : 'Compare'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Seasonal offers */}
        <div className="mt-16 pt-10 border-t border-[#E2E6EC]">
          <h3 className="font-display text-3xl font-semibold text-[#0B1F3A] mb-6">
            Seasonal Privileges &amp; Early-Bird Offers
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEASONAL_OFFERS.map((offer) => (
              <div key={offer.id} className="p-6 bg-[#F8F9FB] border border-[#E2E6EC] flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#83611F]">{offer.period}</p>
                  <h4 className="mt-1.5 font-display text-2xl font-semibold text-[#0B1F3A]">{offer.title}</h4>
                  <p className="mt-1 text-sm font-semibold text-[#0B1F3A]">{offer.benefit}</p>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{offer.detail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onApplyOffer(offer.title)}
                  className="mt-5 self-start text-xs font-semibold text-[#0B1F3A] border-b border-[#0B1F3A] hover:text-[#83611F] pb-0.5 cursor-pointer"
                >
                  Apply Offer &amp; Request Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}

interface PackageDetailPageProps {
  pkg: WeddingPackage;
  currency: CurrencyCode;
  shortlist: ShortlistItem[];
  onToggleShortlist: (item: ShortlistItem) => void;
  onNavigate: (route: PageRoute) => void;
  onSelectForProposal: (pkg: WeddingPackage, chosenAddons: string[]) => void;
}

const OPTIONAL_ADDONS = [
  { id: 'baraat', label: 'Royal Baraat Fleet (Decorated Vintage Car, Ghodi, 4 Dholis & Cold Pyro)', priceInr: 145000 },
  { id: 'sangeet-av', label: 'Concert Line-Array Sound, LED Wall & Moving-Head Truss Rig', priceInr: 320000 },
  { id: 'yacht', label: 'Private Sunset Arabian Sea Yacht Charter (Up to 35 Guests)', priceInr: 185000 },
  { id: 'jain-maharaj', label: 'Dedicated Segregated Jain Kitchen Wing & Family Maharaj Lounge', priceInr: 95000 },
  { id: 'welcome-hampers', label: 'Artisanal Goa Cashew & Heirloom Mithai Room Hampers (Per 100 Rooms)', priceInr: 120000 },
];

export function PackageDetailPage({
  pkg,
  currency,
  shortlist,
  onToggleShortlist,
  onNavigate,
  onSelectForProposal,
}: PackageDetailPageProps) {
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const saved = shortlist.some((s) => s.id === `pkg-${pkg.id}`);

  const addonTotal = OPTIONAL_ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, a) => sum + a.priceInr,
    0
  );
  const combinedTotal = pkg.priceInr + addonTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const chosenLabels = OPTIONAL_ADDONS.filter((a) => selectedAddons.includes(a.id)).map(
    (a) => a.label
  );

  return (
    <SubPageShell
      breadcrumbs={[
        { label: 'Home', route: { page: 'home' } },
        { label: 'Packages', route: { page: 'packages' } },
        { label: pkg.name },
      ]}
      eyebrow={`${pkg.categoryLabel} · ${pkg.idealTraditions}`}
      title={pkg.name}
      subtitle={pkg.summary}
      onNavigate={onNavigate}
      action={{
        label: 'Request Custom Proposal',
        onClick: () => onSelectForProposal(pkg, chosenLabels),
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7: Full Inclusions + Add-ons configurator */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
                Complete Package Inclusions
              </h2>
              <ul className="mt-5 divide-y divide-[#E2E6EC] border-y border-[#E2E6EC]">
                {pkg.inclusions.map((inc) => (
                  <li key={inc} className="py-3.5 flex items-start gap-3 text-sm md:text-base text-slate-800">
                    <Check className="w-4 h-4 text-[#83611F] shrink-0 mt-1" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Package Specifications Matrix
              </h3>
              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F8F9FB] border border-[#E2E6EC] p-6 text-sm">
                <div>
                  <dt className="text-xs text-slate-600">Ceremony Venue</dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">{pkg.compare.ceremonyVenue}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Reception Venue</dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">{pkg.compare.receptionVenue}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Bridal &amp; Groom Suites</dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">{pkg.compare.bridalSuite}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Guest Room Allocation</dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">{pkg.compare.guestRooms}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Culinary Coverage</dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">{pkg.compare.culinary}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Floral &amp; Decor Credit</dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">{pkg.compare.floralDecor}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Spa &amp; Wellness</dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">{pkg.compare.spaWellness}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Airport Logistics</dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">{pkg.compare.airportTransfers}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Optional Bespoke Add-Ons
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Select enhancements to preview updated indicative package pricing and attach them to your inquiry.
              </p>
              <div className="mt-4 space-y-2.5">
                {OPTIONAL_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-center justify-between gap-4 p-4 border cursor-pointer transition-colors ${
                        checked ? 'border-[#0B1F3A] bg-[#F8F9FB]' : 'border-[#E2E6EC] bg-white'
                      }`}
                    >
                      <span className="flex items-start gap-3 text-sm text-[#0B1F3A]">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="mt-1 accent-[#0B1F3A]"
                        />
                        <span>{addon.label}</span>
                      </span>
                      <span className="text-xs font-semibold text-[#83611F] tabular-nums shrink-0">
                        + {formatCurrency(addon.priceInr, currency)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5: Live Package Quote Summary & Payment Milestones */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0B1F3A] text-white p-7 border border-[#1C4273]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-[#DEC082] font-medium">Configured Package Estimate</p>
                <button
                  type="button"
                  onClick={() =>
                    onToggleShortlist({
                      id: `pkg-${pkg.id}`,
                      kind: 'Package',
                      name: pkg.name,
                      meta: `${formatInrCompact(combinedTotal, currency)}++ · ${pkg.guestRange}`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs text-slate-200 hover:text-[#DEC082] cursor-pointer"
                >
                  <Bookmark className={`w-4 h-4 ${saved ? 'fill-current text-[#DEC082]' : ''}`} />
                  <span>{saved ? 'Shortlisted' : 'Save'}</span>
                </button>
              </div>

              <p className="font-display text-4xl font-semibold tabular-nums mt-2">
                {formatCurrency(combinedTotal, currency)}
                <span className="text-base font-sans font-normal text-slate-300">++</span>
              </p>
              <p className="text-xs text-slate-300 mt-1">
                {pkg.guestRange} · {pkg.nights} · Excludes Indian GST
              </p>

              <dl className="mt-5 pt-5 border-t border-white/15 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <dt className="text-slate-300">Base Package Tariff</dt>
                  <dd className="tabular-nums font-medium">{formatCurrency(pkg.priceInr, currency)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-300">Selected Add-Ons ({selectedAddons.length})</dt>
                  <dd className="tabular-nums font-medium">{formatCurrency(addonTotal, currency)}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onSelectForProposal(pkg, chosenLabels)}
                className="mt-6 w-full py-3 bg-[#C5A059] text-[#071426] text-sm font-semibold hover:bg-[#DEC082] cursor-pointer"
              >
                Lock Package &amp; Request Quote
              </button>
            </div>

            <div className="border border-[#E2E6EC] p-6 bg-[#F8F9FB]">
              <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                Standard Staged Payment Schedule
              </h3>
              <dl className="mt-4 space-y-3 text-xs text-slate-700">
                <div className="flex justify-between gap-4 pb-2 border-b border-[#E2E6EC]">
                  <dt className="font-semibold text-[#0B1F3A]">Contract Signing &amp; Date Lock</dt>
                  <dd className="tabular-nums">25% deposit</dd>
                </div>
                <div className="flex justify-between gap-4 pb-2 border-b border-[#E2E6EC]">
                  <dt className="font-semibold text-[#0B1F3A]">120 Days Prior to Arrival</dt>
                  <dd className="tabular-nums">35% milestone</dd>
                </div>
                <div className="flex justify-between gap-4 pb-2 border-b border-[#E2E6EC]">
                  <dt className="font-semibold text-[#0B1F3A]">30 Days Prior (Final Rooming)</dt>
                  <dd className="tabular-nums">30% milestone</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-semibold text-[#0B1F3A]">Check-Out Settlement</dt>
                  <dd className="tabular-nums">10% + actual extras</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}
