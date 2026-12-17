import { useEffect, useRef, useState } from 'react';
import { Bookmark, Check, Compass, LayoutGrid, Table2 } from 'lucide-react';
import { VENUES } from '../../data/weddingData';
import type { PageRoute } from '../../types/routing';
import type { FloorplanMode, ShortlistItem, Venue, VenueCategory } from '../../types/wedding';
import { sqMToSqFt } from '../../utils/format';
import { InteractiveFloorplanDiagram, VenueArchitecturalPlate } from '../ArchitecturalPlate';
import { ResilientImage } from '../ResilientImage';
import { SubPageShell } from './SubPageShell';

const VENUE_FILTERS: { id: VenueCategory; label: string }[] = [
  { id: 'all', label: 'All Venues (8)' },
  { id: 'convention', label: 'Convention Hall' },
  { id: 'cliffside', label: 'Cliffside & Pool' },
  { id: 'beachfront', label: 'Beachfront' },
  { id: 'ballroom', label: 'Ballrooms' },
  { id: 'intimate', label: 'Intimate & Suites' },
];

interface VenuesListPageProps {
  shortlist: ShortlistItem[];
  onToggleShortlist: (item: ShortlistItem) => void;
  onNavigate: (route: PageRoute) => void;
}

export function VenuesListPage({
  shortlist,
  onToggleShortlist,
  onNavigate,
}: VenuesListPageProps) {
  const [filter, setFilter] = useState<VenueCategory>('all');
  const [viewMode, setViewMode] = useState<'showcase' | 'table'>('showcase');
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [minGuests, setMinGuests] = useState(0);

  const filtered = VENUES.filter((v) => {
    const catOk = filter === 'all' || v.category === filter;
    const capMax = Math.max(v.capacities.banquet, v.capacities.cocktail, v.capacities.theater);
    return catOk && capMax >= minGuests;
  });

  const isSaved = (id: string) => shortlist.some((s) => s.id === `venue-${id}`);

  return (
    <SubPageShell
      breadcrumbs={[{ label: 'Home', route: { page: 'home' } }, { label: 'Wedding Venues' }]}
      eyebrow="Venues & Capacity Directory · 26,000 m² Total Event Space"
      title="Eight Coastal, Cliffside & Ballroom Venues"
      subtitle="Explore full technical dimensions, seating configurations, sound curfews, and guaranteed indoor rain contingencies. Click any venue to open its complete architectural dossier."
      onNavigate={onNavigate}
      action={{
        label: 'Check Venue Availability',
        onClick: () => onNavigate({ page: 'inquiry' }),
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E2E6EC]">
          <div className="flex items-center gap-1 p-1 bg-[#F2F4F7] overflow-x-auto no-scrollbar">
            {VENUE_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === f.id ? 'bg-[#0B1F3A] text-white' : 'text-slate-700 hover:text-[#0B1F3A]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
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
            <div className="flex items-center gap-1 p-1 bg-[#F2F4F7]">
              <button
                type="button"
                onClick={() => setViewMode('showcase')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  viewMode === 'showcase' ? 'bg-white text-[#0B1F3A]' : 'text-slate-600'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  viewMode === 'table' ? 'bg-white text-[#0B1F3A]' : 'text-slate-600'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>Capacity Matrix</span>
              </button>
            </div>
            {viewMode === 'table' && (
              <div className="flex items-center gap-1 bg-[#F2F4F7] p-1">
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

        {viewMode === 'showcase' ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((venue) => {
              const saved = isSaved(venue.id);
              const maxCap = Math.max(
                venue.capacities.banquet,
                venue.capacities.cocktail,
                venue.capacities.theater
              );
              return (
                <article
                  key={venue.id}
                  className="bg-white border border-[#E2E6EC] flex flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'venues', id: venue.id })}
                    className="block w-full aspect-[16/10] overflow-hidden text-left cursor-pointer"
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
                  </button>

                  <div className="p-7 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                        <span>{venue.setting} · {venue.wing}</span>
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
                          className={`p-1 cursor-pointer ${saved ? 'text-[#83611F]' : 'text-slate-500 hover:text-[#0B1F3A]'}`}
                          aria-label={`Shortlist ${venue.name}`}
                        >
                          <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                      <h2 className="mt-2 font-display text-3xl font-semibold text-[#0B1F3A]">
                        {venue.name}
                      </h2>
                      <p className="mt-2 text-sm text-slate-700 leading-relaxed">{venue.description}</p>
                      <dl className="mt-5 pt-4 border-t border-[#E2E6EC] grid grid-cols-4 gap-3 text-xs tabular-nums">
                        <div>
                          <dt className="text-slate-600">Area</dt>
                          <dd className="font-semibold text-[#0B1F3A] mt-0.5">{venue.areaSqM.toLocaleString('en-IN')} m²</dd>
                        </div>
                        <div>
                          <dt className="text-slate-600">Mandap</dt>
                          <dd className="font-semibold text-[#0B1F3A] mt-0.5">{venue.capacities.mandap.toLocaleString('en-IN')}</dd>
                        </div>
                        <div>
                          <dt className="text-slate-600">Banquet</dt>
                          <dd className="font-semibold text-[#0B1F3A] mt-0.5">{venue.capacities.banquet.toLocaleString('en-IN')}</dd>
                        </div>
                        <div>
                          <dt className="text-slate-600">Cocktail</dt>
                          <dd className="font-semibold text-[#0B1F3A] mt-0.5">{venue.capacities.cocktail.toLocaleString('en-IN')}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#F2F4F7] flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'venues', id: venue.id, tab: 'details' })}
                        className="px-4 py-2 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] cursor-pointer"
                      >
                        Open Venue Dossier
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'venues', id: venue.id, tab: 'floorplan' })}
                        className="px-4 py-2 border border-[#CBD2DC] text-[#0B1F3A] text-xs font-semibold hover:border-[#0B1F3A] cursor-pointer"
                      >
                        Floorplans
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'venues', id: venue.id, tab: 'pano' })}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#83611F] hover:text-[#0B1F3A] cursor-pointer"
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
          <div className="mt-8 bg-white border border-[#E2E6EC] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-[#0B1F3A] text-white text-xs font-medium">
                  <th className="py-3.5 px-5">Venue Name</th>
                  <th className="py-3.5 px-4">Setting</th>
                  <th className="py-3.5 px-4 text-right">Area ({unit === 'metric' ? 'm²' : 'sq.ft.'})</th>
                  <th className="py-3.5 px-4 text-right">Dimensions</th>
                  <th className="py-3.5 px-4 text-right">Ceiling</th>
                  <th className="py-3.5 px-4 text-right">Mandap</th>
                  <th className="py-3.5 px-4 text-right">Banquet</th>
                  <th className="py-3.5 px-4 text-right">Cocktail</th>
                  <th className="py-3.5 px-4 text-right">Theater</th>
                  <th className="py-3.5 px-5 text-right">Full Page</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6EC] text-sm">
                {filtered.map((v) => (
                  <tr key={v.id} className="hover:bg-[#F8F9FB]">
                    <td className="py-3.5 px-5">
                      <p className="font-semibold text-[#0B1F3A]">{v.name}</p>
                      <p className="text-xs text-slate-600">{v.wing}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-700">{v.setting}</td>
                    <td className="py-3.5 px-4 text-right tabular-nums">
                      {unit === 'metric' ? v.areaSqM.toLocaleString('en-IN') : sqMToSqFt(v.areaSqM).toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-xs">{v.dimensionsM}</td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-xs">{v.ceilingM}</td>
                    <td className="py-3.5 px-4 text-right tabular-nums">{v.capacities.mandap.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 px-4 text-right tabular-nums">{v.capacities.banquet.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 px-4 text-right tabular-nums">{v.capacities.cocktail.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 px-4 text-right tabular-nums font-semibold">{v.capacities.theater.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'venues', id: v.id })}
                        className="text-xs font-semibold text-[#83611F] hover:text-[#0B1F3A] underline underline-offset-4 cursor-pointer"
                      >
                        View Dossier
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </SubPageShell>
  );
}

interface VenueDetailPageProps {
  venue: Venue;
  initialTab?: 'details' | 'floorplan' | 'pano';
  shortlist: ShortlistItem[];
  onToggleShortlist: (item: ShortlistItem) => void;
  onNavigate: (route: PageRoute) => void;
  onHoldVenue: (venue: Venue) => void;
}

export function VenueDetailPage({
  venue,
  initialTab = 'details',
  shortlist,
  onToggleShortlist,
  onNavigate,
  onHoldVenue,
}: VenueDetailPageProps) {
  const [fpMode, setFpMode] = useState<FloorplanMode>('mandap');
  const [panX, setPanX] = useState(50);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startPan = useRef(50);

  useEffect(() => {
    setPanX(50);
  }, [venue.id]);

  useEffect(() => {
    if (initialTab === 'floorplan') {
      document.getElementById('venue-floorplan-block')?.scrollIntoView({ behavior: 'smooth' });
    } else if (initialTab === 'pano') {
      document.getElementById('venue-pano-block')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [initialTab, venue.id]);

  const maxCap = Math.max(venue.capacities.banquet, venue.capacities.cocktail, venue.capacities.theater);
  const saved = shortlist.some((s) => s.id === `venue-${venue.id}`);
  const related = VENUES.filter((v) => v.id !== venue.id).slice(0, 3);

  return (
    <SubPageShell
      breadcrumbs={[
        { label: 'Home', route: { page: 'home' } },
        { label: 'Venues', route: { page: 'venues' } },
        { label: venue.shortName },
      ]}
      eyebrow={`${venue.categoryLabel} · ${venue.setting} · ${venue.wing}`}
      title={venue.name}
      subtitle={venue.tagline}
      onNavigate={onNavigate}
      action={{
        label: `Request Hold for ${venue.shortName}`,
        onClick: () => onHoldVenue(venue),
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-14 space-y-14">
        {/* Hero visual + Technical Spec Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 min-h-[340px]">
            {venue.image ? (
              <ResilientImage
                src={venue.image}
                alt={venue.name}
                fallbackTitle={venue.shortName}
                className="w-full h-full min-h-[360px]"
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

          <div className="lg:col-span-5 bg-[#F8F9FB] border border-[#E2E6EC] p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E2E6EC]">
                <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                  Technical Specifications
                </h2>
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
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
                    saved ? 'text-[#83611F]' : 'text-slate-700 hover:text-[#0B1F3A]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                  <span>{saved ? 'Shortlisted' : 'Shortlist'}</span>
                </button>
              </div>

              <dl className="mt-4 divide-y divide-[#E2E6EC] text-sm tabular-nums">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-600">Floor Area</dt>
                  <dd className="font-semibold text-[#0B1F3A]">
                    {venue.areaSqM.toLocaleString('en-IN')} m² ({sqMToSqFt(venue.areaSqM).toLocaleString('en-IN')} sq.ft.)
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-600">Dimensions</dt>
                  <dd className="font-semibold text-[#0B1F3A]">{venue.dimensionsM}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-600">Ceiling / Clearance</dt>
                  <dd className="font-semibold text-[#0B1F3A]">{venue.ceilingM}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-600">Mandap / Ceremony</dt>
                  <dd className="font-semibold text-[#0B1F3A]">{venue.capacities.mandap.toLocaleString('en-IN')} guests</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-600">Seated Round Banquet</dt>
                  <dd className="font-semibold text-[#0B1F3A]">{venue.capacities.banquet.toLocaleString('en-IN')} guests</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-600">Cocktail / Standing</dt>
                  <dd className="font-semibold text-[#0B1F3A]">{venue.capacities.cocktail.toLocaleString('en-IN')} guests</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-600">Theater / Sangeet</dt>
                  <dd className="font-semibold text-[#0B1F3A]">{venue.capacities.theater.toLocaleString('en-IN')} guests</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-600">Music Curfew</dt>
                  <dd className="font-semibold text-[#0B1F3A]">{venue.soundCurfew}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-600">Rain Backup</dt>
                  <dd className="font-semibold text-[#0B1F3A] text-right">{venue.rainBackup}</dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={() => onHoldVenue(venue)}
              className="mt-6 w-full py-3 bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#122E54] cursor-pointer"
            >
              Hold Date &amp; Request Proposal
            </button>
          </div>
        </div>

        {/* Full overview & engineering highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-y border-[#E2E6EC] py-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
              Architectural Overview &amp; Guest Flow
            </h2>
            <p className="mt-4 text-base text-slate-700 leading-relaxed">{venue.description}</p>
            <p className="mt-4 text-sm text-slate-600">
              Recommended celebrations: <strong className="text-[#0B1F3A]">{venue.idealFor.join(' · ')}</strong>
            </p>
          </div>
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-4">
              Production, Rigging &amp; Hospitality Features
            </h3>
            <ul className="space-y-3">
              {venue.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-[#83611F] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Floorplan & 360 Panoramic Preview side-by-side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div id="venue-floorplan-block" className="border border-[#E2E6EC] p-6 bg-[#F8F9FB]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Interactive Floorplan Layout
              </h3>
              <div className="flex items-center gap-1 bg-white border border-[#E2E6EC] p-1">
                {(['mandap', 'banquet', 'cocktail', 'theater'] as FloorplanMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setFpMode(m)}
                    className={`px-2.5 py-1 text-xs font-medium capitalize cursor-pointer ${
                      fpMode === m ? 'bg-[#0B1F3A] text-white' : 'text-slate-700'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <InteractiveFloorplanDiagram
              mode={fpMode}
              dimensions={venue.dimensionsM}
              capacity={venue.capacities[fpMode]}
            />
          </div>

          <div id="venue-pano-block" className="border border-[#E2E6EC] p-6 bg-[#F8F9FB]">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                360° Panoramic Viewpoint
              </h3>
              <span className="text-xs text-[#83611F] font-medium tabular-nums">
                Angle: {Math.round((panX - 50) * 1.8)}°
              </span>
            </div>
            <div
              className="relative h-56 overflow-hidden bg-[#071426] select-none cursor-grab active:cursor-grabbing"
              onPointerDown={(e) => {
                dragging.current = true;
                startX.current = e.clientX;
                startPan.current = panX;
              }}
              onPointerMove={(e) => {
                if (!dragging.current) return;
                const delta = ((e.clientX - startX.current) / 360) * 100;
                setPanX(Math.max(0, Math.min(100, startPan.current - delta)));
              }}
              onPointerUp={() => {
                dragging.current = false;
              }}
              onPointerLeave={() => {
                dragging.current = false;
              }}
            >
              <img
                src={venue.panoImage}
                alt={`360 panoramic view of ${venue.name}`}
                draggable={false}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-125 pointer-events-none"
                style={{ objectPosition: `${panX}% 50%` }}
              />
              <div className="absolute bottom-2.5 left-2.5 bg-[#071426]/80 text-white text-[11px] px-2.5 py-1">
                Drag horizontally to pan
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={panX}
              onChange={(e) => setPanX(Number(e.target.value))}
              aria-label="Pan 360 preview"
              className="w-full mt-3 accent-[#0B1F3A]"
            />
          </div>
        </div>

        {/* Cross-link other venues */}
        <div className="pt-8 border-t border-[#E2E6EC]">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Explore Other Venues on the Estate
            </h3>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'venues' })}
              className="text-xs font-semibold text-[#83611F] border-b border-[#83611F] pb-0.5 cursor-pointer"
            >
              View All 8 Venues
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rv) => (
              <button
                key={rv.id}
                type="button"
                onClick={() => onNavigate({ page: 'venues', id: rv.id })}
                className="text-left p-5 border border-[#E2E6EC] hover:border-[#0B1F3A] bg-white transition-colors cursor-pointer"
              >
                <p className="text-xs text-[#83611F]">{rv.setting} · {rv.areaSqM.toLocaleString('en-IN')} m²</p>
                <p className="font-display text-xl font-semibold text-[#0B1F3A] mt-1">{rv.name}</p>
                <p className="text-xs text-slate-600 mt-1">{rv.tagline}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}
