import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types/routing';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onPlanWedding: () => void;
}

const PRIMARY_LINKS: { label: string; page: PageRoute['page'] }[] = [
  { label: 'Venues', page: 'venues' },
  { label: 'Packages', page: 'packages' },
  { label: 'Traditions', page: 'traditions' },
  { label: 'Dining', page: 'dining' },
  { label: 'Hotels', page: 'hotels' },
];

const MOBILE_ALL_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home Overview', route: { page: 'home' } },
  { label: 'Why Rajvansh Cliff', route: { page: 'overview' } },
  { label: 'Wedding Traditions', route: { page: 'traditions' } },
  { label: 'Wedding Packages', route: { page: 'packages' } },
  { label: 'Budget Estimator', route: { page: 'estimator' } },
  { label: 'Venues & Capacities', route: { page: 'venues' } },
  { label: 'Culinary & Menus', route: { page: 'dining' } },
  { label: 'Four 5-Star Hotels', route: { page: 'hotels' } },
  { label: 'Spa & Leisure Club', route: { page: 'wellness' } },
  { label: 'Wedding Specialists', route: { page: 'team' } },
  { label: 'Photography Gallery', route: { page: 'gallery' } },
  { label: 'Real Weddings', route: { page: 'real-weddings' } },
  { label: 'E-Brochures & Guides', route: { page: 'brochures' } },
  { label: '64-Acre Estate Map', route: { page: 'estate-map' } },
  { label: 'FAQ & Policies', route: { page: 'faq' } },
  { label: 'Request Proposal', route: { page: 'inquiry' } },
];

export function Header({ currentRoute, onNavigate, onPlanWedding }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isInnerPage = currentRoute.page !== 'home';
  const solidHeader = scrolled || isInnerPage;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 h-16 transition-colors duration-200 ${
          solidHeader
            ? 'bg-white/95 backdrop-blur-sm border-b border-[#E2E6EC] text-[#0B1F3A]'
            : 'bg-[#071426]/65 backdrop-blur-sm border-b border-white/15 text-white'
        }`}
      >
        <div className="max-w-[1280px] mx-auto h-full px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="font-display text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
          >
            Rajvansh Cliff
          </button>

          {/* Zone 2: Five concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {PRIMARY_LINKS.map((link) => {
              const active = currentRoute.page === link.page;
              return (
                <button
                  key={link.page}
                  type="button"
                  onClick={() => onNavigate({ page: link.page } as PageRoute)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 cursor-pointer ${
                    solidHeader
                      ? active
                        ? 'text-[#0B1F3A] border-[#83611F]'
                        : 'text-slate-700 border-transparent hover:text-[#0B1F3A] hover:border-[#83611F]'
                      : active
                      ? 'text-white border-[#DEC082]'
                      : 'text-white/90 border-transparent hover:text-white hover:border-[#DEC082]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (plus mobile menu toggle) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onPlanWedding}
              className={`px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                solidHeader
                  ? 'bg-[#0B1F3A] text-white hover:bg-[#122E54]'
                  : 'bg-[#C5A059] text-[#071426] hover:bg-[#DEC082]'
              }`}
            >
              Plan Wedding
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`lg:hidden p-2 -mr-2 cursor-pointer transition-colors ${
                solidHeader ? 'text-[#0B1F3A] hover:text-[#83611F]' : 'text-white hover:text-[#DEC082]'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-section drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-[#071426]/65"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="relative w-full max-w-xs bg-white text-[#0B1F3A] h-full flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E2E6EC]">
                <span className="font-display text-2xl font-semibold">Rajvansh Cliff</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 -mr-2 text-slate-600 hover:text-[#0B1F3A] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-4 flex flex-col divide-y divide-[#F2F4F7]">
                {MOBILE_ALL_LINKS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onNavigate(item.route);
                    }}
                    className={`py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                      currentRoute.page === item.route.page
                        ? 'text-[#83611F] font-semibold'
                        : 'text-slate-700 hover:text-[#83611F]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
            <div className="pt-6 border-t border-[#E2E6EC] mt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onPlanWedding();
                }}
                className="w-full py-3 px-4 bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#122E54] transition-colors cursor-pointer"
              >
                Request Proposal
              </button>
              <p className="text-xs text-slate-600 mt-3 tabular-nums">
                +91 832 674 8800 · weddings@rajvanshcliff.in
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
