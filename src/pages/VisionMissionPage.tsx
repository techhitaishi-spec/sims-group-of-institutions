import React from "react";
import { CheckCircle2, Compass, Eye, Target } from "lucide-react";
import { ABOUT_SIMS } from "../data/simsData";
import { PageShell } from "./PageShell";

interface VisionMissionPageProps {
  onNavigate: (path: string) => void;
}

export function VisionMissionPage({ onNavigate }: VisionMissionPageProps) {
  return (
    <PageShell
      title="Vision, Mission & Objectives"
      subtitle="Guiding principles that shape academic rigor and clinical excellence at SIMS Group of Institutions."
      breadcrumbs={[
        { label: "About Us", path: "/about-us" },
        { label: "Vision, Mission & Objectives" },
      ]}
      onNavigate={onNavigate}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl bg-[#0F3D24] p-8 text-white shadow-sm">
          <Eye className="h-8 w-8 text-[#E8CA80]" />
          <h2 className="mt-4 font-serif text-2xl font-semibold text-[#F4E1AC]">
            Our Vision
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/90">
            {ABOUT_SIMS.vision}
          </p>
        </div>

        <div className="rounded-3xl border border-[#C9A452]/40 bg-[#C9A452]/15 p-8 text-[#0F3D24] shadow-sm">
          <Target className="h-8 w-8 text-[#0F3D24]" />
          <h2 className="mt-4 font-serif text-2xl font-semibold">
            Our Mission
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2C3E32]">
            {ABOUT_SIMS.mission}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-[#0F3D24]/10 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-3 text-[#0F3D24]">
          <Compass className="h-7 w-7 text-[#C9A452]" />
          <h2 className="font-serif text-2xl font-semibold">
            Core Institutional Objectives
          </h2>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {ABOUT_SIMS.objectives.map((objective, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-2xl bg-[#FAF8F3] p-5 text-sm leading-relaxed text-[#2C3E32]"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F3D24]" />
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
