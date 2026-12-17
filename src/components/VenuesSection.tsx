import { useMemo, useState } from 'react';
import { Bookmark, Compass, LayoutGrid, Table2 } from 'lucide-react';
import { VENUES } from '../data/weddingData';
import type { ShortlistItem, Venue, VenueCategory } from '../types/wedding';
import { sqMToSqFt } from '../utils/format';
import { VenueArchitecturalPlate } from './ArchitecturalPlate';
import { ResilientImage } from './ResilientImage';

interface VenuesSectionProps {
  shortlist: ShortlistItem[];
  onToggleShortlist: (item: ShortlistItem) => void;
  onInspectVenue: (venue: Venue, initialTab?: 'details' | 'floorplan' | 'pano') => void;
}

const VENUE_FILTERS: { id: VenueCategory; label: string }[] = [
  { id: 'all', label: 'All Venues (8)' },
  { id: 'convention', label: 'Convention Hall' },
  { id: 'cliffside', label: 'Cliffside & Pool' },
  { id: 'beachfront', label: 'Beachfront' },
  { id: 'ballroom', label: 'Ballrooms' },
  { id: 'intimate', label: 'Intimate & Suites' },
];

export function VenuesSection({
  shortlist,
  onToggleShortlist,
  onInspectVenue,
}: VenuesSectionProps) {
  const [filter, setFilter] = useState<VenueCategory>('all');
  const [viewMode, setViewMode] = useState<'showcase' | 'table'>('showcase');
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [minGuests, setMinGuests] = useState(0);

  const filteredVenues = useMemo(() => {
    return VENUES.filter((v) => {
      const catOk = filter === 'all' || v.category === filter;
      const capMax = Math.max(v.capacities.banquet, v.capacities.cocktail, v.capacities.theater);
      return catOk && capMax >= minGuests;
    });
  }, [filter, minGuests]);

  const isSaved = (id: string) => shortlist.some((s) => s.id === `venue-${id}`);

  return (
    <section id="venues" className="py-20 lg:py-24 bg-[#F8F9FB] border-y border-[#E2E6EC]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#83611F] mb-2">
              Wedding Venues &amp; Capacity Chart
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.1]">
              Eight Distinct Indoor &amp; Coastal Settings
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              From barefoot golden-sand coves to our 7,800 m² pillarless GACH convention hall.
              Open any venue to inspect interactive floorplans and 360° panoramic previews.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-white border border-[#E2E6EC] shrink-0 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('showcase')}
              aria-pressed={viewMode === 'showcase'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                viewMode === 'showcase'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-700 hover:text-[#0B1F3A]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Showcase View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-700 hover:text-[#0B1F3A]'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>Capacity Chart</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E6EC]">
          <div className="flex items-center gap-1 p-1 bg-white border border-[#E2E6EC] overflow-x-auto no-scrollbar">
            {VENUE_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  filter === f.id
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs">
            <label className="flex items-center gap-2 text-slate-700">
              <span>Min. Guests</span>
              <select
                value={minGuests}
                onChange={(e) => setMinGuests(Number(e.target.value))}
                className="h-9 px-2.5 bg-white border border-[#CBD2DC] text-xs text-[#0B1F3A] tabular-nums"
              >
                <option value={0}>Any capacity</option>
                <option value={200}>200+</option>
                <option value={500}>500+</option>
                <option value={1000}>1,000+</option>
                <option value={2000}>2,000+</option>
              </select>
            </label>
            {viewMode === 'table' && (
              <div className="flex items-center gap-1 bg-white border border-[#CBD2DC] p-0.5">
                <button
                  type="button"
                  onClick={() => setUnit('metric')}
                  className={`px-2 py-1 text-xs font-medium cursor-pointer ${
                    unit === 'metric' ? 'bg-[#0B1F3A] text-white' : 'text-slate-600'
                  }`}
                >
                  m²
                </button>
                <button
                  type="button"
                  onClick={() => setUnit('imperial')}
                  className={`px-2 py-1 text-xs font-medium cursor-pointer ${
                    unit === 'imperial' ? 'bg-[#0B1F3A] text-white' : 'text-slate-600'
                  }`}
                >
                  sq.ft.
                </button>
              </div>
            )}
          </div>
        </div>

        {filteredVenues.length === 0 ? (
          <div className="mt-10 p-12 bg-white border border-[#E2E6EC] text-center">
            <p className="font-display text-2xl text-[#0B1F3A]">No venues match this filter</p>
            <p className="text-sm text-slate-600 mt-1">
              Try lowering the minimum guest requirement or switching to All Venues.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setMinGuests(0);
              }}
              className="mt-4 px-4 py-2 bg-[#0B1F3A] text-white text-xs font-medium cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'showcase' ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredVenues.map((venue, idx) => {
              const saved = isSaved(venue.id);
              const maxCap = Math.max(
                venue.capacities.banquet,
                venue.capacities.cocktail,
                venue.capacities.theater
              );
              return (
                <article
                  key={venue.id}
                  className={`bg-white border border-[#E2E6EC] flex flex-col justify-between ${
                    idx === 0 && filter === 'all' ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                  }`}
                >
                  <div
                    className={`cursor-pointer overflow-hidden ${
                      idx === 0 && filter === 'all'
                        ? 'md:col-span-7 min-h-[280px] md:min-h-[360px]'
                        : 'aspect-[16/10]'
                    }`}
                    onClick={() => onInspectVenue(venue, 'details')}
                  >
                    {venue.image ? (
                      <ResilientImage
                        src={venue.image}
                        alt={venue.name}
                        fallbackTitle={venue.shortName}
                        className="w-full h-full"
                        imgClassName="object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                      />
                    ) : (
                      <VenueArchitecturalPlate
                        variant={venue.plateVariant}
                        title={venue.shortName}
                        dimensions={venue.dimensionsM}
                        areaSqM={venue.areaSqM}
                        maxCap={maxCap}
                      />
                    )}
                  </div>

                  <div
                    className={`p-6 md:p-8 flex flex-col justify-between ${
                      idx === 0 && filter === 'all' ? 'md:col-span-5' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                        <span>
                          {venue.setting} · {venue.wing}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onToggleShortlist({
                              id: `venue-${venue.id}`,
                              kind: 'Venue',
                              name: venue.name,
                              meta: `${venue.setting} · Up to ${maxCap.toLocaleString('en-IN')} guests`,
                            })
                          }
                          aria-label={saved ? `Remove ${venue.name} from shortlist` : `Shortlist ${venue.name}`}
                          className={`p-1 cursor-pointer transition-colors ${
                            saved ? 'text-[#83611F]' : 'text-slate-500 hover:text-[#0B1F3A]'
                          }`}
                        >
                          <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold text-[#0B1F3A] leading-tight">
                        {venue.name}
                      </h3>
                      <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                        {venue.tagline}
                      </p>

                      {/* Clean numeric spec strip */}
                      <dl className="mt-5 pt-4 border-t border-[#E2E6EC] grid grid-cols-3 gap-3 text-xs tabular-nums">
                        <div>
                          <dt className="text-slate-600">Area</dt>
                          <dd className="font-semibold text-[#0B1F3A] mt-0.5">
                            {venue.areaSqM.toLocaleString('en-IN')} m²
                          </dd>
                        </div>
                        <div>
                          <dt className="text-slate-600">Banquet</dt>
                          <dd className="font-semibold text-[#0B1F3A] mt-0.5">
                            {venue.capacities.banquet.toLocaleString('en-IN')}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-slate-600">Cocktail</dt>
                          <dd className="font-semibold text-[#0B1F3A] mt-0.5">
                            {venue.capacities.cocktail.toLocaleString('en-IN')}
                          </dd>
                        </div>
                      </dl>

                      <p className="mt-4 text-xs text-slate-600">
                        Ideal for: {venue.idealFor.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#F2F4F7] flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onInspectVenue(venue, 'details')}
                        className="px-4 py-2 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Details &amp; Floorplan
                      </button>
                      <button
                        type="button"
                        onClick={() => onInspectVenue(venue, 'pano')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#83611F] hover:text-[#0B1F3A] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Compass className="w-3.5 h-3.5" />
                        <span>360° Preview</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Royal Cliff signature Venue Capacity & Dimensions Table */
          <div className="mt-8 bg-white border border-[#E2E6EC] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-[#0B1F3A] text-white text-xs font-medium">
                  <th className="py-3.5 px-5">Venue Name</th>
                  <th className="py-3.5 px-4">Setting</th>
                  <th className="py-3.5 px-4 text-right">
                    Area ({unit === 'metric' ? 'm²' : 'sq.ft.'})
                  </th>
                  <th className="py-3.5 px-4 text-right">Dimensions</th>
                  <th className="py-3.5 px-4 text-right">Ceiling</th>
                  <th className="py-3.5 px-4 text-right">Mandap</th>
                  <th className="py-3.5 px-4 text-right">Banquet</th>
                  <th className="py-3.5 px-4 text-right">Cocktail</th>
                  <th className="py-3.5 px-4 text-right">Theater</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6EC] text-sm">
                {filteredVenues.map((v) => (
                  <tr key={v.id} className="hover:bg-[#F8F9FB] transition-colors">
                    <td className="py-3.5 px-5">
                      <p className="font-semibold text-[#0B1F3A]">{v.name}</p>
                      <p className="text-xs text-slate-600">{v.wing}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-700">{v.setting}</td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-slate-800">
                      {unit === 'metric'
                        ? v.areaSqM.toLocaleString('en-IN')
                        : sqMToSqFt(v.areaSqM).toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-xs text-slate-700">
                      {v.dimensionsM}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-xs text-slate-700">
                      {v.ceilingM}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-slate-800">
                      {v.capacities.mandap.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-slate-800">
                      {v.capacities.banquet.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-slate-800">
                      {v.capacities.cocktail.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums font-semibold text-[#0B1F3A]">
                      {v.capacities.theater.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => onInspectVenue(v, 'floorplan')}
                        className="text-xs font-semibold text-[#83611F] hover:text-[#0B1F3A] underline underline-offset-4 whitespace-nowrap cursor-pointer"
                      >
                        Floorplan
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
