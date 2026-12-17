import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover object-center',
  fallbackTitle = 'Rajvansh Cliff',
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] via-[#122E54] to-[#1C4273] text-white select-none overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-15"
          viewBox="0 0 400 300"
          fill="none"
          aria-hidden="true"
        >
          <path d="M40 260 V130 A160 110 0 0 1 360 130 V260" stroke="#DEC082" strokeWidth="1" />
          <path d="M80 260 V140 A120 82 0 0 1 320 140 V260" stroke="#DEC082" strokeWidth="0.75" />
          <line x1="20" y1="260" x2="380" y2="260" stroke="#DEC082" strokeWidth="1" />
        </svg>
        <span className="relative font-display text-2xl text-[#DEC082] tracking-wide text-center px-6">
          {fallbackTitle}
        </span>
        <span className="relative text-xs text-slate-300 mt-1.5">South Goa, India</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0B1F3A] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full ${imgClassName}`}
      />
    </div>
  );
}
