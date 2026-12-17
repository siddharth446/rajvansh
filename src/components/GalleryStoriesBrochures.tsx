import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Eye, Maximize2 } from 'lucide-react';
import {
  AWARDS,
  BROCHURES,
  GALLERY_ITEMS,
  REAL_WEDDINGS,
  TESTIMONIALS,
} from '../data/weddingData';
import type { PageRoute } from '../types/routing';
import type { Brochure, GalleryItem, RealWedding } from '../types/wedding';
import { downloadBrochureFile } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface GalleryStoriesBrochuresProps {
  onOpenLightbox: (index: number, items: GalleryItem[]) => void;
  onOpenRealWedding: (wedding: RealWedding) => void;
  onPreviewBrochure: (brochure: Brochure) => void;
  onNavigate: (route: PageRoute) => void;
}

const GALLERY_CATS = [
  'All',
  'Mandap & Pheras',
  'Sangeet & Gala',
  'Haldi & Mehendi',
  'Beachfront',
  'Dining & Decor',
] as const;

export function GalleryStoriesBrochures({
  onOpenLightbox,
  onOpenRealWedding,
  onPreviewBrochure,
  onNavigate,
}: GalleryStoriesBrochuresProps) {
  const [galFilter, setGalFilter] = useState<(typeof GALLERY_CATS)[number]>('All');
  const [testIdx, setTestIdx] = useState(0);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const visibleGallery = useMemo(() => {
    if (galFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((g) => g.category === galFilter);
  }, [galFilter]);

  const activeTestimonial = TESTIMONIALS[testIdx];

  const handleDownload = (brochure: Brochure) => {
    downloadBrochureFile(brochure);
    setDownloadedId(brochure.id);
    window.setTimeout(() => {
      setDownloadedId((cur) => (cur === brochure.id ? null : cur));
    }, 3000);
  };

  return (
    <>
      {/* Photo Gallery */}
      <section id="gallery" className="py-20 lg:py-24 bg-[#0B1F3A] text-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#DEC082] mb-2">
                Wedding Photography Gallery
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-white leading-[1.1]">
                Moments Captured Across the Estate
              </h2>
            </div>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1">
              {GALLERY_CATS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    galFilter === cat
                      ? 'bg-[#C5A059] text-[#071426]'
                      : 'text-slate-300 hover:text-white border border-white/15'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleGallery.map((item, idx) => (
              <figure key={item.id} className="group border border-white/15 bg-[#122E54] overflow-hidden">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(idx, visibleGallery)}
                  className="relative block w-full aspect-[4/3] overflow-hidden text-left cursor-pointer"
                  aria-label={`Open full photo: ${item.title}`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={`${item.title} — ${item.couple} at ${item.venue}`}
                    fallbackTitle={item.title}
                    className="w-full h-full"
                    imgClassName="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 right-3 p-2 bg-[#071426]/75 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="p-4">
                  <p className="text-xs text-[#DEC082]">
                    {item.category} · {item.venue}
                  </p>
                  <p className="font-display text-xl text-white mt-0.5">{item.title}</p>
                  <p className="text-xs text-slate-300 mt-1">{item.couple}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Real Indian Weddings + Testimonials + Awards */}
      <section id="real-weddings" className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#83611F] mb-2">
              Real Weddings &amp; Family Stories
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.1]">
              Celebrations Hosted at Rajvansh Cliff
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {REAL_WEDDINGS.map((rw) => (
              <article
                key={rw.id}
                className="border border-[#E2E6EC] bg-white flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenRealWedding(rw)}
                    className="block w-full aspect-[4/3] overflow-hidden cursor-pointer"
                    aria-label={`Read wedding story of ${rw.couple}`}
                  >
                    <ResilientImage
                      src={rw.image}
                      alt={`${rw.couple} destination wedding at Rajvansh Cliff Goa`}
                      fallbackTitle={rw.couple}
                      className="w-full h-full"
                      imgClassName="object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </button>
                  <div className="p-6">
                    <p className="text-xs text-slate-600 tabular-nums">
                      {rw.cities} · {rw.guests} guests · {rw.nights} nights
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A]">
                      {rw.couple}
                    </h3>
                    <p className="text-xs font-medium text-[#83611F] mt-0.5">
                      {rw.tradition} · {rw.date}
                    </p>
                    <p className="mt-3 text-sm text-slate-700 leading-relaxed">{rw.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onOpenRealWedding(rw)}
                    className="text-xs font-semibold text-[#0B1F3A] border-b border-[#0B1F3A] hover:text-[#83611F] hover:border-[#83611F] pb-0.5 transition-colors cursor-pointer"
                  >
                    Read Full Story
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'real-weddings' })}
              className="text-xs font-semibold text-[#83611F] border-b border-[#83611F] pb-0.5 cursor-pointer"
            >
              Open Full Real Weddings &amp; Testimonials Archive
            </button>
          </div>

          {/* Testimonials & Awards — adjacent claim-to-proof */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-[#F8F9FB] border border-[#E2E6EC] p-8 md:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#83611F]">
                  Words From Our Families · 0{testIdx + 1} / 0{TESTIMONIALS.length}
                </p>
                <blockquote className="mt-5 font-display text-2xl md:text-3xl text-[#0B1F3A] leading-snug italic">
                  “{activeTestimonial.quote}”
                </blockquote>
              </div>
              <div className="mt-8 pt-5 border-t border-[#E2E6EC] flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#0B1F3A]">{activeTestimonial.name}</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {activeTestimonial.relation} · {activeTestimonial.city} · {activeTestimonial.scale}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setTestIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                    }
                    aria-label="Previous testimonial"
                    className="p-2 border border-[#CBD2DC] text-[#0B1F3A] hover:bg-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTestIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                    aria-label="Next testimonial"
                    className="p-2 border border-[#CBD2DC] text-[#0B1F3A] hover:bg-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 border border-[#E2E6EC] p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#83611F]">
                  Awards &amp; Accreditations
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0B1F3A]">
                  Recognized Across India &amp; Asia
                </h3>
                <ul className="mt-5 divide-y divide-[#E2E6EC]">
                  {AWARDS.map((aw) => (
                    <li key={aw.title} className="py-3 flex items-baseline justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-[#0B1F3A]">{aw.title}</p>
                        <p className="text-xs text-slate-600">{aw.body}</p>
                      </div>
                      <span className="text-xs font-semibold text-[#83611F] tabular-nums shrink-0">
                        {aw.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Downloadable E-Brochures & Fact Sheets */}
      <section id="brochures" className="py-20 lg:py-24 bg-[#F8F9FB] border-y border-[#E2E6EC]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#83611F] mb-2">
              E-Brochures &amp; Fact Sheets
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.1]">
              Download Digital Wedding Guides
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              Share complete English and Hindi wedding brochures, floorplan sheets, and sample menus
              with your family and wedding planner.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#E2E6EC] border-y border-[#E2E6EC] bg-white">
            {BROCHURES.map((b) => (
              <div
                key={b.id}
                className="p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
              >
                <div className="max-w-2xl">
                  <p className="text-xs text-slate-600 tabular-nums">
                    <span className="font-semibold text-[#83611F]">{b.language}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{b.pages} pages</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{b.fileSize}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>Updated {b.updated}</span>
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#0B1F3A]">
                    {b.title}
                  </h3>
                  <p className="text-sm text-slate-700 mt-0.5">{b.subtitle}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onPreviewBrochure(b)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#CBD2DC] text-[#0B1F3A] text-xs font-semibold hover:border-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Read Full Edition</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(b)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{downloadedId === b.id ? 'Downloaded' : 'Download'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
