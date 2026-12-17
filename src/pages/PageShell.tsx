import React from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface PageShellProps {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

/**
 * Shared inner-page layout shell for converted institutional pages,
 * matching the SIMS Group of Institutions editorial palette and typography.
 */
export function PageShell({
  title,
  subtitle,
  breadcrumbs,
  onNavigate,
  children,
}: PageShellProps) {
  return (
    <div className="bg-[#FAF8F3] text-[#18291E]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2D1B] via-[#0F3D24] to-[#155131] pt-32 pb-16 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(201,164,82,0.45), transparent 55%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.18), transparent 50%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#E8CA80]"
          >
            <button
              type="button"
              onClick={() => onNavigate("/")}
              className="hover:underline cursor-pointer"
            >
              Home
            </button>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label + idx}>
                <ChevronRight className="h-3.5 w-3.5 text-[#E8CA80]/70" />
                {crumb.path ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(crumb.path!)}
                    className="hover:underline cursor-pointer"
                  >
                    {crumb.label}
                  </button>
                ) : (
                  <span className="text-white/90">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          <h1 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              {subtitle}
            </p>
          )}

          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E8CA80]/50 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#F4E1AC] backdrop-blur-sm transition hover:bg-white/20 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}
