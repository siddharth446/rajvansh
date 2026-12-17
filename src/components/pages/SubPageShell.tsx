import { ArrowLeft, ChevronRight } from 'lucide-react';
import type { PageRoute } from '../../types/routing';

export interface BreadcrumbItem {
  label: string;
  route?: PageRoute;
}

interface SubPageShellProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  subtitle: string;
  onNavigate: (route: PageRoute) => void;
  action?: {
    label: string;
    onClick: () => void;
  };
  children: React.ReactNode;
}

export function SubPageShell({
  breadcrumbs,
  eyebrow,
  title,
  subtitle,
  onNavigate,
  action,
  children,
}: SubPageShellProps) {
  const parentRoute =
    breadcrumbs.length >= 2 && breadcrumbs[breadcrumbs.length - 2].route
      ? breadcrumbs[breadcrumbs.length - 2].route!
      : { page: 'home' as const };

  return (
    <div className="pt-16 bg-white min-h-[75vh]">
      {/* Deep royal navy page banner */}
      <div className="bg-[#0B1F3A] text-white border-b border-[#1C4273]">
        <div className="max-w-[1280px] mx-auto px-6 py-10 md:py-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs text-slate-300">
              {breadcrumbs.map((bc, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <span key={bc.label} className="inline-flex items-center gap-1.5">
                    {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-500" />}
                    {bc.route && !isLast ? (
                      <button
                        type="button"
                        onClick={() => onNavigate(bc.route!)}
                        className="hover:text-[#DEC082] transition-colors cursor-pointer"
                      >
                        {bc.label}
                      </button>
                    ) : (
                      <span className={isLast ? 'text-[#DEC082] font-medium' : ''}>
                        {bc.label}
                      </span>
                    )}
                  </span>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => onNavigate(parentRoute)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-[#DEC082] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-[#DEC082] mb-2">{eyebrow}</p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white leading-[1.08]">
                {title}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            </div>
            {action && (
              <button
                type="button"
                onClick={action.onClick}
                className="px-6 py-3 bg-[#C5A059] text-[#071426] text-sm font-semibold hover:bg-[#DEC082] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
              >
                {action.label}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Sub-page content */}
      <div>{children}</div>
    </div>
  );
}
