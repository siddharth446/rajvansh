import { useMemo, useState } from 'react';
import { Bookmark, Check } from 'lucide-react';
import { CULINARY_KITCHENS, HOTELS, IMAGES } from '../../data/weddingData';
import type { PageRoute } from '../../types/routing';
import type { CurrencyCode, DietaryTag, HotelProperty, ShortlistItem } from '../../types/wedding';
import { formatCurrency, sqMToSqFt } from '../../utils/format';
import { ResilientImage } from '../ResilientImage';
import { SubPageShell } from './SubPageShell';

const DIETARY_OPTIONS: DietaryTag[] = ['Pure Veg', 'Jain', 'Halal', 'Vegan', 'Gluten-Free', 'Seafood'];

export function DiningPage({
  initialKitchenId,
  onNavigate,
  onRequestTasting,
}: {
  initialKitchenId?: string;
  onNavigate: (route: PageRoute) => void;
  onRequestTasting: (kitchenName: string) => void;
}) {
  const [dietFilter, setDietFilter] = useState<DietaryTag | 'All'>('All');
  const [activeId, setActiveId] = useState(initialKitchenId ?? CULINARY_KITCHENS[0].id);

  const filtered = useMemo(() => {
    if (dietFilter === 'All') return CULINARY_KITCHENS;
    return CULINARY_KITCHENS.filter((k) => k.dietary.includes(dietFilter));
  }, [dietFilter]);

  const active = filtered.find((k) => k.id === activeId) ?? filtered[0] ?? CULINARY_KITCHENS[0];

  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'Culinary & Menus' }]}
      eyebrow="11 On-Site Restaurants · Segregated Pure Veg, Jain & Certified Halal"
      title="Royal Indian & Global Wedding Kitchens"
      subtitle="Every function menu is crafted after a private family tasting with Executive Culinary Director Chef Raghavendra Rao. Filter by dietary certification or browse full four-course banquet menus."
      onNavigate={onNavigate}
      action={{
        label: `Request Tasting (${active.name})`,
        onClick: () => onRequestTasting(active.name),
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 min-h-[280px]">
            <ResilientImage
              src={IMAGES.culinary}
              alt="Royal Indian wedding feast served in brass and copper vessels"
              fallbackTitle="Culinary Atelier"
              className="w-full h-full min-h-[300px]"
            />
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-6 bg-[#F8F9FB] border border-[#E2E6EC]">
              <p className="text-xs font-semibold text-[#83611F]">Jain &amp; Sattvik Protocol</p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#0B1F3A]">
                Zero Onion, Zero Garlic &amp; Chovihar
              </h2>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                Permanently segregated vegetarian wing with dedicated cookware, separate cold rooms,
                pre-sunset Chovihar dining, and supervision welcome for family Maharaj.
              </p>
            </div>
            <div className="p-6 bg-[#F8F9FB] border border-[#E2E6EC]">
              <p className="text-xs font-semibold text-[#83611F]">Certified Halal Brigade</p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#0B1F3A]">
                Authentic Awadhi &amp; Deccan Dastarkhwan
              </h2>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                Dedicated Halal meat sourcing verified by certification, slow-cooked copper deg dum
                biryani, live charcoal sigri kebabs, and formal silver-service Walima spreads.
              </p>
            </div>
            <div className="p-6 bg-[#F8F9FB] border border-[#E2E6EC]">
              <p className="text-xs font-semibold text-[#83611F]">Dawn Muhurtham Readiness</p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#0B1F3A]">
                4:30 AM Kitchen &amp; Sadhya Service
              </h2>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                Prepared for sunrise South Indian weddings with fresh Madurai jasmine coffee bars,
                kashi yatra refreshments, and 26-course banana-leaf Sadhyas.
              </p>
            </div>
            <div className="p-6 bg-[#F8F9FB] border border-[#E2E6EC]">
              <p className="text-xs font-semibold text-[#83611F]">Eggless Couture Patisserie</p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#0B1F3A]">
                Multi-Tier Cakes &amp; Mithai Trunks
              </h2>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                100% eggless custom wedding cakes, monogrammed room welcome hampers, and fresh daily
                kaju, pista, and gulkand mithai crafted on-site.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Kitchen Explorer */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E6EC]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-slate-600 mr-2">Dietary Filter:</span>
              {(['All', ...DIETARY_OPTIONS] as const).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setDietFilter(tag);
                    const next =
                      tag === 'All'
                        ? CULINARY_KITCHENS
                        : CULINARY_KITCHENS.filter((k) => k.dietary.includes(tag));
                    if (next.length && !next.some((k) => k.id === activeId)) {
                      setActiveId(next[0].id);
                    }
                  }}
                  className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                    dietFilter === tag
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-[#F2F4F7] text-slate-700 hover:text-[#0B1F3A]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {filtered.map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => setActiveId(k.id)}
                className={`text-left p-4 border cursor-pointer transition-colors ${
                  k.id === active.id
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-[#F8F9FB] text-[#0B1F3A] border-[#E2E6EC] hover:border-[#0B1F3A]'
                }`}
              >
                <p className="font-display text-lg font-semibold leading-tight">{k.name}</p>
                <p className={`text-[11px] mt-1 ${k.id === active.id ? 'text-[#DEC082]' : 'text-slate-600'}`}>
                  {k.cuisine}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-8 bg-[#F8F9FB] border border-[#E2E6EC] p-7 md:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2E6EC]">
              <div>
                <p className="text-xs font-semibold text-[#83611F]">
                  Led by {active.lead} · {active.dietary.join(' / ')}
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#0B1F3A]">
                  {active.name} — Sample Banquet Menu
                </h3>
                <p className="mt-2 text-sm text-slate-700 max-w-2xl">{active.description}</p>
              </div>
              <button
                type="button"
                onClick={() => onRequestTasting(active.name)}
                className="px-5 py-2.5 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Schedule Private Tasting
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
              <div>
                <h4 className="text-xs font-semibold text-[#83611F] pb-2 border-b border-[#E2E6EC]">
                  01. Starters &amp; Small Plates
                </h4>
                <ul className="mt-3 space-y-2 text-slate-700">
                  {active.sampleMenu.starters.map((i) => (
                    <li key={i} className="leading-snug">{i}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#83611F] pb-2 border-b border-[#E2E6EC]">
                  02. Signature Royal Mains
                </h4>
                <ul className="mt-3 space-y-2 text-slate-700">
                  {active.sampleMenu.mains.map((i) => (
                    <li key={i} className="leading-snug">{i}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#83611F] pb-2 border-b border-[#E2E6EC]">
                  03. Live Interactive Counters
                </h4>
                <ul className="mt-3 space-y-2 text-slate-700">
                  {active.sampleMenu.liveCounters.map((i) => (
                    <li key={i} className="leading-snug">{i}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#83611F] pb-2 border-b border-[#E2E6EC]">
                  04. Heirloom Mithai &amp; Desserts
                </h4>
                <ul className="mt-3 space-y-2 text-slate-700">
                  {active.sampleMenu.desserts.map((i) => (
                    <li key={i} className="leading-snug">{i}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}

export function HotelsListPage({
  currency,
  shortlist,
  onToggleShortlist,
  onNavigate,
  onRequestRoomBlock,
}: {
  currency: CurrencyCode;
  shortlist: ShortlistItem[];
  onToggleShortlist: (item: ShortlistItem) => void;
  onNavigate: (route: PageRoute) => void;
  onRequestRoomBlock: (hotelName: string) => void;
}) {
  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'Hotels & Suites' }]}
      eyebrow="1,020 Rooms & Suites Across One Private Coastal Campus"
      title="Four Five-Star Hotels for Every Generation"
      subtitle="Keep college friends, extended relatives, parents, and the couple within a two-minute buggy ride of every ceremony while matching each family group's comfort and budget."
      onNavigate={onNavigate}
      action={{
        label: 'Request Combined Room Block',
        onClick: () => onRequestRoomBlock('Multi-Hotel Wedding Room Block'),
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {HOTELS.map((hotel) => {
            const saved = shortlist.some((s) => s.id === `hotel-${hotel.id}`);
            return (
              <article key={hotel.id} className="border border-[#E2E6EC] bg-white flex flex-col justify-between">
                <div>
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#E2E6EC] group">
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'hotels', id: hotel.id })}
                      className="block w-full h-full cursor-pointer text-left"
                    >
                      <ResilientImage
                        src={hotel.image}
                        alt={hotel.imageAlt}
                        fallbackTitle={hotel.name}
                        className="w-full h-full"
                        imgClassName="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>
                  </div>
                  <div className="p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#83611F] font-medium tabular-nums">
                          {hotel.tier} · {hotel.totalRooms} Keys · {hotel.distanceMeters}
                        </p>
                        <h2 className="mt-1 font-display text-3xl font-semibold text-[#0B1F3A]">
                          {hotel.name}
                        </h2>
                        <p className="font-display text-2xl font-semibold text-[#0B1F3A] tabular-nums mt-1">
                          From {formatCurrency(hotel.rateInr, currency)}
                          <span className="text-xs font-sans font-normal text-slate-600"> / night (wedding tariff)</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onToggleShortlist({
                            id: `hotel-${hotel.id}`,
                            kind: 'Hotel',
                            name: hotel.name,
                            meta: `${hotel.totalRooms} keys · From ${formatCurrency(hotel.rateInr, currency)}/nt`,
                          })
                        }
                        aria-label={`Shortlist ${hotel.name}`}
                        className={`p-1.5 cursor-pointer ${saved ? 'text-[#83611F]' : 'text-slate-500'}`}
                      >
                        <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <p className="mt-3 text-sm text-slate-700 leading-relaxed">{hotel.description}</p>
                    <p className="mt-3 text-xs text-slate-600">
                      Ideal for: <strong className="text-[#0B1F3A]">{hotel.idealFor}</strong>
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      On-site dining: <span className="text-[#0B1F3A]">{hotel.diningOutlets.join(' · ')}</span>
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#E2E6EC] space-y-2 text-xs">
                      {hotel.roomTypes.map((rt) => (
                        <div key={rt.name} className="flex justify-between gap-3">
                          <span className="font-medium text-[#0B1F3A]">
                            {rt.name} <span className="text-slate-500 font-normal">({rt.bedding})</span>
                          </span>
                          <span className="text-slate-600 tabular-nums shrink-0">
                            {rt.sizeSqM} m² ({sqMToSqFt(rt.sizeSqM)} sq.ft.) · {rt.view}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-7 pb-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'hotels', id: hotel.id })}
                    className="flex-1 py-2.5 px-4 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] cursor-pointer"
                  >
                    Inspect Room Categories
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestRoomBlock(hotel.name)}
                    className="py-2.5 px-4 border border-[#CBD2DC] text-[#0B1F3A] text-xs font-semibold hover:border-[#0B1F3A] cursor-pointer"
                  >
                    Hold Block
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Comparison strip */}
        <div className="bg-[#F8F9FB] border border-[#E2E6EC] p-7">
          <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
            Wedding Group Hospitality Privileges (Included Across All 4 Hotels)
          </h2>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm text-slate-700">
            {[
              'Dedicated wedding welcome desk with express key handover & aarti',
              '24-hour complimentary electric buggy shuttles across the 64-acre cliff',
              'Early check-in & late checkout priority for the couple & parents',
              'Complimentary morning breakfast buffet & late-night chai lounge',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#83611F] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}

export function HotelDetailPage({
  hotel,
  currency,
  onNavigate,
  onRequestRoomBlock,
}: {
  hotel: HotelProperty;
  currency: CurrencyCode;
  onNavigate: (route: PageRoute) => void;
  onRequestRoomBlock: (hotelName: string) => void;
}) {
  const others = HOTELS.filter((h) => h.id !== hotel.id);

  return (
    <SubPageShell
      breadcrumbs={[
        { label: 'Home', route: { page: 'home' } },
        { label: 'Hotels', route: { page: 'hotels' } },
        { label: hotel.name },
      ]}
      eyebrow={`${hotel.tier} · ${hotel.totalRooms} Keys · ${hotel.elevationNote}`}
      title={hotel.name}
      subtitle={hotel.description}
      onNavigate={onNavigate}
      action={{
        label: `Request Room Block (${formatCurrency(hotel.rateInr, currency)}/nt)`,
        onClick: () => onRequestRoomBlock(hotel.name),
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 border border-[#E2E6EC] bg-white">
            <div className="aspect-[4/3] overflow-hidden border-b border-[#E2E6EC]">
              <ResilientImage
                src={hotel.image}
                alt={hotel.imageAlt}
                fallbackTitle={hotel.name}
                className="w-full h-full"
              />
            </div>
            <div className="p-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-slate-600">Total Inventory</span>
                <span className="font-semibold text-[#0B1F3A] tabular-nums">{hotel.totalRooms} Rooms &amp; Suites</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-600">Wedding Block Rate</span>
                <span className="font-semibold text-[#83611F] tabular-nums">
                  From {formatCurrency(hotel.rateInr, currency)}++ / night
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-600">Venue Proximity</span>
                <span className="font-semibold text-[#0B1F3A] text-right">{hotel.distanceMeters}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-600">Timings</span>
                <span className="font-medium text-[#0B1F3A] text-right">{hotel.checkInOut}</span>
              </div>
              <div className="pt-3 border-t border-[#E2E6EC]">
                <p className="text-xs text-slate-600">Swimming Pool &amp; Leisure Access</p>
                <p className="font-medium text-[#0B1F3A] mt-0.5">{hotel.poolAccess}</p>
              </div>
              <div className="pt-3 border-t border-[#E2E6EC]">
                <p className="text-xs text-slate-600">Dining Outlets in This Wing</p>
                <p className="font-medium text-[#0B1F3A] mt-0.5">{hotel.diningOutlets.join(' · ')}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
                Room &amp; Suite Categories
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Ideal for: {hotel.idealFor}
              </p>
              <div className="mt-6 space-y-4">
                {hotel.roomTypes.map((rt) => (
                  <div key={rt.name} className="p-6 border border-[#E2E6EC] bg-[#F8F9FB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">{rt.name}</h3>
                      <p className="text-xs text-slate-700 mt-1">
                        {rt.bedding} · Orientation: {rt.view} · Private balcony
                      </p>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <p className="font-semibold text-[#0B1F3A] tabular-nums">
                        {rt.sizeSqM} m² ({sqMToSqFt(rt.sizeSqM)} sq.ft.)
                      </p>
                      <p className="text-xs text-[#83611F]">{rt.maxGuests}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-white border border-[#E2E6EC]">
              <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Property &amp; Hospitality Highlights
              </h3>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                {hotel.wingHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#83611F] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onRequestRoomBlock(hotel.name)}
              className="px-6 py-3 bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#122E54] cursor-pointer"
            >
              Hold Wedding Block at {hotel.name}
            </button>
          </div>
        </div>

        <div className="pt-8 border-t border-[#E2E6EC]">
          <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-5">
            Sister Properties on the Same Campus
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => onNavigate({ page: 'hotels', id: o.id })}
                className="text-left border border-[#E2E6EC] hover:border-[#0B1F3A] cursor-pointer overflow-hidden bg-white"
              >
                <div className="aspect-[16/9] overflow-hidden border-b border-[#E2E6EC]">
                  <ResilientImage src={o.image} alt={o.imageAlt} fallbackTitle={o.name} className="w-full h-full" />
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#83611F] tabular-nums">{o.totalRooms} keys · From {formatCurrency(o.rateInr, currency)}/nt</p>
                  <p className="font-display text-xl font-semibold text-[#0B1F3A] mt-0.5">{o.name}</p>
                  <p className="text-xs text-slate-600 mt-1">{o.idealFor}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}
