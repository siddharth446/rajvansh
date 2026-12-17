import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import type { PageRoute } from '../types/routing';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenLegal: (topic: 'privacy' | 'terms') => void;
  onScheduleSiteVisit: () => void;
}

export function Footer({ onNavigate, onOpenLegal, onScheduleSiteVisit }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'saved'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      return;
    }
    try {
      localStorage.setItem('rajvansh_newsletter_email', email.trim());
    } catch {
      // ignore storage unavailability
    }
    setStatus('saved');
    setEmail('');
  };

  return (
    <footer className="bg-[#071426] text-white border-t border-[#1C4273]">
      <div className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="pb-12 border-b border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="font-display text-3xl font-semibold text-white cursor-pointer"
            >
              Rajvansh Cliff
            </button>
            <p className="text-xs text-[#DEC082] mt-1">
              Hotels &amp; Resorts · Cabo de Rama Coast, South Goa, India
            </p>
            <p className="mt-3 text-sm text-slate-300 max-w-md leading-relaxed">
              Receive seasonal wedding privileges, new venue showcase dates, and auspicious
              2027–2028 muhurtham calendars from our Goa romance desk.
            </p>
          </div>
          <form onSubmit={handleSubscribe} noValidate className="lg:col-span-6 lg:max-w-md lg:ml-auto w-full">
            <label htmlFor="newsletter-email" className="block text-xs text-slate-300 mb-2">
              Wedding Journal &amp; Offers Dispatch
            </label>
            <div className="flex">
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Enter your email address"
                className="flex-1 h-11 px-3 bg-[#0B1F3A] border border-white/20 text-sm text-white placeholder:text-slate-400 min-w-0"
              />
              <button
                type="submit"
                className="h-11 px-5 bg-[#C5A059] text-[#071426] text-xs font-semibold hover:bg-[#DEC082] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Subscribe
              </button>
            </div>
            {status === 'error' && (
              <p className="text-xs text-amber-300 mt-1.5">Please enter a valid email address.</p>
            )}
            {status === 'saved' && (
              <p className="text-xs text-[#DEC082] mt-1.5">
                Thank you. You are subscribed to Rajvansh Cliff wedding dispatches.
              </p>
            )}
          </form>
        </div>

        {/* 4-column structured navigation mirror */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div>
            <h3 className="font-sans text-xs font-semibold text-[#DEC082] mb-4">Weddings</h3>
            <ul className="space-y-2.5 text-slate-300">
              <li><button type="button" onClick={() => onNavigate({ page: 'overview' })} className="hover:text-white cursor-pointer">Why Rajvansh Cliff</button></li>
              <li><button type="button" onClick={() => onNavigate({ page: 'traditions' })} className="hover:text-white cursor-pointer">Ceremony Traditions</button></li>
              <li><button type="button" onClick={() => onNavigate({ page: 'packages' })} className="hover:text-white cursor-pointer">Wedding Packages</button></li>
              <li><button type="button" onClick={() => onNavigate({ page: 'estimator' })} className="hover:text-white cursor-pointer">Budget Estimator</button></li>
              <li><button type="button" onClick={() => onNavigate({ page: 'brochures' })} className="hover:text-white cursor-pointer">E-Brochures &amp; Fact Sheets</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold text-[#DEC082] mb-4">Four Five-Star Hotels</h3>
            <ul className="space-y-2.5 text-slate-300">
              <li><button type="button" onClick={() => onNavigate({ page: 'hotels', id: 'beach-hotel' })} className="hover:text-white cursor-pointer">Rajvansh Beach Hotel</button></li>
              <li><button type="button" onClick={() => onNavigate({ page: 'hotels', id: 'beach-terrace' })} className="hover:text-white cursor-pointer">Rajvansh Beach Terrace</button></li>
              <li><button type="button" onClick={() => onNavigate({ page: 'hotels', id: 'grand-hotel' })} className="hover:text-white cursor-pointer">Rajvansh Grand Hotel</button></li>
              <li><button type="button" onClick={() => onNavigate({ page: 'hotels', id: 'wing-suites' })} className="hover:text-white cursor-pointer">Rajvansh Wing Suites &amp; Spa</button></li>
              <li><button type="button" onClick={() => onNavigate({ page: 'venues', id: 'gach' })} className="hover:text-white cursor-pointer">GACH Convention Arena</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold text-[#DEC082] mb-4">Experiences</h3>
            <ul className="space-y-2.5 text-slate-300">
              <li><button type="button" onClick={() => onNavigate({ page: 'dining' })} className="hover:text-white cursor-pointer">Culinary &amp; Jain Kitchens</button></li>
              <li><button type="button" onClick={() => onNavigate({ page: 'wellness' })} className="hover:text-white cursor-pointer">AyurCliff Bridal Spa</button></li>
              <li><button type="button" onClick={() => onNavigate({ page: 'team' })} className="hover:text-white cursor-pointer">Wedding Specialists</button></li>
              <li><button type="button" onClick={() => onNavigate({ page: 'gallery' })} className="hover:text-white cursor-pointer">Photography Gallery</button></li>
              <li><button type="button" onClick={() => onNavigate({ page: 'real-weddings' })} className="hover:text-white cursor-pointer">Real Indian Weddings</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold text-[#DEC082] mb-4">Wedding Desk</h3>
            <ul className="space-y-2.5 text-slate-300 tabular-nums">
              <li>+91 832 674 8800</li>
              <li>+91 98220 44190 (WhatsApp)</li>
              <li>weddings@rajvanshcliff.in</li>
              <li className="text-xs text-slate-400 leading-relaxed pt-1">
                Cabo de Rama Coast, Canacona, South Goa 403702, India
              </li>
              <li className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={onScheduleSiteVisit}
                  className="text-xs font-semibold text-[#DEC082] border-b border-[#DEC082] hover:text-white hover:border-white pb-0.5 cursor-pointer"
                >
                  Schedule Site Visit
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'estate-map' })}
                  className="text-xs font-semibold text-slate-300 border-b border-slate-400 hover:text-white pb-0.5 cursor-pointer"
                >
                  Estate Map
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Rajvansh Cliff Hotels &amp; Resorts Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => onOpenLegal('privacy')} className="hover:text-white cursor-pointer">
              Privacy Policy
            </button>
            <button type="button" onClick={() => onOpenLegal('terms')} className="hover:text-white cursor-pointer">
              Booking Terms
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
