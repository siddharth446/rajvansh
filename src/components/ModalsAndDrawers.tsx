import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Trash2, X } from 'lucide-react';
import { HERO_SLIDES, WEDDING_PACKAGES } from '../data/weddingData';
import type {
  Brochure,
  CurrencyCode,
  FloorplanMode,
  GalleryItem,
  InquiryRecord,
  RealWedding,
  ShortlistItem,
  Venue,
} from '../types/wedding';
import { downloadBrochureFile, downloadInquirySummary, formatCurrency, sqMToSqFt } from '../utils/format';
import { InteractiveFloorplanDiagram } from './ArchitecturalPlate';

function useEscapeClose(active: boolean, onClose: () => void) {
  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [active, onClose]);
}

/* 1. Venue Detail + Floorplan + 360° Drag-to-Pan Modal */
interface VenueModalProps {
  venue: Venue | null;
  initialTab: 'details' | 'floorplan' | 'pano';
  onClose: () => void;
  onInquireVenue: (venue: Venue) => void;
}

export function VenueDetailModal({ venue, initialTab, onClose, onInquireVenue }: VenueModalProps) {
  const [tab, setTab] = useState<'details' | 'floorplan' | 'pano'>(initialTab);
  const [fpMode, setFpMode] = useState<FloorplanMode>('mandap');
  const [panX, setPanX] = useState(50);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startPan = useRef(50);

  useEffect(() => {
    setTab(initialTab);
    setPanX(50);
  }, [venue, initialTab]);

  useEscapeClose(Boolean(venue), onClose);
  if (!venue) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#071426]/75" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={venue.name}
        className="relative bg-white text-[#0B1F3A] w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-[#CBD2DC]"
      >
        <div className="sticky top-0 z-10 bg-white border-b border-[#E2E6EC] px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#83611F] font-medium">
              {venue.setting} · {venue.wing}
            </p>
            <h3 className="font-display text-2xl font-semibold truncate">{venue.name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close venue modal"
            className="p-2 text-slate-600 hover:text-[#0B1F3A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-4 border-b border-[#E2E6EC] flex items-center gap-2">
          {(
            [
              ['details', 'Specifications'],
              ['floorplan', 'Interactive Floorplan'],
              ['pano', '360° Panoramic View'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2.5 text-xs font-semibold border-b-2 -mb-[1px] whitespace-nowrap cursor-pointer transition-colors ${
                tab === id
                  ? 'border-[#0B1F3A] text-[#0B1F3A]'
                  : 'border-transparent text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {tab === 'details' && (
            <div className="space-y-6">
              <p className="text-sm md:text-base text-slate-700 leading-relaxed">
                {venue.description}
              </p>

              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-[#E2E6EC] py-5 text-sm tabular-nums">
                <div>
                  <dt className="text-xs text-slate-600">Floor Area</dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">
                    {venue.areaSqM.toLocaleString('en-IN')} m² ({sqMToSqFt(venue.areaSqM).toLocaleString('en-IN')} sq.ft.)
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Dimensions</dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">{venue.dimensionsM}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Ceiling Height</dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">{venue.ceilingM}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Sound Curfew</dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">{venue.soundCurfew}</dd>
                </div>
              </dl>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-semibold text-[#83611F] mb-2.5">Key Highlights</h4>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {venue.highlights.map((h) => (
                      <li key={h} className="pt-2 border-t border-[#F2F4F7]">{h}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-[#F8F9FB] border border-[#E2E6EC] p-5">
                  <h4 className="text-xs font-semibold text-[#83611F] mb-3">Seating Capacities</h4>
                  <dl className="space-y-2.5 text-sm tabular-nums">
                    <div className="flex justify-between">
                      <dt className="text-slate-600">Mandap / Ceremony</dt>
                      <dd className="font-semibold">{venue.capacities.mandap.toLocaleString('en-IN')}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-600">Round Banquet</dt>
                      <dd className="font-semibold">{venue.capacities.banquet.toLocaleString('en-IN')}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-600">Cocktail Reception</dt>
                      <dd className="font-semibold">{venue.capacities.cocktail.toLocaleString('en-IN')}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-600">Theater / Sangeet</dt>
                      <dd className="font-semibold">{venue.capacities.theater.toLocaleString('en-IN')}</dd>
                    </div>
                  </dl>
                  <p className="mt-4 pt-3 border-t border-[#E2E6EC] text-xs text-slate-600">
                    Weather contingency: <strong className="text-[#0B1F3A]">{venue.rainBackup}</strong>
                  </p>
                </div>
              </div>
            </div>
          )}

          {tab === 'floorplan' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-600">
                  Switch seating configuration to preview indicative guest flow.
                </p>
                <div className="flex items-center gap-1 bg-[#F2F4F7] p-1">
                  {(['mandap', 'banquet', 'cocktail', 'theater'] as FloorplanMode[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setFpMode(m)}
                      className={`px-3 py-1.5 text-xs font-medium capitalize cursor-pointer ${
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
          )}

          {tab === 'pano' && (
            <div className="space-y-3">
              <div
                className="relative h-72 sm:h-96 overflow-hidden bg-[#071426] select-none cursor-grab active:cursor-grabbing"
                onPointerDown={(e) => {
                  dragging.current = true;
                  startX.current = e.clientX;
                  startPan.current = panX;
                }}
                onPointerMove={(e) => {
                  if (!dragging.current) return;
                  const delta = ((e.clientX - startX.current) / 420) * 100;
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
                  alt={`Panoramic preview of ${venue.name}`}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-125 pointer-events-none"
                  style={{ objectPosition: `${panX}% 50%` }}
                />
                <div className="absolute bottom-3 left-3 bg-[#071426]/80 text-white text-xs px-3 py-1.5">
                  Drag left or right to pan · {Math.round((panX - 50) * 1.8)}°
                </div>
              </div>
              <label className="flex items-center gap-3 text-xs text-slate-600">
                <span>Pan angle</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={panX}
                  onChange={(e) => setPanX(Number(e.target.value))}
                  className="flex-1 accent-[#0B1F3A]"
                />
              </label>
            </div>
          )}
        </div>

        <div className="border-t border-[#E2E6EC] px-6 py-4 bg-[#F8F9FB] flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            Includes complimentary site walkthrough &amp; CAD floorplan export on inquiry.
          </p>
          <button
            type="button"
            onClick={() => {
              onInquireVenue(venue);
              onClose();
            }}
            className="px-5 py-2.5 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] cursor-pointer"
          >
            Hold or Inquire for {venue.shortName}
          </button>
        </div>
      </div>
    </div>
  );
}

/* 2. Compare Packages Matrix Modal */
interface CompareModalProps {
  ids: string[] | null;
  currency: CurrencyCode;
  onClose: () => void;
  onSelect: (name: string) => void;
}

export function ComparePackagesModal({ ids, currency, onClose, onSelect }: CompareModalProps) {
  useEscapeClose(Boolean(ids), onClose);
  if (!ids) return null;
  const pkgs = WEDDING_PACKAGES.filter((p) => ids.includes(p.id));
  const rows: { key: keyof (typeof pkgs)[0]['compare']; label: string }[] = [
    { key: 'ceremonyVenue', label: 'Ceremony Venue' },
    { key: 'receptionVenue', label: 'Reception Venue' },
    { key: 'bridalSuite', label: 'Bridal Suite' },
    { key: 'guestRooms', label: 'Guest Room Block' },
    { key: 'culinary', label: 'Culinary & Dining' },
    { key: 'floralDecor', label: 'Floral & Decor' },
    { key: 'photography', label: 'Photography & Shoot' },
    { key: 'spaWellness', label: 'Spa & Wellness' },
    { key: 'airportTransfers', label: 'Airport Transfers' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#071426]/75" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Compare wedding packages"
        className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-auto border border-[#CBD2DC]"
      >
        <div className="sticky top-0 bg-white border-b border-[#E2E6EC] px-6 py-4 flex items-center justify-between">
          <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
            Side-by-Side Package Comparison
          </h3>
          <button type="button" onClick={onClose} aria-label="Close comparison" className="p-2 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-[#0B1F3A]">
                <th className="py-3 pr-4 w-48 text-xs text-slate-600 font-medium">Feature</th>
                {pkgs.map((p) => (
                  <th key={p.id} className="py-3 px-4 align-top">
                    <p className="font-display text-xl font-semibold text-[#0B1F3A]">{p.name}</p>
                    <p className="text-sm font-semibold text-[#83611F] tabular-nums mt-0.5">
                      {formatCurrency(p.priceInr, currency)}++
                    </p>
                    <p className="text-xs font-normal text-slate-600">{p.guestRange}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EC]">
              {rows.map((r) => (
                <tr key={r.key}>
                  <td className="py-3 pr-4 text-xs font-semibold text-[#0B1F3A]">{r.label}</td>
                  {pkgs.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-xs text-slate-700">
                      {p.compare[r.key]}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="pt-5" />
                {pkgs.map((p) => (
                  <td key={p.id} className="pt-5 px-4">
                    <button
                      type="button"
                      onClick={() => {
                        onSelect(p.name);
                        onClose();
                      }}
                      className="w-full py-2.5 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] cursor-pointer"
                    >
                      Select Package
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* 3. Gallery Lightbox */
interface LightboxProps {
  state: { items: GalleryItem[]; index: number } | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function GalleryLightbox({ state, onChangeIndex, onClose }: LightboxProps) {
  useEscapeClose(Boolean(state), onClose);

  useEffect(() => {
    if (!state) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onChangeIndex((state.index + 1) % state.items.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((state.index - 1 + state.items.length) % state.items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, onChangeIndex]);

  if (!state) return null;
  const item = state.items[state.index];
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#071426]/95 text-white flex flex-col justify-between p-4 sm:p-8">
      <div className="flex items-center justify-between text-xs text-slate-300 tabular-nums">
        <span>
          0{state.index + 1} / 0{state.items.length} · {item.category}
        </span>
        <button type="button" onClick={onClose} aria-label="Close lightbox" className="p-2 text-white hover:text-[#DEC082] cursor-pointer">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
        <button
          type="button"
          onClick={() => onChangeIndex((state.index - 1 + state.items.length) % state.items.length)}
          aria-label="Previous photo"
          className="absolute left-0 sm:left-4 z-10 p-3 bg-[#071426]/70 border border-white/20 hover:bg-white/10 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <img
          src={item.image}
          alt={item.title}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain"
        />
        <button
          type="button"
          onClick={() => onChangeIndex((state.index + 1) % state.items.length)}
          aria-label="Next photo"
          className="absolute right-0 sm:right-4 z-10 p-3 bg-[#071426]/70 border border-white/20 hover:bg-white/10 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-3xl mx-auto text-center">
        <p className="font-display text-2xl text-white">{item.title}</p>
        <p className="text-xs text-[#DEC082] mt-1">
          {item.couple} · {item.venue} · Photo: {item.photographer}
        </p>
        <p className="text-xs text-slate-300 mt-1.5">{item.caption}</p>
      </div>
    </div>
  );
}

/* 4. Real Wedding Story Modal */
export function RealWeddingModal({
  wedding,
  onClose,
}: {
  wedding: RealWedding | null;
  onClose: () => void;
}) {
  useEscapeClose(Boolean(wedding), onClose);
  if (!wedding) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#071426]/75" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={wedding.couple}
        className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-[#CBD2DC]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close story"
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 text-[#0B1F3A] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <img
          src={wedding.image}
          alt={wedding.couple}
          referrerPolicy="no-referrer"
          className="w-full h-72 object-cover"
        />
        <div className="p-7 md:p-9">
          <p className="text-xs text-[#83611F] font-medium tabular-nums">
            {wedding.cities} · {wedding.guests} guests · {wedding.nights} nights · {wedding.date}
          </p>
          <h3 className="mt-2 font-display text-3xl font-semibold text-[#0B1F3A]">
            {wedding.couple}
          </h3>
          <p className="font-display text-xl italic text-slate-700 mt-1">{wedding.headline}</p>
          <div className="mt-5 space-y-3.5 text-sm md:text-base text-slate-700 leading-relaxed">
            {wedding.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <blockquote className="mt-6 p-5 bg-[#F8F9FB] border border-[#E2E6EC] font-display text-xl italic text-[#0B1F3A]">
            “{wedding.quote}”
          </blockquote>
          <p className="mt-4 text-xs text-slate-600">
            Venues hosted: {wedding.venuesUsed.join(' · ')}
          </p>
        </div>
      </div>
    </div>
  );
}

/* 5. Brochure Preview Modal */
export function BrochurePreviewModal({
  brochure,
  onClose,
}: {
  brochure: Brochure | null;
  onClose: () => void;
}) {
  useEscapeClose(Boolean(brochure), onClose);
  if (!brochure) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#071426]/75" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={brochure.title}
        className="relative bg-white w-full max-w-2xl max-h-[88vh] overflow-y-auto border border-[#CBD2DC]"
      >
        <div className="sticky top-0 bg-[#0B1F3A] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-[#DEC082] tabular-nums">
              {brochure.language} · {brochure.pages} Pages · Updated {brochure.updated}
            </p>
            <h3 className="font-display text-2xl font-semibold mt-1">{brochure.title}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close brochure preview" className="p-1.5 text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <h4 className="text-xs font-semibold text-[#83611F] mb-2">Inside This Edition</h4>
            <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
              {brochure.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          {brochure.previewSections.map((sec) => (
            <div key={sec.heading} className="pt-4 border-t border-[#E2E6EC]">
              <h4 className="font-display text-xl font-semibold text-[#0B1F3A]">{sec.heading}</h4>
              <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-[#E2E6EC] px-6 py-4 bg-[#F8F9FB] flex justify-end">
          <button
            type="button"
            onClick={() => downloadBrochureFile(brochure)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Full Printable Guide</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* 6. Virtual Tour Showcase Modal */
export function VirtualTourModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  useEscapeClose(open, onClose);
  if (!open) return null;
  const slide = HERO_SLIDES[step];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#071426]/85" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Estate virtual tour"
        className="relative bg-[#0B1F3A] text-white w-full max-w-4xl border border-[#1C4273] overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-white/15 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#DEC082]">Guided Estate Walkthrough · Chapter 0{step + 1} of 0{HERO_SLIDES.length}</p>
            <h3 className="font-display text-2xl font-semibold">{slide.venueLabel}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close virtual tour" className="p-2 text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="relative aspect-[16/9] bg-[#071426]">
          <img
            src={slide.image}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071426]/90 to-transparent p-6">
            <p className="font-display text-2xl text-white">{slide.headline}</p>
            <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-2xl">{slide.subhead}</p>
          </div>
        </div>
        <div className="px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(i)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  i === step ? 'bg-[#C5A059] text-[#071426]' : 'border border-white/20 text-slate-200'
                }`}
              >
                0{i + 1}. {s.venueLabel}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="px-4 py-1.5 border border-[#DEC082] text-[#DEC082] text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            Next Stop
          </button>
        </div>
      </div>
    </div>
  );
}

/* 7. Shortlist Slide-Over Drawer */
interface ShortlistDrawerProps {
  open: boolean;
  items: ShortlistItem[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onProceedToInquiry: () => void;
}

export function ShortlistDrawer({
  open,
  items,
  onClose,
  onRemove,
  onProceedToInquiry,
}: ShortlistDrawerProps) {
  useEscapeClose(open, onClose);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-[#071426]/65" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Wedding shortlist"
        className="relative w-full max-w-md bg-white h-full flex flex-col justify-between p-6"
      >
        <div className="flex flex-col min-h-0 flex-1">
          <div className="flex items-center justify-between pb-4 border-b border-[#E2E6EC]">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">Your Shortlist</h3>
              <p className="text-xs text-slate-600 tabular-nums">{items.length} saved items</p>
            </div>
            <button type="button" onClick={onClose} aria-label="Close shortlist" className="p-2 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-4 flex-1 overflow-y-auto divide-y divide-[#E2E6EC]">
            {items.length === 0 ? (
              <p className="py-12 text-center text-sm text-slate-600">
                Bookmark venues, packages, or hotels while browsing to attach them directly to your
                wedding proposal request.
              </p>
            ) : (
              items.map((item) => (
                <div key={item.id} className="py-3.5 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold text-[#83611F]">{item.kind}</p>
                    <p className="text-sm font-semibold text-[#0B1F3A]">{item.name}</p>
                    <p className="text-xs text-slate-600 mt-0.5 tabular-nums">{item.meta}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="p-1.5 text-slate-500 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-[#E2E6EC]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onProceedToInquiry();
            }}
            className="w-full py-3 bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#122E54] cursor-pointer"
          >
            Send Shortlist With Inquiry
          </button>
        </div>
      </div>
    </div>
  );
}

/* 8. Saved Inquiries Modal */
export function SavedInquiriesModal({
  open,
  records,
  onClose,
}: {
  open: boolean;
  records: InquiryRecord[];
  onClose: () => void;
}) {
  useEscapeClose(open, onClose);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#071426]/75" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Saved wedding inquiries"
        className="relative bg-white w-full max-w-2xl max-h-[85vh] overflow-y-auto border border-[#CBD2DC]"
      >
        <div className="sticky top-0 bg-white border-b border-[#E2E6EC] px-6 py-4 flex items-center justify-between">
          <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
            My Saved Inquiries
          </h3>
          <button type="button" onClick={onClose} aria-label="Close inquiries" className="p-2 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 divide-y divide-[#E2E6EC]">
          {records.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-600">No saved inquiries yet.</p>
          ) : (
            records.map((rec) => (
              <div key={rec.refId} className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#83611F] tabular-nums">
                    {rec.refId} · {rec.submittedAt}
                  </p>
                  <p className="text-sm font-semibold text-[#0B1F3A] mt-0.5">
                    {rec.fullName} — {rec.tradition}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                    {rec.weddingDate || 'Flexible date'} · {rec.guests} · {rec.budgetRange}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => downloadInquirySummary(rec)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#CBD2DC] text-xs font-semibold text-[#0B1F3A] hover:border-[#0B1F3A] whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* 9. Legal Policy Modal */
export function LegalModal({
  topic,
  onClose,
}: {
  topic: 'privacy' | 'terms' | null;
  onClose: () => void;
}) {
  useEscapeClose(Boolean(topic), onClose);
  if (!topic) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#071426]/75" onClick={onClose} aria-hidden="true" />
      <div role="dialog" aria-modal="true" className="relative bg-white w-full max-w-xl p-7 border border-[#CBD2DC]">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E6EC]">
          <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
            {topic === 'privacy' ? 'Privacy Policy' : 'Wedding Booking Terms'}
          </h3>
          <button type="button" onClick={onClose} aria-label="Close legal dialog" className="p-1.5 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="mt-4 text-sm text-slate-700 leading-relaxed">
          {topic === 'privacy'
            ? 'Rajvansh Cliff Hotels & Resorts respects your family’s privacy in compliance with India’s Digital Personal Data Protection Act (DPDP Act). Inquiry details, shortlists, and preferences submitted on this page are used strictly to prepare your customized wedding proposal and are stored locally in your browser session.'
            : 'All wedding package tariffs listed are indicative starting prices in Indian Rupees (INR) exclusive of applicable Goods & Services Tax (GST) and statutory Goa excise permits. Venue holds are confirmed upon execution of a signed event contract and staged deposit schedule. Outdoor amplified sound concludes at 10:00 PM per state norms.'}
        </p>
      </div>
    </div>
  );
}
