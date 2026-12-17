import { useCallback, useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { DiningHotelsWellness } from './components/DiningHotelsWellness';
import { Footer } from './components/Footer';
import { GalleryStoriesBrochures } from './components/GalleryStoriesBrochures';
import { Header } from './components/Header';
import { HeroAndQuickBar } from './components/HeroAndQuickBar';
import { type InquiryPrefill, MapFaqInquiry } from './components/MapFaqInquiry';
import {
  ComparePackagesModal,
  GalleryLightbox,
  SavedInquiriesModal,
  ShortlistDrawer,
  VirtualTourModal,
} from './components/ModalsAndDrawers';
import { OverviewAndTraditions } from './components/OverviewAndTraditions';
import { PackagesAndEstimator } from './components/PackagesAndEstimator';
import { VenuesSection } from './components/VenuesSection';
import {
  DiningPage,
  HotelDetailPage,
  HotelsListPage,
} from './components/pages/DiningAndHotelsPages';
import {
  BrochuresPage,
  EstateMapPage,
  EstimatorPage,
  FaqPage,
  GalleryPage,
  InquiryPage,
  LegalPage,
  OverviewPage,
  RealWeddingDetailPage,
  RealWeddingsPage,
  WellnessAndTeamPage,
} from './components/pages/ExperiencePages';
import { PackageDetailPage, PackagesListPage } from './components/pages/PackagesPages';
import { TraditionDetailPage, TraditionsListPage } from './components/pages/TraditionsPages';
import { VenueDetailPage, VenuesListPage } from './components/pages/VenuesPages';
import {
  HOTELS,
  REAL_WEDDINGS,
  VENUES,
  WEDDING_PACKAGES,
  WEDDING_TRADITIONS,
} from './data/weddingData';
import { hashToRoute, type PageRoute, routeToHash } from './types/routing';
import type {
  BudgetEstimate,
  CurrencyCode,
  GalleryItem,
  InquiryRecord,
  ShortlistItem,
  WeddingPackage,
} from './types/wedding';
import { formatInrCompact } from './utils/format';

const SHORTLIST_KEY = 'rajvansh_wedding_shortlist_v1';
const INQUIRIES_KEY = 'rajvansh_wedding_inquiries_v1';

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [route, setRoute] = useState<PageRoute>(() => hashToRoute(window.location.hash));
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [shortlist, setShortlist] = useState<ShortlistItem[]>(() => readStored(SHORTLIST_KEY, []));
  const [savedInquiries, setSavedInquiries] = useState<InquiryRecord[]>(() =>
    readStored(INQUIRIES_KEY, [])
  );
  const [prefill, setPrefill] = useState<InquiryPrefill | null>(null);
  const [estimateSummary, setEstimateSummary] = useState<string | null>(null);

  // Utility overlays (lightbox, compare, tour, shortlist drawer, saved inquiries)
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [inquiriesOpen, setInquiriesOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [compareIds, setCompareIds] = useState<string[] | null>(null);
  const [lightbox, setLightbox] = useState<{ items: GalleryItem[]; index: number } | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '';

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const navigate = useCallback((next: PageRoute) => {
    setRoute(next);
    const nextHash = routeToHash(next);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashOrPop = () => {
      setRoute(hashToRoute(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SHORTLIST_KEY, JSON.stringify(shortlist));
    } catch {
      // ignore storage errors
    }
  }, [shortlist]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_KEY, JSON.stringify(savedInquiries));
    } catch {
      // ignore storage errors
    }
  }, [savedInquiries]);

  const goToInquiry = (nextPrefill?: Omit<InquiryPrefill, 'stamp'>) => {
    if (nextPrefill) {
      setPrefill({ ...nextPrefill, stamp: Date.now() });
    }
    navigate({ page: 'inquiry' });
  };

  const toggleShortlist = (item: ShortlistItem) => {
    setShortlist((prev) =>
      prev.some((x) => x.id === item.id) ? prev.filter((x) => x.id !== item.id) : [...prev, item]
    );
  };

  const handleAttachEstimate = (est: BudgetEstimate) => {
    const summary = `Estimate: ${est.guests} guests · ${est.nights} nights (${est.estimatedRooms} rooms) · ${est.functions} events · Approx. ${formatInrCompact(est.totalInr, currency)}++`;
    setEstimateSummary(summary);
    const guestBucket =
      est.guests <= 50
        ? 'Up to 50 guests'
        : est.guests <= 150
        ? '50–150 guests'
        : est.guests <= 400
        ? '150–400 guests'
        : est.guests <= 1000
        ? '400–1,000 guests'
        : '1,000–8,000 guests';
    goToInquiry({ guests: guestBucket });
  };

  const handleSelectPackage = (pkg: WeddingPackage, chosenAddons: string[] = []) => {
    goToInquiry({
      selectedPackage: pkg.name,
      notes: chosenAddons.length ? `Selected add-ons: ${chosenAddons.join('; ')}` : undefined,
    });
  };

  const renderPage = () => {
    switch (route.page) {
      case 'overview':
        return <OverviewPage onNavigate={navigate} />;

      case 'traditions': {
        const found = route.id ? WEDDING_TRADITIONS.find((t) => t.id === route.id) : undefined;
        if (found) {
          return (
            <TraditionDetailPage
              tradition={found}
              onNavigate={navigate}
              onCustomize={(name) => goToInquiry({ tradition: name })}
            />
          );
        }
        return <TraditionsListPage onNavigate={navigate} />;
      }

      case 'packages': {
        const found = route.id ? WEDDING_PACKAGES.find((p) => p.id === route.id) : undefined;
        if (found) {
          return (
            <PackageDetailPage
              pkg={found}
              currency={currency}
              shortlist={shortlist}
              onToggleShortlist={toggleShortlist}
              onNavigate={navigate}
              onSelectForProposal={handleSelectPackage}
            />
          );
        }
        return (
          <PackagesListPage
            currency={currency}
            shortlist={shortlist}
            onToggleShortlist={toggleShortlist}
            onNavigate={navigate}
            onOpenCompare={(ids) => setCompareIds(ids)}
            onApplyOffer={(selectedOffer) => goToInquiry({ selectedOffer })}
          />
        );
      }

      case 'estimator':
        return (
          <EstimatorPage
            currency={currency}
            onNavigate={navigate}
            onAttachEstimate={handleAttachEstimate}
          />
        );

      case 'venues': {
        const found = route.id ? VENUES.find((v) => v.id === route.id) : undefined;
        if (found) {
          return (
            <VenueDetailPage
              venue={found}
              initialTab={route.tab}
              shortlist={shortlist}
              onToggleShortlist={toggleShortlist}
              onNavigate={navigate}
              onHoldVenue={(v) => goToInquiry({ preferredVenue: v.name })}
            />
          );
        }
        return (
          <VenuesListPage
            shortlist={shortlist}
            onToggleShortlist={toggleShortlist}
            onNavigate={navigate}
          />
        );
      }

      case 'dining':
        return (
          <DiningPage
            initialKitchenId={route.id}
            onNavigate={navigate}
            onRequestTasting={(kitchenName) =>
              goToInquiry({ notes: `Requesting a private menu tasting for ${kitchenName}.` })
            }
          />
        );

      case 'hotels': {
        const found = route.id ? HOTELS.find((h) => h.id === route.id) : undefined;
        if (found) {
          return (
            <HotelDetailPage
              hotel={found}
              currency={currency}
              onNavigate={navigate}
              onRequestRoomBlock={(hotelName) =>
                goToInquiry({ notes: `Requesting wedding group room block tariff for ${hotelName}.` })
              }
            />
          );
        }
        return (
          <HotelsListPage
            currency={currency}
            shortlist={shortlist}
            onToggleShortlist={toggleShortlist}
            onNavigate={navigate}
            onRequestRoomBlock={(hotelName) =>
              goToInquiry({ notes: `Requesting wedding group room block tariff for ${hotelName}.` })
            }
          />
        );
      }

      case 'wellness':
      case 'team':
        return (
          <WellnessAndTeamPage
            focus={route.page === 'team' ? 'team' : 'wellness'}
            onNavigate={navigate}
            onConsultDirector={(name) =>
              goToInquiry({ notes: `Please schedule a wedding consultation with ${name}.` })
            }
          />
        );

      case 'gallery':
        return (
          <GalleryPage
            onNavigate={navigate}
            onOpenLightbox={(index, items) => setLightbox({ index, items })}
          />
        );

      case 'real-weddings': {
        const found = route.id ? REAL_WEDDINGS.find((w) => w.id === route.id) : undefined;
        if (found) {
          return <RealWeddingDetailPage wedding={found} onNavigate={navigate} />;
        }
        return <RealWeddingsPage onNavigate={navigate} />;
      }

      case 'brochures':
        return <BrochuresPage initialId={route.id} onNavigate={navigate} />;

      case 'estate-map':
        return <EstateMapPage onNavigate={navigate} />;

      case 'faq':
        return <FaqPage onNavigate={navigate} />;

      case 'inquiry':
        return (
          <InquiryPage
            prefill={prefill}
            shortlist={shortlist}
            onRemoveShortlist={(id) => setShortlist((prev) => prev.filter((x) => x.id !== id))}
            estimateSummary={estimateSummary}
            onClearEstimate={() => setEstimateSummary(null)}
            onSubmitInquiry={(record) => setSavedInquiries((prev) => [record, ...prev])}
            savedInquiries={savedInquiries}
            onNavigate={navigate}
          />
        );

      case 'legal':
        return <LegalPage topic={route.topic} onNavigate={navigate} />;

      case 'home':
      default:
        return (
          <>
            <HeroAndQuickBar
              currency={currency}
              onCurrencyChange={setCurrency}
              shortlistCount={shortlist.length}
              savedInquiriesCount={savedInquiries.length}
              onOpenShortlist={() => setShortlistOpen(true)}
              onOpenInquiries={() => setInquiriesOpen(true)}
              onOpenTour={() => setTourOpen(true)}
              onPrimaryCta={() => goToInquiry()}
              onQuickCheck={({ date, guests, tradition }) =>
                goToInquiry({ weddingDate: date, guests, tradition })
              }
              onNavigate={navigate}
            />

            <OverviewAndTraditions
              onSelectTraditionForInquiry={(tradition) => goToInquiry({ tradition })}
              onNavigate={navigate}
            />

            <PackagesAndEstimator
              currency={currency}
              shortlist={shortlist}
              onToggleShortlist={toggleShortlist}
              onSelectPackage={(pkg) => handleSelectPackage(pkg)}
              onApplyOffer={(selectedOffer) => goToInquiry({ selectedOffer })}
              onOpenCompare={(ids) => setCompareIds(ids)}
              onAttachEstimate={handleAttachEstimate}
              onNavigate={navigate}
            />

            <VenuesSection
              shortlist={shortlist}
              onToggleShortlist={toggleShortlist}
              onInspectVenue={(venue, tab = 'details') =>
                navigate({ page: 'venues', id: venue.id, tab })
              }
            />

            <DiningHotelsWellness
              currency={currency}
              shortlist={shortlist}
              onToggleShortlist={toggleShortlist}
              onRequestTasting={(kitchenName) =>
                goToInquiry({ notes: `Interested in a private menu tasting for ${kitchenName}.` })
              }
              onRequestRoomBlock={(hotelName) =>
                goToInquiry({ notes: `Requesting wedding group room block tariff for ${hotelName}.` })
              }
              onConsultDirector={(directorName) =>
                goToInquiry({ notes: `Please schedule a wedding consultation with ${directorName}.` })
              }
              onNavigate={navigate}
            />

            <GalleryStoriesBrochures
              onOpenLightbox={(index, items) => setLightbox({ index, items })}
              onOpenRealWedding={(w) => navigate({ page: 'real-weddings', id: w.id })}
              onPreviewBrochure={(b) => navigate({ page: 'brochures', id: b.id })}
              onNavigate={navigate}
            />

            <MapFaqInquiry
              prefill={prefill}
              shortlist={shortlist}
              onRemoveShortlist={(id) => setShortlist((prev) => prev.filter((x) => x.id !== id))}
              estimateSummary={estimateSummary}
              onClearEstimate={() => setEstimateSummary(null)}
              onSubmitInquiry={(record) => setSavedInquiries((prev) => [record, ...prev])}
              savedCount={savedInquiries.length}
              onOpenSavedInquiries={() => setInquiriesOpen(true)}
            />
          </>
        );
    }
  };

  const appShell = (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        currentRoute={route}
        onNavigate={navigate}
        onPlanWedding={() => goToInquiry()}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer
        onNavigate={navigate}
        onOpenLegal={(topic) => navigate({ page: 'legal', topic })}
        onScheduleSiteVisit={() =>
          goToInquiry({ notes: 'Would like to schedule a hosted wedding site visit in South Goa.' })
        }
      />

      {/* Utility Modals & Drawers */}
      <ComparePackagesModal
        ids={compareIds}
        currency={currency}
        onClose={() => setCompareIds(null)}
        onSelect={(name) => goToInquiry({ selectedPackage: name })}
      />

      <GalleryLightbox
        state={lightbox}
        onChangeIndex={(index) => setLightbox((prev) => (prev ? { ...prev, index } : null))}
        onClose={() => setLightbox(null)}
      />

      <VirtualTourModal open={tourOpen} onClose={() => setTourOpen(false)} />

      <ShortlistDrawer
        open={shortlistOpen}
        items={shortlist}
        onClose={() => setShortlistOpen(false)}
        onRemove={(id) => setShortlist((prev) => prev.filter((x) => x.id !== id))}
        onProceedToInquiry={() => goToInquiry()}
      />

      <SavedInquiriesModal
        open={inquiriesOpen}
        records={savedInquiries}
        onClose={() => setInquiriesOpen(false)}
      />
    </div>
  );

  return googleMapsApiKey ? (
    <APIProvider
      apiKey={googleMapsApiKey}
      libraries={['marker', 'places']}
      language="en"
      region="IN"
    >
      {appShell}
    </APIProvider>
  ) : (
    appShell
  );
}

export default App;
