import React, { useState } from "react";
import {
  ArrowRight,
  Award,
  Building2,
  Microscope,
  Play,
  Stethoscope,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ABOUT_SIMS } from "../data/simsData";
import { Reveal } from "./Reveal";
import type { ModalKind } from "./Navbar";

interface UniversityIntroProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

const CAMPUS_SPOTLIGHTS = [
  {
    src: ABOUT_SIMS.campusImage,
    alt: "SIMS Group of Institutions Main Campus Complex, Guntur",
  },
  {
    src: "/src/assets/images/card_clinical_hospital_care_1797070182397.jpg",
    alt: "Clinical Teaching Hospital Rotations at SIMS",
  },
  {
    src: "/src/assets/images/card_pharmacy_research_lab_1797070181740.jpg",
    alt: "Pharmaceutical Sciences Research Laboratory",
  },
  {
    src: ABOUT_SIMS.secondaryImage,
    alt: "SIMS Central Health Sciences Library",
  },
] as const;

const INSTITUTIONAL_PILLARS = [
  {
    label: "Clinical Exposure",
    href: "#facilities",
    icon: Stethoscope,
  },
  {
    label: "Advanced Research",
    href: "#research",
    icon: Microscope,
  },
  {
    label: "Hospital Tie-Ups",
    href: "#approvals",
    icon: Building2,
  },
  {
    label: "Holistic Growth",
    href: "#campus-life",
    icon: Award,
  },
] as const;

export function UniversityIntro({ onOpenModal }: UniversityIntroProps) {
  const [activePhoto, setActivePhoto] = useState(0);

  return (
    <section id="about" className="relative overflow-hidden bg-[#FAF5E9] pt-12 pb-20 lg:pt-16 lg:pb-24">
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: ABOUT SIMS Editorial Narrative & Know More Button */}
          <Reveal direction="left" className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#C9A048]" />
              <span className="text-[11px] font-bold tracking-[0.22em] text-[#967227] uppercase">
                {ABOUT_SIMS.eyebrow}
              </span>
            </div>

            <h2 className="mt-3 font-editorial text-4xl font-semibold leading-[1.08] text-[#0F3524] sm:text-[2.65rem]">
              {ABOUT_SIMS.heading}
            </h2>

            <p className="mt-4 text-[14.5px] leading-relaxed text-[#2A3D31]">
              {ABOUT_SIMS.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenModal("heritage")}
                className="inline-flex items-center gap-2 rounded-full border border-[#B9913B]/75 bg-[#FBF8F0] px-6 py-2.5 text-sm font-semibold text-[#0F3524] shadow-[0_6px_18px_rgba(15,53,36,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F3524] hover:bg-[#0F3524] hover:text-[#FAF5E9] whitespace-nowrap cursor-pointer"
              >
                <span>Know More</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#approvals"
                className="text-xs font-semibold text-[#45281A] underline decoration-[#D2AC58] underline-offset-4 transition-colors hover:text-[#0F3524]"
              >
                Vision &amp; Approvals
              </a>
            </div>
          </Reveal>

          {/* Center: Organic Campus Media Showcase with Play Trigger & 4-Dot Switcher */}
          <Reveal direction="up" delay={0.08} className="lg:col-span-4">
            <div className="relative">
              <div className="group relative aspect-[16/10] overflow-hidden rounded-[26px] border border-[#D8C7A0]/70 bg-[#0F3524] shadow-[0_22px_48px_rgba(15,53,36,0.16)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={CAMPUS_SPOTLIGHTS[activePhoto].src}
                    src={CAMPUS_SPOTLIGHTS[activePhoto].src}
                    alt={CAMPUS_SPOTLIGHTS[activePhoto].alt}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0.4, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#082415]/35 via-transparent to-transparent" />

                {/* Center Circular Emerald Play Button Launching Virtual Tour */}
                <button
                  type="button"
                  onClick={() => onOpenModal("tour")}
                  aria-label="Launch SIMS Campus Tour"
                  className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FAF5E9]/90 bg-[#0F3D24]/88 text-[#FAF5E9] shadow-[0_12px_30px_rgba(8,36,21,0.45)] backdrop-blur-xs transition-all duration-200 hover:scale-110 hover:bg-[#165231] cursor-pointer"
                >
                  <Play className="h-5 w-5 fill-current ml-0.5" />
                </button>
              </div>

              {/* Clean 4-Dot Pagination Under Campus Showcase */}
              <div className="mt-4 flex items-center justify-center gap-2">
                {CAMPUS_SPOTLIGHTS.map((item, idx) => (
                  <button
                    key={item.alt}
                    type="button"
                    aria-label={`View campus image ${idx + 1}`}
                    onClick={() => setActivePhoto(idx)}
                    className={`h-2 rounded-full transition-all duration-250 cursor-pointer ${
                      idx === activePhoto
                        ? "w-5 bg-[#C59B3E]"
                        : "w-2 bg-[#D6C5A2] hover:bg-[#B9913B]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: Four Sculpted Warm-Ivory Institutional Strength Cards */}
          <Reveal direction="right" delay={0.14} className="lg:col-span-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {INSTITUTIONAL_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <a
                    key={pillar.label}
                    href={pillar.href}
                    className="group flex flex-col items-center justify-center rounded-2xl border border-[#E5D7B9] bg-gradient-to-b from-[#FCF9F1] to-[#F3EBD8] px-3 py-6 text-center shadow-[0_10px_26px_rgba(15,53,36,0.06)] transition-all duration-250 hover:-translate-y-1 hover:border-[#C9A048] hover:shadow-[0_16px_34px_rgba(15,53,36,0.12)]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F3524]/8 text-[#0F3524] transition-colors group-hover:bg-[#0F3524] group-hover:text-[#F0DC9E]">
                      <Icon className="h-5.5 w-5.5 stroke-[1.75]" />
                    </span>
                    <span className="mt-3.5 text-xs font-semibold leading-snug text-[#18291E] group-hover:text-[#0F3524]">
                      {pillar.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Sweeping Deep Forest Green & Gold Ribbon Wave Along Bottom Seam */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-11 w-full sm:h-14"
      >
        <path
          d="M0,36 C280,-6 620,68 980,38 C1200,18 1340,22 1440,38 L1440,72 L0,72 Z"
          fill="#0B2E1B"
        />
        <path
          d="M0,36 C280,-6 620,68 980,38 C1200,18 1340,22 1440,38"
          fill="none"
          stroke="#D9B768"
          strokeWidth="2"
        />
      </svg>
    </section>
  );
}
