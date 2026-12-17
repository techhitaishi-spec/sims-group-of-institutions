import React from "react";
import { ArrowLeft, Calendar } from "lucide-react";
import { NEWS_EVENTS } from "../data/simsData";
import { PageShell } from "./PageShell";

interface NewsDetailsPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

export function NewsDetailsPage({ slug, onNavigate }: NewsDetailsPageProps) {
  const article =
    NEWS_EVENTS.find((item) => item.slug === slug) || NEWS_EVENTS[0];
  const related = NEWS_EVENTS.filter((item) => item.id !== article.id).slice(
    0,
    3,
  );

  return (
    <PageShell
      title={article.title}
      breadcrumbs={[
        { label: "News & Events", path: "/news" },
        { label: article.displayDate },
      ]}
      onNavigate={onNavigate}
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <article className="overflow-hidden rounded-3xl border border-[#0F3D24]/10 bg-white shadow-sm">
          <img
            src={article.image}
            alt={article.title}
            className="h-80 w-full object-cover"
          />
          <div className="p-8">
            <div className="flex items-center gap-3 text-xs text-[#4A5D50]">
              <span className="rounded-full bg-[#FAF8F3] px-3 py-1 font-semibold text-[#0F3D24]">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {article.displayDate}
              </span>
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#2C3E32]">
              {article.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate("/news")}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#0F3D24]/25 px-5 py-2 text-xs font-semibold text-[#0F3D24] hover:bg-[#0F3D24]/5 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All News & Events
            </button>
          </div>
        </article>

        <aside className="space-y-4">
          <h3 className="font-serif text-xl font-semibold text-[#0F3D24]">
            Recent Updates
          </h3>
          {related.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(`/news/${item.slug}`)}
              className="flex w-full gap-3 rounded-2xl border border-[#0F3D24]/10 bg-white p-3 text-left transition hover:shadow-md cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-16 w-16 shrink-0 rounded-xl object-cover"
              />
              <div>
                <p className="text-[11px] font-semibold text-[#C9A452]">
                  {item.displayDate}
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs font-semibold text-[#0F3D24]">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </aside>
      </div>
    </PageShell>
  );
}
