import React, { useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Stethoscope,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  RESEARCH_HIGHLIGHTS,
  SCHOOLS,
  SIMS_ADVANTAGES,
} from "../data/simsData";
import { AffiliationsCarousel } from "./AffiliationsCarousel";
import { MaskedImageReveal, Reveal } from "./Reveal";
import type { ModalKind } from "./Navbar";

interface SchoolsAdvantageResearchProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

const ADVANTAGE_ICONS = {
  faculty: GraduationCap,
  practical: FlaskConical,
  infrastructure: Building2,
  clinical: Stethoscope,
  placement: HeartHandshake,
} as const;

const ADVANTAGE_MEDIA = {
  faculty: {
    image: "/src/assets/images/card_university_library_life_1797070184501.jpg",
    kicker: "25+ Years of Academic Legacy",
    collapsedScrim:
      "from-[#072415]/92 via-[#0D3C22]/58 to-[#072415]/28",
    modalKind: "heritage" as ModalKind,
    ctaLabel: "Meet Our Academic Heritage",
  },
  practical: {
    image: "/src/assets/images/card_pharmacy_research_lab_1797070181740.jpg",
    kicker: "Semester-One Lab Immersion",
    collapsedScrim:
      "from-[#31190D]/92 via-[#522C18]/58 to-[#2B160B]/28",
    modalKind: "research" as ModalKind,
    ctaLabel: "Explore Research & Labs",
  },
  infrastructure: {
    image: "/src/assets/images/hero_sims_campus_aerial_1797070182033.jpg",
    kicker: "Kalam & B.R. Prasad Blocks",
    collapsedScrim:
      "from-[#17361F]/90 via-[#594418]/48 to-[#122D1B]/25",
    modalKind: "tour" as ModalKind,
    ctaLabel: "View Campus Facilities",
  },
  clinical: {
    image: "/src/assets/images/card_clinical_hospital_care_1797070182397.jpg",
    kicker: "10+ Teaching Hospital Tie-Ups",
    collapsedScrim:
      "from-[#092C19]/92 via-[#134E2E]/56 to-[#082415]/28",
    modalKind: "programs" as ModalKind,
    ctaLabel: "Explore Clinical Programs",
  },
  placement: {
    image: "/images/1758344009WhatsApp Image 2025-09-20 at 9.46.02 AM.jpeg",
    kicker: "95% Clinical & Placement Support",
    collapsedScrim:
      "from-[#3B1E10]/92 via-[#673A1D]/54 to-[#29140A]/28",
    modalKind: "admissions" as ModalKind,
    ctaLabel: "Apply for Admissions",
  },
} as const;

export function SchoolsAdvantageResearch({
  onOpenModal,
}: SchoolsAdvantageResearchProps) {
  const [activeInstitutionIdx, setActiveInstitutionIdx] = useState(0);
  const [activeAdvantageIdx, setActiveAdvantageIdx] = useState(0);
  const activeInstitution = SCHOOLS[activeInstitutionIdx];

  return (
    <div className="bg-[#FCF9F2]">
      {/* Section 5: Spacious Full-Width Constituent Institutions & Colleges Showcase on Sunlit Ivory */}
      <section
        id="institutions"
        className="relative overflow-hidden bg-gradient-to-b from-[#FAF5EA] via-[#FBF7EE] to-[#F5EEDF] py-18 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          {/* Editorial Header Row */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#DFCFA9] pb-7 lg:flex-row lg:items-end">
            <Reveal direction="left" className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#B88B36]" />
                <span className="text-[11px] font-bold tracking-[0.22em] text-[#8A5422] uppercase">
                  Constituent Colleges
                </span>
              </div>
              <h2 className="mt-2 font-editorial text-4xl font-semibold leading-tight text-[#0C351E] sm:text-5xl">
                Our Institutions &amp;{" "}
                <span className="italic text-[#8A5422]">Colleges</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#463B30] sm:text-[15px]">
                Five nationally approved healthcare and professional colleges operating together across our Mangaldas Nagar, Guntur campus.
              </p>
            </Reveal>

            <Reveal direction="right" className="shrink-0">
              <button
                type="button"
                onClick={() => onOpenModal("programs", "All")}
                className="inline-flex items-center gap-2 rounded-full border border-[#0E3F24] bg-[#0E3F24] px-6 py-3 text-xs font-semibold text-[#FCF9F2] shadow-[0_10px_24px_rgba(12,48,28,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#165231] whitespace-nowrap cursor-pointer"
              >
                <span>View All 10 Degree Programs</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#F4E1AC]" />
              </button>
            </Reveal>
          </div>

          {/* Untruncated 5-Column Horizontal Institution Selector Tabs */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {SCHOOLS.map((inst, idx) => {
              const selected = idx === activeInstitutionIdx;
              return (
                <button
                  key={inst.id}
                  type="button"
                  onClick={() => setActiveInstitutionIdx(idx)}
                  onMouseEnter={() => setActiveInstitutionIdx(idx)}
                  className={`group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                    selected
                      ? "border-[#DFC076] bg-gradient-to-b from-[#0D3C22] to-[#082616] text-[#FCF9F2] shadow-[0_16px_34px_rgba(10,40,23,0.24)]"
                      : "border-[#E3D5B7] bg-[#FFFDF9] text-[#18291E] hover:border-[#C89F48] hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-editorial text-xl font-bold tabular-nums leading-none ${
                        selected ? "text-[#F0DC9E]" : "text-[#9A6A2C]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-[10.5px] font-semibold tracking-wider uppercase ${
                        selected ? "text-[#E8D29B]/90" : "text-[#7A5934]"
                      }`}
                    >
                      {inst.category}
                    </span>
                  </div>

                  <span
                    className={`mt-3 font-editorial text-[17px] font-bold leading-snug ${
                      selected ? "text-[#FCF9F2]" : "text-[#0D3520] group-hover:text-[#7E4A1E]"
                    }`}
                  >
                    {inst.title}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`mt-3 h-[2px] rounded-full transition-all duration-300 ${
                      selected
                        ? "w-full bg-gradient-to-r from-[#E6C87E] to-[#F5E3B2]"
                        : "w-6 bg-[#D9C7A3] group-hover:w-12 group-hover:bg-[#C89F48]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Spacious Full-Width 12-Column Featured Institution Stage */}
          <div className="mt-6 overflow-hidden rounded-3xl border border-[#DFC076]/60 bg-[#2C180E] shadow-[0_24px_56px_rgba(24,14,7,0.2)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeInstitution.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid items-stretch lg:grid-cols-12"
              >
                {/* Left 6 cols: Full-Bleed Institution Photography */}
                <div className="relative min-h-[290px] overflow-hidden bg-[#1D1009] lg:col-span-6 lg:min-h-[380px]">
                  <img
                    src={activeInstitution.image}
                    alt={activeInstitution.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1008]/85 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#2C180E]/55"
                  />
                  <div className="absolute bottom-5 left-6 right-6 flex items-center gap-2 text-xs font-semibold text-[#F4E1AC]">
                    <span className="tabular-nums">
                      0{activeInstitutionIdx + 1} / 0{SCHOOLS.length}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>SIMS Group of Institutions, Guntur</span>
                  </div>
                </div>

                {/* Right 6 cols: Warm Burnished Espresso Detail Showcase */}
                <div className="relative flex flex-col justify-between leather-detail-card p-7 text-[#FCF9F2] sm:p-9 lg:col-span-6">
                  <div>
                    <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#E8D29B] uppercase">
                      <span>{activeInstitution.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Nationally Approved</span>
                    </div>

                    <h3 className="mt-2 font-editorial text-3xl font-bold leading-tight text-[#FCF9F2] sm:text-[2.2rem]">
                      {activeInstitution.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#F2E9D8]/90 sm:text-[15px]">
                      {activeInstitution.content}
                    </p>

                    <div className="mt-6 space-y-2.5 border-t border-[#E6C87E]/22 pt-5">
                      {activeInstitution.highlights.map((h) => (
                        <div
                          key={h}
                          className="flex items-center gap-3 rounded-xl border border-[#DFC076]/25 bg-[#0D3520]/65 px-4 py-2.5 text-xs font-medium text-[#F5E8C5]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E6C87E]" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5 border-t border-[#E6C87E]/22 pt-5">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal("programs", activeInstitution.category)
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F4E1AC] via-[#DFB963] to-[#C2953B] px-5.5 py-2.5 text-xs font-bold text-[#14251C] shadow-md transition-all hover:-translate-y-0.5 hover:brightness-105 whitespace-nowrap cursor-pointer"
                    >
                      <span>Explore {activeInstitution.shortTitle} Courses</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenModal("admissions")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C87E]/65 px-5 py-2.5 text-xs font-semibold text-[#F4E1AC] transition-colors hover:bg-[#E6C87E] hover:text-[#14251C] whitespace-nowrap cursor-pointer"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Section 9: Dedicated Full-Width Deep Botanical Forest Green Research & Innovation Band */}
      <section
        id="research"
        className="relative overflow-hidden border-y border-[#DFC076]/45 hero-forest-mesh py-18 text-[#FCF9F2] lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-vertical-sheen opacity-50"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Left 5 cols: Tall Framed Clinical & Laboratory Research Photography */}
            <Reveal direction="left" className="flex lg:col-span-5">
              <div className="relative flex w-full min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl border border-[#E6C87E]/55 bg-[#082415] shadow-[0_24px_56px_rgba(5,18,11,0.42)]">
                <MaskedImageReveal
                  src="/src/assets/images/card_clinical_hospital_care_1797070182397.jpg"
                  alt="SIMS Research & Clinical Innovation"
                  className="absolute inset-0 h-full w-full rounded-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#072012]/95 via-[#0B2E1B]/35 to-transparent"
                />
                <div className="relative z-10 p-6 sm:p-7">
                  <span className="text-[11px] font-bold tracking-[0.22em] text-[#F0DC9E] uppercase">
                    Evidence-Based Discovery
                  </span>
                  <p className="mt-1.5 font-editorial text-2xl font-semibold leading-snug text-[#FCF9F2]">
                    Translating analytical science &amp; bedside inquiry into community healthcare impact.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right 7 cols: Research Narrative + 3 Sunlit Ivory Editorial Pillars */}
            <Reveal direction="right" delay={0.08} className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-bold tracking-[0.22em] text-[#E8D29B] uppercase">
                    Discovery &amp; Clinical Science
                  </span>
                  <span className="h-[1px] w-12 bg-gradient-to-r from-[#DFC076] to-transparent" />
                </div>

                <h2 className="mt-2 font-editorial text-4xl font-semibold text-[#FCF9F2] sm:text-5xl">
                  Research &amp;{" "}
                  <span className="italic text-[#F2DDA2]">Innovation</span>
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#EFE8D8]/88 sm:text-[15.5px]">
                  {RESEARCH_HIGHLIGHTS.subtitle}
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  {RESEARCH_HIGHLIGHTS.pillars.map((pillar, idx) => (
                    <div
                      key={pillar.title}
                      className="flex flex-col justify-between rounded-2xl border border-[#DFC076]/55 bg-[#FFFDF8] p-5 text-[#14251C] shadow-[0_14px_32px_rgba(6,20,12,0.28)] transition-transform duration-200 hover:-translate-y-1"
                    >
                      <div>
                        <span className="font-editorial text-2xl font-bold tabular-nums text-[#8A5422]">
                          0{idx + 1}
                        </span>
                        <h3 className="mt-2 font-editorial text-lg font-bold leading-snug text-[#0D3520]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#463B30]">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#DFC076]/25 pt-5">
                <span className="text-xs font-medium text-[#E8D29B]/90">
                  PCI, AICTE, INC &amp; IAP Aligned Research Culture
                </span>
                <button
                  type="button"
                  onClick={() => onOpenModal("research")}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F4E1AC] via-[#DFB963] to-[#C2953B] px-6 py-2.5 text-xs font-bold text-[#14251C] shadow-[0_10px_26px_rgba(6,18,11,0.35)] transition-all hover:-translate-y-0.5 hover:brightness-105 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Research Initiatives</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 8: The SIMS Advantage (Expanding 5-Panel Photo Accordion) + Burnished Espresso Approvals Showcase */}
      <section
        id="advantage"
        className="relative overflow-hidden bg-gradient-to-b from-[#FCF8EE] via-[#F7F1E2] to-[#FCF9F2] py-18 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-12 h-80 w-80 rounded-full bg-[#135330]/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-[#C8993B]/12 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3.5">
              <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#C9A04A]" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#7D4D23]">
                Why Choose SIMS
              </span>
              <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#C9A04A]" />
            </div>

            <h2 className="mt-2.5 font-editorial text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              <span className="text-[#0C3720]">The SIMS </span>
              <span className="italic text-[#8A5422]">Advantage</span>
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#453528] sm:text-[15.5px]">
              Built on academic discipline, hospital immersion, and ethical student mentorship.
            </p>
          </Reveal>

          {/* Interactive Expanding 5-Panel Photographic Accordion Gallery */}
          <div className="mt-10 flex flex-col gap-3.5 lg:h-[470px] lg:flex-row">
            {SIMS_ADVANTAGES.map((adv, idx) => {
              const Icon = ADVANTAGE_ICONS[adv.id];
              const meta = ADVANTAGE_MEDIA[adv.id];
              const isExpanded = idx === activeAdvantageIdx;

              return (
                <div
                  key={adv.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onClick={() => setActiveAdvantageIdx(idx)}
                  onMouseEnter={() => setActiveAdvantageIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveAdvantageIdx(idx);
                    }
                  }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-[#0E2F1D] transition-[flex-grow,min-height,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3B23] ${
                    isExpanded
                      ? "min-h-[340px] border-[#DFC076] shadow-[0_24px_54px_rgba(12,42,24,0.26)] lg:min-h-0 lg:flex-[3.2]"
                      : "min-h-[104px] border-[#D8C7A2]/80 shadow-[0_10px_24px_rgba(24,28,22,0.12)] hover:border-[#C89F48] lg:min-h-0 lg:flex-[1]"
                  }`}
                >
                  <img
                    src={meta.image}
                    alt={adv.title}
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out ${
                      isExpanded
                        ? "scale-100 brightness-100"
                        : "scale-110 brightness-90 group-hover:scale-105"
                    }`}
                  />

                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t transition-opacity duration-500 ${
                      isExpanded
                        ? "from-[#072214]/95 via-[#0F321E]/50 to-transparent"
                        : meta.collapsedScrim
                    }`}
                  />

                  {isExpanded && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-[#F4E1AC] to-transparent"
                    />
                  )}

                  <div className="relative z-10 flex items-center justify-between gap-2 p-5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 ${
                        isExpanded
                          ? "border-[#F4E1AC]/85 bg-gradient-to-br from-[#F4E1AC] via-[#DFB963] to-[#C2953B] text-[#12261B] shadow-[0_8px_20px_rgba(0,0,0,0.3)]"
                          : "border-[#F0DC9E]/45 bg-[#092415]/60 text-[#F4E1AC] backdrop-blur-xs group-hover:bg-[#E6C87E] group-hover:text-[#14251C]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <span
                      className={`font-editorial text-2xl font-bold tabular-nums leading-none transition-colors ${
                        isExpanded
                          ? "text-[#F4E1AC]"
                          : "text-[#FCF9F2]/65 group-hover:text-[#F4E1AC]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="relative z-10 p-5 pt-2 sm:p-6">
                    {isExpanded ? (
                      <motion.div
                        key={`open-${adv.id}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#F1DBA0]">
                          <span className="tabular-nums">
                            0{idx + 1} / 0{SIMS_ADVANTAGES.length}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{meta.kicker}</span>
                        </div>

                        <h3 className="mt-2 font-editorial text-2xl font-bold text-[#FCF9F2] sm:text-3xl">
                          {adv.title}
                        </h3>

                        <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#EFE8D8]/92">
                          {adv.description}
                        </p>

                        <div className="mt-5 flex items-center justify-between border-t border-[#F0DC9E]/25 pt-4">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenModal(meta.modalKind);
                            }}
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F4E1AC] via-[#DFB963] to-[#C2953B] px-5 py-2 text-xs font-bold text-[#14251C] shadow-[0_8px_22px_rgba(6,18,11,0.4)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105 whitespace-nowrap cursor-pointer"
                          >
                            <span>{meta.ctaLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <div>
                        <h3 className="font-editorial text-xl font-bold leading-snug text-[#FCF9F2] transition-colors group-hover:text-[#F4E1AC]">
                          {adv.title}
                        </h3>
                        <p className="mt-1 text-[11.5px] font-medium text-[#EED79B]/85 line-clamp-1">
                          {meta.kicker}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Verified Regulatory Approvals & University Affiliations Showcase */}
          <AffiliationsCarousel />
        </div>
      </section>
    </div>
  );
}
