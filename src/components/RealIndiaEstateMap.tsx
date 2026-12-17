import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiIsLoaded,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, RotateCcw } from 'lucide-react';
import {
  DOMESTIC_FLIGHT_CORRIDORS,
  ESTATE_CENTER,
  ESTATE_PINS,
  TRAVEL_DISTANCES,
} from '../data/weddingData';
import type { EstatePin } from '../types/wedding';

interface HubPlaceResult {
  name: string;
  address: string;
  location: google.maps.LatLngLiteral;
  meta: string;
}

interface EstateMarkerItemProps {
  pin: EstatePin;
  isSelected: boolean;
  onSelect: (pin: EstatePin) => void;
  onCloseInfo: () => void;
}

function EstateMarkerItem({
  pin,
  isSelected,
  onSelect,
  onCloseInfo,
}: EstateMarkerItemProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  const colors =
    pin.type === 'Hotel'
      ? { bg: '#0B1F3A', border: '#DEC082', glyph: '#DEC082', label: 'H' }
      : pin.type === 'Venue'
      ? { bg: '#83611F', border: '#071426', glyph: '#FFFFFF', label: 'V' }
      : { bg: '#2E6B5E', border: '#071426', glyph: '#FFFFFF', label: 'W' };

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: pin.lat, lng: pin.lng }}
        title={pin.label}
        zIndex={isSelected ? 50 : 10}
        onClick={() => onSelect(pin)}
      >
        <Pin
          background={colors.bg}
          borderColor={colors.border}
          glyphColor={colors.glyph}
          glyphText={colors.label}
          scale={isSelected ? 1.25 : 0.95}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={onCloseInfo}>
          <div className="p-1 text-[#0B1F3A] font-sans">
            <p className="text-[11px] font-semibold text-[#83611F] uppercase tracking-wide">
              {pin.type} · Buggy {pin.buggyMin}
            </p>
            <p className="text-sm font-bold leading-snug mt-0.5">{pin.label}</p>
            {pin.capacity && (
              <p className="text-xs text-slate-600 mt-0.5 tabular-nums">{pin.capacity}</p>
            )}
            <p className="text-xs text-slate-700 mt-1.5 leading-snug">{pin.detail}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function TransitHubMarker({
  hubPlace,
  onClose,
}: {
  hubPlace: HubPlaceResult;
  onClose: () => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={hubPlace.location}
        title={hubPlace.name}
        zIndex={60}
      >
        <Pin
          background="#B91C1C"
          borderColor="#FFFFFF"
          glyphColor="#FFFFFF"
          glyphText="★"
          scale={1.2}
        />
      </AdvancedMarker>
      {marker && (
        <InfoWindow anchor={marker} maxWidth={280} onCloseClick={onClose}>
          <div className="p-1 text-[#0B1F3A] font-sans">
            <p className="text-[11px] font-semibold text-[#83611F]">Verified Transit Hub</p>
            <p className="text-sm font-bold leading-snug mt-0.5">{hubPlace.name}</p>
            <p className="text-xs text-slate-700 mt-1">{hubPlace.address}</p>
            <p className="text-xs font-medium text-[#0B1F3A] mt-1">{hubPlace.meta}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function GoogleMapCanvas({
  heightClass,
  mapType,
  visiblePins,
  selectedPin,
  infoOpen,
  hubResult,
  onSelectPin,
  onCloseInfo,
  onCloseHub,
}: {
  heightClass: string;
  mapType: 'hybrid' | 'roadmap';
  visiblePins: EstatePin[];
  selectedPin: EstatePin;
  infoOpen: boolean;
  hubResult: HubPlaceResult | null;
  onSelectPin: (pin: EstatePin) => void;
  onCloseInfo: () => void;
  onCloseHub: () => void;
}) {
  const map = useMap('rajvansh-india-map');
  const isLoaded = useApiIsLoaded();
  const loadingStatus = useApiLoadingStatus();

  useEffect(() => {
    if (!map) return;
    map.setMapTypeId(mapType);
  }, [map, mapType]);

  if (loadingStatus === APILoadingStatus.FAILED || loadingStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className={`${heightClass} flex flex-col items-center justify-center p-8 text-center text-white`}>
        <MapPin className="w-8 h-8 text-[#DEC082] mb-3" />
        <p className="font-display text-2xl font-semibold">
          Cabo de Rama Coast, South Goa 403702, India
        </p>
        <p className="text-sm text-slate-300 mt-2 max-w-md">
          Google Maps failed to authorize or reached its quota. Please check API key settings.
        </p>
      </div>
    );
  }

  return (
    <div className={`w-full ${heightClass} relative`}>
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#0B1F3A] text-sm text-[#DEC082]">
          Loading live Google Maps of Cabo de Rama, South Goa, India…
        </div>
      )}
      <GoogleMap
        id="rajvansh-india-map"
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        defaultCenter={ESTATE_CENTER}
        defaultZoom={16}
        mapTypeId={mapType}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        style={{ width: '100%', height: '100%' }}
      >
        {visiblePins.map((pin) => (
          <EstateMarkerItem
            key={pin.id}
            pin={pin}
            isSelected={infoOpen && selectedPin.id === pin.id}
            onSelect={onSelectPin}
            onCloseInfo={onCloseInfo}
          />
        ))}

        {hubResult && (
          <TransitHubMarker hubPlace={hubResult} onClose={onCloseHub} />
        )}
      </GoogleMap>

      <div className="absolute bottom-3 left-3 bg-[#071426]/90 border border-white/15 px-3 py-1.5 flex flex-wrap items-center gap-3 text-[11px] text-slate-100 pointer-events-none">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-[#0B1F3A] border border-[#DEC082] inline-block" />
          5-Star Hotels (H)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-[#83611F] border border-white inline-block" />
          Event Venues (V)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-[#2E6B5E] border border-white inline-block" />
          Spa &amp; Helipad (W)
        </span>
      </div>
    </div>
  );
}

function InteractiveMapWithProvider({ heightClass }: { heightClass: string }) {
  const map = useMap('rajvansh-india-map');
  const placesLib = useMapsLibrary('places');

  const [selectedPin, setSelectedPin] = useState<EstatePin>(
    ESTATE_PINS.find((p) => p.id === 'pin-surya') ?? ESTATE_PINS[0]
  );
  const [infoOpen, setInfoOpen] = useState(true);
  const [mapType, setMapType] = useState<'hybrid' | 'roadmap'>('hybrid');
  const [activeFilter, setActiveFilter] = useState<'All' | 'Hotel' | 'Venue'>('All');

  const [activeHubQuery, setActiveHubQuery] = useState<string | null>(null);
  const [hubResult, setHubResult] = useState<HubPlaceResult | null>(null);
  const [hubLoading, setHubLoading] = useState(false);
  const [hubError, setHubError] = useState<string | null>(null);
  const hubCacheRef = useRef<Record<string, HubPlaceResult>>({});

  const visiblePins = ESTATE_PINS.filter((p) =>
    activeFilter === 'All' ? true : p.type === activeFilter
  );

  const handleSelectPin = useCallback(
    (pin: EstatePin) => {
      setSelectedPin(pin);
      setInfoOpen(true);
      setHubResult(null);
      setActiveHubQuery(null);
      if (map) {
        map.panTo({ lat: pin.lat, lng: pin.lng });
        const currentZoom = map.getZoom() ?? 16;
        if (currentZoom < 15) {
          map.setZoom(16);
        }
      }
    },
    [map]
  );

  const handleResetToEstate = useCallback(() => {
    setHubResult(null);
    setActiveHubQuery(null);
    setHubError(null);
    const surya = ESTATE_PINS.find((p) => p.id === 'pin-surya') ?? ESTATE_PINS[0];
    setSelectedPin(surya);
    setInfoOpen(true);
    if (map) {
      map.panTo(ESTATE_CENTER);
      map.setZoom(16);
    }
  }, [map]);

  const handleLocateGoaHub = useCallback(
    async (hub: (typeof TRAVEL_DISTANCES)[number]) => {
      setActiveHubQuery(hub.hub);
      setHubError(null);
      setInfoOpen(false);

      const cached = hubCacheRef.current[hub.query];
      if (cached) {
        setHubResult(cached);
        if (map) {
          map.panTo(cached.location);
          map.setZoom(12);
        }
        return;
      }

      if (!placesLib) {
        setHubError('Map services are still initializing. Please try again in a moment.');
        return;
      }

      setHubLoading(true);
      try {
        const response = await placesLib.Place.searchByText({
          textQuery: hub.query,
          fields: ['displayName', 'formattedAddress', 'location'],
          language: 'en',
          region: 'IN',
          maxResultCount: 1,
        });

        const match = response.places?.[0];
        if (match?.location) {
          const loc = {
            lat: match.location.lat(),
            lng: match.location.lng(),
          };
          const found: HubPlaceResult = {
            name: match.displayName ?? hub.hub,
            address: match.formattedAddress ?? 'Goa, India',
            location: loc,
            meta: `${hub.distance} · ${hub.time} from Rajvansh Cliff`,
          };
          hubCacheRef.current[hub.query] = found;
          setHubResult(found);
          if (map) {
            map.panTo(loc);
            map.setZoom(12);
          }
        } else {
          setHubError(`Unable to locate ${hub.hub} on the map right now.`);
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setHubError('Unable to load transit pin from Places API right now.');
      } finally {
        setHubLoading(false);
      }
    },
    [map, placesLib]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F8F9FB] border border-[#E2E6EC] px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-[#0B1F3A] mr-1">Filter Pins:</span>
          {(['All', 'Hotel', 'Venue'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                activeFilter === f
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-white border border-[#E2E6EC] text-slate-700 hover:border-[#0B1F3A]'
              }`}
            >
              {f === 'All' ? 'All Campus (11)' : f === 'Hotel' ? '4 Five-Star Hotels' : 'Venues'}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex border border-[#CBD2DC] bg-white p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setMapType('hybrid')}
              className={`px-2.5 py-1 font-medium cursor-pointer ${
                mapType === 'hybrid' ? 'bg-[#0B1F3A] text-white' : 'text-slate-700'
              }`}
            >
              Satellite Coast
            </button>
            <button
              type="button"
              onClick={() => setMapType('roadmap')}
              className={`px-2.5 py-1 font-medium cursor-pointer ${
                mapType === 'roadmap' ? 'bg-[#0B1F3A] text-white' : 'text-slate-700'
              }`}
            >
              Road Map
            </button>
          </div>

          <button
            type="button"
            onClick={handleResetToEstate}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#CBD2DC] bg-white text-xs font-semibold text-[#0B1F3A] hover:border-[#0B1F3A] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Cliff Campus View</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-8 relative border border-[#CBD2DC] bg-[#0B1F3A] overflow-hidden">
          <GoogleMapCanvas
            heightClass={heightClass}
            mapType={mapType}
            visiblePins={visiblePins}
            selectedPin={selectedPin}
            infoOpen={infoOpen}
            hubResult={hubResult}
            onSelectPin={handleSelectPin}
            onCloseInfo={() => setInfoOpen(false)}
            onCloseHub={() => setHubResult(null)}
          />
        </div>

        <div className="lg:col-span-4 border border-[#E2E6EC] bg-[#F8F9FB] p-6 flex flex-col justify-between">
          <div>
            {hubResult ? (
              <div>
                <p className="text-xs font-semibold text-[#83611F]">
                  Goa Connectivity Pin · Verified Location
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0B1F3A]">
                  {hubResult.name}
                </h3>
                <p className="text-xs text-slate-600 mt-1">{hubResult.address}</p>
                <p className="mt-3 text-sm font-medium text-[#0B1F3A]">{hubResult.meta}</p>
                <button
                  type="button"
                  onClick={handleResetToEstate}
                  className="mt-4 text-xs font-semibold text-[#83611F] border-b border-[#83611F] pb-0.5 cursor-pointer"
                >
                  Return to Estate Cliff Campus
                </button>
              </div>
            ) : (
              <div>
                <p className="text-xs font-semibold text-[#83611F]">
                  {selectedPin.type} · Buggy: {selectedPin.buggyMin} from central lawn
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0B1F3A]">
                  {selectedPin.label}
                </h3>
                {selectedPin.capacity && (
                  <p className="text-xs text-slate-600 mt-0.5 tabular-nums">{selectedPin.capacity}</p>
                )}
                <p className="text-[11px] text-slate-500 mt-1 tabular-nums">
                  {selectedPin.lat.toFixed(4)}° N, {selectedPin.lng.toFixed(4)}° E · South Goa
                </p>
                <p className="mt-3 text-sm text-slate-700 leading-relaxed">{selectedPin.detail}</p>
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-[#E2E6EC]">
              <p className="text-xs font-semibold text-[#0B1F3A] mb-2">
                Jump to Estate Hotel or Venue
              </p>
              <div className="grid grid-cols-1 gap-1 max-h-52 overflow-y-auto pr-1">
                {ESTATE_PINS.map((pin) => {
                  const active = !hubResult && pin.id === selectedPin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => handleSelectPin(pin)}
                      className={`text-left px-2.5 py-1.5 text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0B1F3A] text-white'
                          : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      <span className="truncate">{pin.label}</span>
                      <span className={`shrink-0 text-[11px] ${active ? 'text-[#DEC082]' : 'text-slate-500'}`}>
                        {pin.type}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="mt-4 text-[11px] text-slate-600 leading-snug">
            Cabo de Rama Coast, Canacona, South Goa 403702, India
          </p>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p className="text-xs font-semibold text-[#0B1F3A]">
            Goa Connectivity Hubs — Click any hub to locate it live on the Indian map
          </p>
          {hubLoading && <span className="text-xs text-[#83611F]">Locating hub…</span>}
          {hubError && <span className="text-xs text-red-700">{hubError}</span>}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2E6EC] divide-y sm:divide-y-0 sm:divide-x divide-[#E2E6EC]">
          {TRAVEL_DISTANCES.map((tr) => {
            const selected = activeHubQuery === tr.hub;
            return (
              <button
                key={tr.hub}
                type="button"
                onClick={() => void handleLocateGoaHub(tr)}
                className={`text-left p-5 transition-colors cursor-pointer ${
                  selected ? 'bg-[#0B1F3A] text-white' : 'bg-white hover:bg-[#F8F9FB]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className={`font-display text-2xl font-semibold tabular-nums ${selected ? 'text-white' : 'text-[#0B1F3A]'}`}>
                    {tr.time}
                    <span className={`text-xs font-sans font-normal ml-2 ${selected ? 'text-slate-300' : 'text-slate-600'}`}>
                      ({tr.distance})
                    </span>
                  </p>
                  <Navigation className={`w-4 h-4 shrink-0 ${selected ? 'text-[#DEC082]' : 'text-[#83611F]'}`} />
                </div>
                <p className={`text-sm font-semibold mt-1 ${selected ? 'text-[#DEC082]' : 'text-[#0B1F3A]'}`}>
                  {tr.hub}
                </p>
                <p className={`text-xs mt-1 leading-relaxed ${selected ? 'text-slate-300' : 'text-slate-600'}`}>
                  {tr.note}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-[#F8F9FB] border border-[#E2E6EC] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs font-semibold text-[#0B1F3A]">
          Direct Indian Air Corridors to Goa (GOI &amp; MOPA):
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-700 tabular-nums">
          {DOMESTIC_FLIGHT_CORRIDORS.map((c) => (
            <span key={c.city}>
              <strong className="text-[#0B1F3A]">{c.city}</strong> · {c.flight} ({c.frequency})
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RealIndiaEstateMap({ heightClass = 'h-[440px]' }: { heightClass?: string }) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '';

  if (!apiKey) {
    return (
      <div className={`${heightClass} bg-[#0B1F3A] border border-[#CBD2DC] flex flex-col items-center justify-center p-8 text-center text-white`}>
        <MapPin className="w-8 h-8 text-[#DEC082] mb-3" />
        <p className="font-display text-2xl font-semibold">
          Cabo de Rama Coast, South Goa 403702, India
        </p>
        <p className="text-sm text-slate-300 mt-2 max-w-md">
          Google Maps API key is required to display live interactive South Goa terrain.
        </p>
      </div>
    );
  }

  return <InteractiveMapWithProvider heightClass={heightClass} />;
}
