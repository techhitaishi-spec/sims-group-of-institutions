import React, { useState } from "react";
import { X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "../data/simsData";
import { PageShell } from "./PageShell";

interface PhotoGalleryPageProps {
  onNavigate: (path: string) => void;
}

export function PhotoGalleryPage({ onNavigate }: PhotoGalleryPageProps) {
  const [category, setCategory] = useState<"All" | GalleryItem["category"]>("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const categories: Array<"All" | GalleryItem["category"]> = [
    "All",
    "Campus",
    "Labs",
    "Graduation",
    "Events",
  ];

  const filtered =
    category === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <PageShell
      title="Photo Gallery"
      subtitle="Explore campus life, laboratories, clinical rotations, and milestone celebrations at SIMS."
      breadcrumbs={[{ label: "Photo Gallery" }]}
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

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <button
            key={item.src + idx}
            type="button"
            onClick={() => setLightbox(item)}
            className="group overflow-hidden rounded-2xl border border-[#0F3D24]/10 bg-white text-left shadow-sm transition hover:shadow-md cursor-pointer"
          >
            <div className="overflow-hidden">
              <img
                src={item.src}
                alt={item.caption}
                className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <span className="inline-block rounded-full bg-[#FAF8F3] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F3D24]">
                {item.category}
              </span>
              <p className="mt-2 text-sm font-medium text-[#18291E]">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white hover:bg-black/80 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              className="max-h-[75vh] w-full object-contain bg-black"
            />
            <div className="p-4">
              <p className="text-sm font-semibold text-[#0F3D24]">
                {lightbox.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  );
}
