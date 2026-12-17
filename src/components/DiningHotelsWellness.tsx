import { useMemo, useState } from 'react';
import { Bookmark } from 'lucide-react';
import {
  CULINARY_KITCHENS,
  HOTELS,
  IMAGES,
  TEAM_MEMBERS,
  WELLNESS_ITEMS,
} from '../data/weddingData';
import type { PageRoute } from '../types/routing';
import type { CurrencyCode, DietaryTag, ShortlistItem } from '../types/wedding';
import { formatCurrency } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface DiningHotelsWellnessProps {
  currency: CurrencyCode;
  shortlist: ShortlistItem[];
  onToggleShortlist: (item: ShortlistItem) => void;
  onRequestTasting: (kitchenName: string) => void;
  onRequestRoomBlock: (hotelName: string) => void;
  onConsultDirector: (directorName: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const DIETARY_OPTIONS: DietaryTag[] = ['Pure Veg', 'Jain', 'Halal', 'Vegan', 'Gluten-Free', 'Seafood'];

export function DiningHotelsWellness({
  currency,
  shortlist,
  onToggleShortlist,
  onRequestTasting,
  onRequestRoomBlock,
  onConsultDirector,
  onNavigate,
}: DiningHotelsWellnessProps) {
  const [dietFilter, setDietFilter] = useState<DietaryTag | 'All'>('All');
  const [activeKitchenId, setActiveKitchenId] = useState(CULINARY_KITCHENS[0].id);
  const [wellnessTab, setWellnessTab] = useState<'spa' | 'leisure'>('spa');

  const filteredKitchens = useMemo(() => {
    if (dietFilter === 'All') return CULINARY_KITCHENS;
    return CULINARY_KITCHENS.filter((k) => k.dietary.includes(dietFilter));
  }, [dietFilter]);

  const activeKitchen =
    filteredKitchens.find((k) => k.id === activeKitchenId) ?? filteredKitchens[0] ?? CULINARY_KITCHENS[0];

  const wellnessList = WELLNESS_ITEMS.filter((w) => w.club === wellnessTab);

  return (
    <>
      {/* Culinary Excellence */}
      <section id="dining" className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-[#83611F] mb-2">
                  Culinary Excellence · 11 On-Site Restaurants
                </p>
                <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.1]">
                  Royal Indian &amp; Global Banquet Kitchens
                </h2>
                <p className="mt-4 text-base text-slate-700 leading-relaxed">
                  Every wedding begins with an unforgettable feast. Our six specialist banquet
                  brigades honor strict vegetarian, zero-onion-garlic Jain, certified Halal, and
                  regional coastal traditions—led by Executive Culinary Director Chef Raghavendra Rao.
                </p>
              </div>
              <div className="mt-8 aspect-[4/3]">
                <ResilientImage
                  src={IMAGES.culinary}
                  alt="Royal Indian wedding banquet served in hammered brass and copper vessels with saffron biryani and artisanal mithai"
                  fallbackTitle="Maharani Signature"
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              {/* Dietary filter */}
              <div className="flex flex-wrap items-center gap-1.5 pb-4 border-b border-[#E2E6EC]">
                <span className="text-xs text-slate-600 mr-2">Filter dietary:</span>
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
                      if (next.length && !next.some((k) => k.id === activeKitchenId)) {
                        setActiveKitchenId(next[0].id);
                      }
                    }}
                    className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      dietFilter === tag
                        ? 'bg-[#0B1F3A] text-white'
                        : 'bg-[#F2F4F7] text-slate-700 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* Kitchen selector tabs */}
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {filteredKitchens.map((k) => {
                  const selected = k.id === activeKitchen.id;
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => setActiveKitchenId(k.id)}
                      className={`text-left p-3.5 border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                          : 'bg-[#F8F9FB] text-[#0B1F3A] border-[#E2E6EC] hover:border-[#0B1F3A]'
                      }`}
                    >
                      <p className="font-display text-lg font-semibold leading-tight truncate">
                        {k.name}
                      </p>
                      <p className={`text-[11px] mt-0.5 truncate ${selected ? 'text-[#DEC082]' : 'text-slate-600'}`}>
                        {k.cuisine}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active kitchen sample menu */}
              <div className="mt-6 flex-1 bg-[#F8F9FB] border border-[#E2E6EC] p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-600">
                    Led by {activeKitchen.lead} · {activeKitchen.dietary.join(' / ')}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl md:text-3xl font-semibold text-[#0B1F3A]">
                    {activeKitchen.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    {activeKitchen.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                    <div>
                      <h4 className="text-xs font-semibold text-[#83611F] pb-1.5 border-b border-[#E2E6EC]">
                        Signature Starters
                      </h4>
                      <ul className="mt-2.5 space-y-1.5 text-slate-700">
                        {activeKitchen.sampleMenu.starters.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[#83611F] pb-1.5 border-b border-[#E2E6EC]">
                        Royal Mains
                      </h4>
                      <ul className="mt-2.5 space-y-1.5 text-slate-700">
                        {activeKitchen.sampleMenu.mains.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[#83611F] pb-1.5 border-b border-[#E2E6EC]">
                        Live Interactive Counters
                      </h4>
                      <ul className="mt-2.5 space-y-1.5 text-slate-700">
                        {activeKitchen.sampleMenu.liveCounters.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[#83611F] pb-1.5 border-b border-[#E2E6EC]">
                        Mithai &amp; Desserts
                      </h4>
                      <ul className="mt-2.5 space-y-1.5 text-slate-700">
                        {activeKitchen.sampleMenu.desserts.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E2E6EC] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'dining', id: activeKitchen.id })}
                    className="text-xs font-semibold text-[#83611F] border-b border-[#83611F] hover:text-[#0B1F3A] pb-0.5 cursor-pointer"
                  >
                    Open Full Culinary Guide
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestTasting(activeKitchen.name)}
                    className="px-4 py-2 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Request Menu Tasting
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Five-Star Hotels (1,020 Rooms & Suites) */}
      <section id="accommodations" className="py-20 lg:py-24 bg-[#F8F9FB] border-y border-[#E2E6EC]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#83611F] mb-2">
              Accommodations · 1,020 Keys Across Four Properties
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.1]">
              Four Five-Star Hotels on One Private Cliff
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              Mix and match wedding room blocks across four distinct luxury tiers—from vibrant
              coastal rooms for college friends to butler-serviced suites for parents and the couple.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {HOTELS.map((hotel) => {
              const saved = shortlist.some((s) => s.id === `hotel-${hotel.id}`);
              return (
                <article
                  key={hotel.id}
                  className="bg-white border border-[#E2E6EC] flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden border-b border-[#E2E6EC] relative group">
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

                    <div className="p-5">
                      <p className="text-[11px] font-medium text-[#83611F] tabular-nums">
                        {hotel.tier} · {hotel.totalRooms} Keys
                      </p>
                      <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#0B1F3A] leading-tight">
                        {hotel.name}
                      </h3>

                      <div className="mt-3 flex items-start justify-between gap-2 pb-3 border-b border-[#F2F4F7]">
                        <div>
                          <p className="text-[11px] text-slate-600">Wedding block from</p>
                          <p className="font-display text-2xl font-semibold text-[#0B1F3A] tabular-nums">
                            {formatCurrency(hotel.rateInr, currency)}
                            <span className="text-xs font-sans font-normal text-slate-600"> / night</span>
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
                          aria-label={saved ? `Remove ${hotel.name} from shortlist` : `Shortlist ${hotel.name}`}
                          className={`p-1 cursor-pointer transition-colors ${
                            saved ? 'text-[#83611F]' : 'text-slate-500 hover:text-[#0B1F3A]'
                          }`}
                        >
                          <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      <p className="mt-3 text-xs text-slate-700 leading-relaxed">
                        {hotel.description}
                      </p>

                      <p className="mt-2.5 text-[11px] font-medium text-[#0B1F3A]">
                        {hotel.distanceMeters}
                      </p>

                      <div className="mt-3 pt-3 border-t border-[#F2F4F7] space-y-1.5 text-xs">
                        {hotel.roomTypes.map((rt) => (
                          <div key={rt.name} className="flex justify-between gap-2 text-slate-700">
                            <span className="truncate">{rt.name}</span>
                            <span className="text-slate-500 tabular-nums shrink-0">{rt.sizeSqM} m²</span>
                          </div>
                        ))}
                      </div>

                      <p className="mt-3 text-[11px] text-[#83611F] leading-snug">
                        Dining: {hotel.diningOutlets.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 flex gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'hotels', id: hotel.id })}
                      className="flex-1 py-2.5 px-3 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] transition-colors cursor-pointer"
                    >
                      Room Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestRoomBlock(hotel.name)}
                      className="py-2.5 px-3 border border-[#CBD2DC] text-[#0B1F3A] text-xs font-semibold hover:border-[#0B1F3A] transition-colors cursor-pointer"
                    >
                      Block
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-slate-600 tabular-nums">
            Plus 34 private Oceanfront Reserve Residences available for extended VIP family buyouts (1,020 total estate keys).
          </p>
        </div>
      </section>

      {/* AyurCliff Spa, Khel Leisure Club & Dedicated Wedding Team */}
      <section id="wellness" className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#83611F] mb-2">
                Wellness, Bridal Spa &amp; Guest Recreation
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.1]">
                Beyond the Ceremonies
              </h2>
              <p className="mt-3 text-base text-slate-700 leading-relaxed">
                Keep every guest delighted between functions—from pre-bridal Ayurvedic rituals at
                AyurCliff Spa to spirited Bride vs. Groom cricket matches and sunset yacht sails at
                Khel &amp; Leisure Club.
              </p>

              <div className="mt-6 flex items-center gap-1 p-1 bg-[#F2F4F7] w-fit">
                <button
                  type="button"
                  onClick={() => setWellnessTab('spa')}
                  className={`px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    wellnessTab === 'spa'
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-700 hover:text-[#0B1F3A]'
                  }`}
                >
                  AyurCliff Spa (18 Suites)
                </button>
                <button
                  type="button"
                  onClick={() => setWellnessTab('leisure')}
                  className={`px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    wellnessTab === 'leisure'
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-700 hover:text-[#0B1F3A]'
                  }`}
                >
                  Khel &amp; Leisure Club
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {wellnessList.map((item) => (
                <div key={item.id} className="p-6 border border-[#E2E6EC] bg-[#F8F9FB]">
                  <p className="text-xs text-[#83611F] font-medium">
                    {item.duration} · {item.guests}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0B1F3A]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dedicated Romance & Wedding Team */}
          <div className="mt-20 pt-14 border-t border-[#E2E6EC]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#83611F] mb-2">
                  Your Dedicated Wedding Specialists
                </p>
                <h3 className="font-display text-3xl md:text-4xl font-semibold text-[#0B1F3A]">
                  Meet the Romance &amp; Operations Team
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'wellness' })}
                className="text-xs font-semibold text-[#83611F] border-b border-[#83611F] pb-0.5 cursor-pointer"
              >
                Explore Full Spa, Club &amp; Team Page
              </button>
            </div>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.id}
                  className="p-6 border border-[#E2E6EC] bg-white flex flex-col justify-between"
                >
                  <div>
                    <div className="w-14 h-14 bg-[#0B1F3A] text-[#DEC082] font-display text-2xl font-semibold flex items-center justify-center">
                      {member.initials}
                    </div>
                    <h4 className="mt-4 font-display text-2xl font-semibold text-[#0B1F3A]">
                      {member.name}
                    </h4>
                    <p className="text-xs font-semibold text-[#83611F] mt-0.5">{member.role}</p>
                    <p className="text-xs text-slate-600 mt-2">{member.experience}</p>
                    <p className="text-xs text-slate-700 mt-3 leading-relaxed">{member.specialty}</p>
                    <p className="text-[11px] text-slate-500 mt-3">Languages: {member.languages}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onConsultDirector(member.name)}
                    className="mt-5 self-start text-xs font-semibold text-[#0B1F3A] border-b border-[#0B1F3A] hover:text-[#83611F] hover:border-[#83611F] pb-0.5 transition-colors cursor-pointer"
                  >
                    Schedule Consultation
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
