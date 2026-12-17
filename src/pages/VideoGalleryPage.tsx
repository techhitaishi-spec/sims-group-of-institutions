import React from "react";
import { PlayCircle } from "lucide-react";
import { PageShell } from "./PageShell";

interface VideoGalleryPageProps {
  onNavigate: (path: string) => void;
}

export function VideoGalleryPage({ onNavigate }: VideoGalleryPageProps) {
  const highlights = [
    {
      title: "SIMS Campus & Academic Blocks Tour",
      category: "Campus Tour",
      duration: "03:45",
      thumbnail: "/src/assets/images/hero_sims_campus_aerial_1797070182033.jpg",
    },
    {
      title: "Clinical Rotations & Teaching Hospital Tie-Ups",
      category: "Clinical Training",
      duration: "04:20",
      thumbnail: "/src/assets/images/card_clinical_hospital_care_1797070182397.jpg",
    },
    {
      title: "Pharmacy & Physiotherapy Research Laboratories",
      category: "Laboratories",
      duration: "03:15",
      thumbnail: "/src/assets/images/card_pharmacy_research_lab_1797070181740.jpg",
    },
  ];

  return (
    <PageShell
      title="Video Gallery"
      subtitle="Campus showcases, laboratory walkthroughs, and academic highlights from SIMS Group of Institutions."
      breadcrumbs={[{ label: "Video Gallery" }]}
      onNavigate={onNavigate}
    >
      <div className="grid gap-6 md:grid-cols-3">
        {highlights.map((video) => (
          <div
            key={video.title}
            className="overflow-hidden rounded-2xl border border-[#0F3D24]/10 bg-white shadow-sm"
          >
            <div className="relative">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="h-52 w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <PlayCircle className="h-12 w-12 text-[#F4E1AC]" />
              </div>
              <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-0.5 text-xs font-medium text-white">
                {video.duration}
              </span>
            </div>
            <div className="p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A452]">
                {video.category}
              </span>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#0F3D24]">
                {video.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-[#4A5D50]">
        Additional event and convocation videos will be updated soon.
      </p>
    </PageShell>
  );
}
