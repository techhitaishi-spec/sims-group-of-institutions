import React, { useState } from "react";
import { ArrowRight, Calendar } from "lucide-react";
import { NEWS_EVENTS, type NewsItem } from "../data/simsData";
import { PageShell } from "./PageShell";

interface NewsPageProps {
  onNavigate: (path: string) => void;
}

export function NewsPage({ onNavigate }: NewsPageProps) {
  const [category, setCategory] = useState<"All" | NewsItem["category"]>("All");
  const categories: Array<"All" | NewsItem["category"]> = [
    "All",
    "Events",
    "Academic",
    "Placements",
  ];

  const items =
    category === "All"
      ? NEWS_EVENTS
      : NEWS_EVENTS.filter((item) => item.category === category);

  return (
    <PageShell
      title="News & Events"
      subtitle="Latest announcements, academic seminars, health camps, and campus placement drives at SIMS."
      breadcrumbs={[{ label: "News & Events" }]}
      onNavigate={onNavigate}
    >
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
              category === cat
                ? "bg-[#0F3D24] text-white"
                : "border border-[#0F3D24]/20 bg-white text-[#0F3D24] hover:bg-[#0F3D24]/5"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#0F3D24]/10 bg-white shadow-sm transition hover:shadow-md"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-52 w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between text-xs text-[#4A5D50]">
                <span className="rounded-full bg-[#FAF8F3] px-2.5 py-0.5 font-semibold text-[#0F3D24]">
                  {item.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {item.displayDate}
                </span>
              </div>
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#0F3D24]">
                {item.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5D50]">
                {item.excerpt}
              </p>
              <button
                type="button"
                onClick={() => onNavigate(`/news/${item.slug}`)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F3D24] hover:text-[#C9A452] cursor-pointer"
              >
                Read Full Story
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
