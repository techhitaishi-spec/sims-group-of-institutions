import React from "react";
import { Award, Building2, GraduationCap, HeartPulse } from "lucide-react";
import { ABOUT_SIMS, SCHOOLS } from "../data/simsData";
import type { ModalKind } from "../components/Navbar";
import { PageShell } from "./PageShell";

interface AboutUsPageProps {
  onNavigate: (path: string) => void;
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

export function AboutUsPage({ onNavigate, onOpenModal }: AboutUsPageProps) {
  const pillars = [
    {
      icon: GraduationCap,
      title: "25+ Years of Legacy",
      desc: "Established in Guntur, shaping generations of healthcare professionals.",
    },
    {
      icon: Building2,
      title: "5 Constituent Colleges",
      desc: "Pharmacy, Physiotherapy, Nursing, Allied Health Sciences & Management.",
    },
    {
      icon: HeartPulse,
      title: "10+ Teaching Hospitals",
      desc: "Clinical rotations and bedside training across multi-specialty hospitals.",
    },
    {
      icon: Award,
      title: "95% Placement Support",
      desc: "Dedicated Training & Placement Cell connecting graduates with leading hospitals.",
    },
  ];

  return (
    <PageShell
      title="About Us"
      subtitle={ABOUT_SIMS.summary}
      breadcrumbs={[{ label: "About Us" }]}
      onNavigate={onNavigate}
    >
      <div className="grid gap-6 md:grid-cols-3">
        <img
          src={ABOUT_SIMS.campusImage}
          alt="SIMS Campus Aerial"
          className="h-64 w-full rounded-2xl object-cover shadow-md"
        />
        <img
          src={ABOUT_SIMS.secondaryImage}
          alt="SIMS Library & Learning"
          className="h-64 w-full rounded-2xl object-cover shadow-md"
        />
        <img
          src={SCHOOLS[0]?.image || ABOUT_SIMS.campusImage}
          alt="SIMS Academic Laboratories"
          className="h-64 w-full rounded-2xl object-cover shadow-md"
        />
      </div>

      <div className="mt-10 rounded-3xl border border-[#0F3D24]/10 bg-white p-8 shadow-sm sm:p-10">
        <h2 className="font-serif text-2xl font-semibold text-[#0F3D24] sm:text-3xl">
          {ABOUT_SIMS.heading}
        </h2>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-[#2C3E32]">
          <p>{ABOUT_SIMS.summary}</p>
          {ABOUT_SIMS.extendedParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-[#0F3D24]/10 bg-[#FAF8F3] p-5"
            >
              <Icon className="h-6 w-6 text-[#0F3D24]" />
              <h3 className="mt-3 font-semibold text-[#0F3D24]">{title}</h3>
              <p className="mt-1 text-sm text-[#4A5D50]">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onOpenModal("admissions")}
            className="rounded-full bg-[#0F3D24] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#155131] cursor-pointer"
          >
            Apply for Admissions 2026–27
          </button>
          <button
            type="button"
            onClick={() => onNavigate("/vision-mission")}
            className="rounded-full border border-[#0F3D24]/25 px-6 py-2.5 text-sm font-semibold text-[#0F3D24] transition hover:bg-[#0F3D24]/5 cursor-pointer"
          >
            Vision & Mission
          </button>
        </div>
      </div>
    </PageShell>
  );
}
