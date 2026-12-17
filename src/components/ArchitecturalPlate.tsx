import type { FloorplanMode, Venue } from '../types/wedding';

interface VenuePlateProps {
  variant: Venue['plateVariant'];
  title: string;
  dimensions: string;
  areaSqM: number;
  maxCap: number;
}

export function VenueArchitecturalPlate({
  variant,
  title,
  dimensions,
  areaSqM,
  maxCap,
}: VenuePlateProps) {
  return (
    <div className="relative w-full h-full bg-[#0B1F3A] text-white flex flex-col justify-between p-6 overflow-hidden select-none">
      {/* Subtle architectural blueprint grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.12]"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#DEC082" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#grid-${variant})`} />
      </svg>

      {/* Top architectural elevation linework */}
      <div className="relative flex items-center justify-between text-xs text-[#DEC082] tabular-nums">
        <span>Architectural Plate</span>
        <span>{dimensions}</span>
      </div>

      <svg
        className="relative w-full h-36 my-2"
        viewBox="0 0 360 140"
        fill="none"
        aria-hidden="true"
      >
        {variant === 'ballroom' && (
          <g stroke="#DEC082" strokeWidth="1.1">
            <rect x="30" y="28" width="300" height="84" />
            <line x1="180" y1="28" x2="180" y2="112" strokeDasharray="4 4" opacity="0.7" />
            <path d="M55 112 V64 A50 30 0 0 1 155 64 V112" opacity="0.8" />
            <path d="M205 112 V64 A50 30 0 0 1 305 64 V112" opacity="0.8" />
            <circle cx="105" cy="48" r="10" opacity="0.65" />
            <circle cx="255" cy="48" r="10" opacity="0.65" />
            <line x1="15" y1="112" x2="345" y2="112" strokeWidth="1.4" />
          </g>
        )}
        {variant === 'theatre' && (
          <g stroke="#DEC082" strokeWidth="1.1">
            <rect x="85" y="18" width="190" height="28" />
            <path d="M50 70 Q180 44 310 70" opacity="0.9" />
            <path d="M35 90 Q180 60 325 90" opacity="0.75" />
            <path d="M22 110 Q180 76 338 110" opacity="0.6" />
            <line x1="180" y1="46" x2="180" y2="118" strokeDasharray="3 4" opacity="0.5" />
          </g>
        )}
        {variant === 'terrace' && (
          <g stroke="#DEC082" strokeWidth="1.1">
            <path d="M30 98 L85 48 H275 L330 98 Z" />
            <rect x="118" y="60" width="124" height="24" opacity="0.75" />
            <path d="M18 114 Q180 96 342 114" opacity="0.55" />
            <circle cx="180" cy="30" r="11" opacity="0.8" />
          </g>
        )}
        {variant === 'beach' && (
          <g stroke="#DEC082" strokeWidth="1.1">
            <path d="M20 96 Q110 66 200 92 T340 82" />
            <path d="M20 112 Q120 88 220 108 T340 100" opacity="0.6" />
            <rect x="138" y="34" width="84" height="44" />
            <line x1="138" y1="34" x2="180" y2="18" />
            <line x1="222" y1="34" x2="180" y2="18" />
            <line x1="180" y1="18" x2="180" y2="10" />
          </g>
        )}
        {!['ballroom', 'theatre', 'terrace', 'beach'].includes(variant) && (
          <g stroke="#DEC082" strokeWidth="1.1">
            <rect x="36" y="24" width="288" height="92" />
            <rect x="56" y="42" width="248" height="56" opacity="0.65" />
            <circle cx="180" cy="70" r="18" />
          </g>
        )}
      </svg>

      <div className="relative border-t border-white/15 pt-3 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="font-display text-xl text-white truncate">{title}</p>
          <p className="text-xs text-slate-300 tabular-nums mt-0.5">
            {areaSqM.toLocaleString('en-IN')} m² · Up to {maxCap.toLocaleString('en-IN')} guests
          </p>
        </div>
        <span className="text-xs text-[#DEC082] whitespace-nowrap shrink-0">Scale Schematic</span>
      </div>
    </div>
  );
}

interface HotelPlateProps {
  index: number;
  name: string;
  rooms: number;
  tier: string;
}

export function HotelArchitecturalPlate({ index, name, rooms, tier }: HotelPlateProps) {
  return (
    <div className="relative h-44 bg-[#F2F4F7] border-b border-[#E2E6EC] p-5 flex flex-col justify-between overflow-hidden select-none">
      <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
        <span>0{index} · {tier}</span>
        <span>{rooms} Keys</span>
      </div>
      <svg className="w-full h-24 text-[#0B1F3A]" viewBox="0 0 320 96" fill="none" aria-hidden="true">
        <line x1="12" y1="84" x2="308" y2="84" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        {index === 1 && (
          <g stroke="currentColor" strokeWidth="1">
            <rect x="36" y="34" width="248" height="50" />
            <rect x="64" y="18" width="192" height="16" />
            {[76, 110, 144, 178, 212, 244].map((x) => (
              <rect key={x} x={x} y="48" width="16" height="22" opacity="0.55" />
            ))}
          </g>
        )}
        {index === 2 && (
          <g stroke="currentColor" strokeWidth="1">
            <path d="M24 84 L90 58 H290 V84" />
            <rect x="116" y="38" width="150" height="20" />
            <rect x="148" y="20" width="90" height="18" />
            <path d="M18 90 Q160 76 304 90" stroke="#83611F" opacity="0.7" />
          </g>
        )}
        {index === 3 && (
          <g stroke="currentColor" strokeWidth="1">
            <rect x="52" y="28" width="76" height="56" />
            <rect x="128" y="12" width="64" height="72" />
            <rect x="192" y="28" width="76" height="56" />
            <path d="M144 84 V56 A16 14 0 0 1 176 56 V84" stroke="#83611F" />
          </g>
        )}
        {index === 4 && (
          <g stroke="currentColor" strokeWidth="1">
            <path d="M56 84 V36 A104 28 0 0 1 264 36 V84" />
            <rect x="92" y="42" width="136" height="42" />
            <path d="M136 84 V58 A24 18 0 0 1 184 58 V84" stroke="#83611F" />
            <line x1="160" y1="8" x2="160" y2="20" stroke="#83611F" />
          </g>
        )}
      </svg>
      <p className="font-display text-lg text-[#0B1F3A] truncate">{name}</p>
    </div>
  );
}

interface FloorplanDiagramProps {
  mode: FloorplanMode;
  dimensions: string;
  capacity: number;
}

export function InteractiveFloorplanDiagram({ mode, dimensions, capacity }: FloorplanDiagramProps) {
  return (
    <div className="bg-[#0B1F3A] text-white p-5 border border-[#1C4273]">
      <div className="flex items-center justify-between text-xs text-slate-300 mb-3 tabular-nums">
        <span>Indicative Floorplan · {mode.charAt(0).toUpperCase() + mode.slice(1)} Setup</span>
        <span className="text-[#DEC082]">{dimensions} · {capacity.toLocaleString('en-IN')} guests</span>
      </div>
      <svg viewBox="0 0 460 210" className="w-full h-48" fill="none" aria-label={`${mode} floorplan schematic`}>
        {/* Outer hall */}
        <rect x="20" y="16" width="420" height="178" stroke="#DEC082" strokeWidth="1.2" />
        {/* Stage / Focal */}
        {mode === 'mandap' && (
          <>
            <rect x="190" y="34" width="80" height="54" stroke="#DEC082" strokeWidth="1.5" fill="#122E54" />
            <text x="230" y="65" textAnchor="middle" fill="#DEC082" fontSize="10" fontFamily="sans-serif">MANDAP</text>
            {[0, 1, 2, 3].map((r) => (
              <g key={r} stroke="#CBD2DC" strokeWidth="1" opacity="0.75">
                <line x1="62" y1={116 + r * 16} x2="205" y2={116 + r * 16} strokeDasharray="8 6" />
                <line x1="255" y1={116 + r * 16} x2="398" y2={116 + r * 16} strokeDasharray="8 6" />
              </g>
            ))}
            <line x1="230" y1="90" x2="230" y2="194" stroke="#DEC082" strokeDasharray="3 3" opacity="0.7" />
            <text x="230" y="186" textAnchor="middle" fill="#CBD2DC" fontSize="9" fontFamily="sans-serif">AISLE ENTRY</text>
          </>
        )}
        {mode === 'banquet' && (
          <>
            <rect x="150" y="28" width="160" height="28" stroke="#DEC082" fill="#122E54" />
            <text x="230" y="46" textAnchor="middle" fill="#DEC082" fontSize="10" fontFamily="sans-serif">STAGE &amp; COUPLE SEATING</text>
            {[95, 165, 235, 305, 365].map((cx) =>
              [96, 146].map((cy) => (
                <g key={`${cx}-${cy}`} stroke="#CBD2DC" opacity="0.8">
                  <circle cx={cx} cy={cy} r="14" />
                  <circle cx={cx} cy={cy} r="2" fill="#DEC082" />
                </g>
              ))
            )}
          </>
        )}
        {mode === 'cocktail' && (
          <>
            <rect x="44" y="34" width="18" height="142" stroke="#DEC082" fill="#122E54" />
            <rect x="398" y="34" width="18" height="142" stroke="#DEC082" fill="#122E54" />
            <rect x="170" y="34" width="120" height="28" stroke="#DEC082" fill="#122E54" />
            <text x="230" y="52" textAnchor="middle" fill="#DEC082" fontSize="10" fontFamily="sans-serif">DJ / LIVE BAND</text>
            {[110, 170, 230, 290, 350].map((cx, i) => (
              <g key={cx} stroke="#CBD2DC" opacity="0.8">
                <circle cx={cx} cy={i % 2 === 0 ? 105 : 138} r="8" />
                <circle cx={cx} cy={i % 2 === 0 ? 156 : 94} r="8" />
              </g>
            ))}
          </>
        )}
        {mode === 'theater' && (
          <>
            <rect x="125" y="28" width="210" height="30" stroke="#DEC082" fill="#122E54" />
            <text x="230" y="47" textAnchor="middle" fill="#DEC082" fontSize="10" fontFamily="sans-serif">MAIN STAGE</text>
            {[0, 1, 2, 3, 4, 5].map((r) => (
              <g key={r} stroke="#CBD2DC" strokeWidth="1.2" opacity="0.75">
                <line x1="56" y1={82 + r * 16} x2="210" y2={82 + r * 16} />
                <line x1="250" y1={82 + r * 16} x2="404" y2={82 + r * 16} />
              </g>
            ))}
          </>
        )}
        {/* Pre-function doors */}
        <line x1="185" y1="194" x2="275" y2="194" stroke="#0B1F3A" strokeWidth="3" />
      </svg>
    </div>
  );
}
