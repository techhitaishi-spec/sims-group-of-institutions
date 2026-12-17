import React from "react";
import { Quote } from "lucide-react";
import { LEADERSHIP_MESSAGE } from "../data/simsData";
import { PageShell } from "./PageShell";

interface FoundersMessagePageProps {
  onNavigate: (path: string) => void;
}

export function FoundersMessagePage({ onNavigate }: FoundersMessagePageProps) {
  return (
    <PageShell
      title="Founder's Message"
      subtitle="Visionary stewardship guiding SIMS Group of Institutions, Guntur."
      breadcrumbs={[
        { label: "About Us", path: "/about-us" },
        { label: "Founder's Message" },
      ]}
      onNavigate={onNavigate}
    >
      <div className="grid gap-8 rounded-3xl bg-[#0F3D24] p-8 text-white shadow-lg lg:grid-cols-[280px_1fr] lg:p-12">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <img
            src={LEADERSHIP_MESSAGE.image}
            alt={LEADERSHIP_MESSAGE.role}
            className="h-64 w-64 rounded-2xl object-cover shadow-md border border-[#E8CA80]/30"
          />
          <p className="mt-4 font-serif text-xl font-semibold text-[#E8CA80]">
            SIMS Leadership
          </p>
          <p className="text-sm text-white/80">{LEADERSHIP_MESSAGE.role}</p>
        </div>

        <div>
          <Quote className="h-10 w-10 text-[#E8CA80]" />
          <h2 className="mt-4 font-serif text-3xl font-semibold text-[#F4E1AC]">
            {LEADERSHIP_MESSAGE.title}
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-white/90">
            {LEADERSHIP_MESSAGE.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
