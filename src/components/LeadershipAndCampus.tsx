import React, { useState } from "react";
import { ArrowRight, Compass, Images, Quote } from "lucide-react";
import { motion } from "motion/react";
import { LEADERSHIP_MESSAGE, MANAGING_DIRECTORS, SIMS_CONTACT } from "../data/simsData";
import { Reveal } from "./Reveal";
import type { ModalKind } from "./Navbar";

interface LeadershipAndCampusProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

const CAMPUS_MOSAIC = [
  {
    src: "/src/assets/images/hero_sims_campus_aerial_1797070182033.jpg",
    caption: "SIMS Academic Courtyard & Lawns",
    featured: true,
  },
  {
    src: "/src/assets/images/card_university_library_life_1797070184501.jpg",
    caption: "Central Health Sciences Library",
    featured: false,
  },
  {
    src: "/src/assets/images/card_physiotherapy_rehab_1797070182135.jpg",
    caption: "Rehabilitation & Clinical Suites",
    featured: false,
  },
  {
    src: "/src/assets/images/card_clinical_hospital_care_1797070182397.jpg",
    caption: "Teaching Hospital Rotations",
    featured: false,
  },
] as const;

const CAMPUS_AMENITIES = [
  "Digital & Central Health Sciences Library",
  "Separate Boys & Girls Campus Hostels",
  "College Bus Transport Across Guntur",
  "Seminars & Community Health Initiatives",
] as const;

export function LeadershipAndCampus({ onOpenModal }: LeadershipAndCampusProps) {
  const [selectedLeaderIndex, setSelectedLeaderIndex] = useState(0);
  const activeLeader = MANAGING_DIRECTORS.leaders[selectedLeaderIndex];

  return (
    <div>
      {/* SECTION A: Dedicated Standalone Message from the Founder Showcase (Deep Forest Emerald & Champagne Gold) */}
      <section
        id="leadership"
        className="relative overflow-hidden border-y border-[#DFC076]/50 hero-forest-mesh py-20 text-[#FCF9F2] lg:py-26"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-vertical-sheen opacity-55"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#DFC076]/55 bg-[#082214]/55 p-7 shadow-[0_28px_68px_rgba(4,16,9,0.45)] backdrop-blur-xs sm:p-10 lg:p-14">
            {/* Engraved Inner Architectural Hairline Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3.5 rounded-[18px] border border-[#E6C87E]/20"
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left 4 cols: Commanding Monumental Portrait of the Founder */}
              <Reveal direction="left" className="lg:col-span-4">
                <div className="mx-auto max-w-[300px] lg:max-w-none">
                  <div className="relative overflow-hidden rounded-2xl border-2 border-[#E6C87E]/75 bg-[#071D11] p-2 shadow-[0_22px_50px_rgba(4,14,8,0.55)]">
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#0D2E1C]">
                      <img
                        src={LEADERSHIP_MESSAGE.image}
                        alt={LEADERSHIP_MESSAGE.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>

                  {/* Engraved Institutional Nameplate */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E6C87E]/30 pt-4">
                    <div>
                      <p className="font-editorial text-xl font-bold text-[#F4E1AC]">
                        Founder
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#EFE8D8]/85">
                        SIMS Group of Institutions · Guntur
                      </p>
                    </div>
                    <img
                      src={SIMS_CONTACT.emblem}
                      alt="SIMS Crest"
                      className="h-12 w-auto shrink-0 object-contain drop-shadow-[0_4px_10px_rgba(4,14,8,0.5)]"
                    />
                  </div>
                </div>
              </Reveal>

              {/* Right 8 cols: Full Visionary Editorial Address */}
              <Reveal direction="right" delay={0.08} className="lg:col-span-8">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-12 bg-[#E6C87E]" />
                  <span className="text-[11px] font-bold tracking-[0.24em] text-[#E8D29B] uppercase">
                    Visionary Leadership
                  </span>
                </div>

                <h2 className="mt-3 font-editorial text-4xl font-semibold leading-tight text-[#FCF9F2] sm:text-5xl">
                  Message from the{" "}
                  <span className="italic text-[#F2DDA2]">Founder</span>
                </h2>

                <div className="mt-7 flex items-start gap-4">
                  <Quote className="mt-1 h-8 w-8 shrink-0 text-[#DFC076]/75" />
                  <blockquote className="font-editorial text-2xl italic leading-relaxed text-[#FCF9F2] sm:text-[1.72rem]">
                    {LEADERSHIP_MESSAGE.excerpt}”
                  </blockquote>
                </div>

                <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#EFE8D8]/88 sm:text-[15.5px]">
                  {LEADERSHIP_MESSAGE.paragraphs[1]}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-[#E6C87E]/25 pt-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#E8D29B]/90">
                    <span>25+ Years of Academic Legacy</span>
                    <span aria-hidden="true">·</span>
                    <span>Five Constituent Institutions</span>
                    <span aria-hidden="true">·</span>
                    <span>Mangaldas Nagar, Guntur</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenModal("founder")}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F4E1AC] via-[#DFB963] to-[#C2953B] px-6 py-3 text-xs font-bold text-[#14251C] shadow-[0_12px_28px_rgba(4,14,8,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 whitespace-nowrap cursor-pointer"
                  >
                    <span>Read Complete Address</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: Dedicated Managing Leadership — "Visionaries Behind SIMS" Architectural Espresso & Gold Showcase */}
      <section
        id="directors"
        className="relative overflow-hidden border-b border-[#DFC076]/50 espresso-panel-mesh py-20 text-[#FCF9F2] lg:py-26"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-vertical-sheen opacity-35"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            {/* Heroic Dark Espresso & Brushed Champagne-Gold Architectural Frame */}
            <div className="visionaries-stage relative overflow-hidden rounded-3xl border border-[#DFC076]/60">
              {/* Softly Blended Bottom-Left Campus Facade Silhouette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-56 w-full max-w-[460px] overflow-hidden opacity-25 mix-blend-luminosity sm:h-64"
              >
                <img
                  src={MANAGING_DIRECTORS.campusWatermark}
                  alt=""
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-bottom sepia-[0.65] contrast-115"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#1D1008]/35 via-[#25140B]/78 to-[#25140B]" />
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-[#23130A]" />
              </div>

              {/* Upper-Right Brushed Metallic Gold Diagonal Beam */}
              <div
                aria-hidden="true"
                className="visionaries-gold-ribbon pointer-events-none absolute -top-2 right-0 hidden h-[86%] w-[64%] opacity-90 md:block"
              />

              <div className="relative z-10 grid items-stretch md:grid-cols-12">
                {/* Left 5 Cols: Visionaries Behind SIMS Editorial Lead */}
                <div className="flex flex-col justify-center px-7 py-10 sm:px-10 md:col-span-5 md:py-14 lg:px-12">
                  <span className="text-[11px] font-bold tracking-[0.22em] text-[#E8D29B] uppercase">
                    {MANAGING_DIRECTORS.sectionEyebrow}
                  </span>

                  <h2 className="mt-3 font-editorial text-5xl font-semibold leading-[0.98] tracking-tight text-[#FCF9F2] sm:text-[3.4rem] lg:text-[3.85rem]">
                    {MANAGING_DIRECTORS.sectionTitleLead}
                    <span className="block text-[#E9C97C]">
                      {MANAGING_DIRECTORS.sectionTitleAccent}
                    </span>
                  </h2>

                  {/* Glowing Champagne Hairline */}
                  <div className="mt-6 h-[1.5px] w-28 bg-gradient-to-r from-[#F4DF9F] via-[#DFB963] to-transparent" />

                  <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#EFE8D8]/92 sm:text-[15.5px]">
                    {MANAGING_DIRECTORS.leadStatement}
                  </p>

                  <div className="mt-7 h-[2px] w-10 bg-[#E6C473]" />
                </div>

                {/* Right 7 Cols: Diagonal Slanted Dual Portraits + Overlapping Espresso Gold Plaques */}
                <div className="relative flex flex-col justify-end pt-4 md:col-span-7 md:pt-8">
                  {/* Angled Dual Portraits Grid */}
                  <div className="relative flex flex-col gap-4 px-5 md:h-[460px] md:flex-row md:gap-0 md:px-0 lg:h-[500px]">
                    {MANAGING_DIRECTORS.leaders.map((leader, idx) => {
                      const isFirst = idx === 0;
                      const isSelected = selectedLeaderIndex === idx;
                      return (
                        <button
                          key={leader.id}
                          type="button"
                          onClick={() => setSelectedLeaderIndex(idx)}
                          aria-pressed={isSelected}
                          className={`group relative overflow-hidden text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4E1AC] ${
                            isFirst
                              ? "h-80 rounded-2xl border border-[#DFC076]/55 md:z-10 md:h-full md:w-[56%] md:-mr-[9%] md:rounded-none md:border-none"
                              : "h-80 rounded-2xl border border-[#DFC076]/55 md:z-20 md:h-full md:w-[53%] md:rounded-none md:border-none"
                          }`}
                        >
                          {/* Brushed Gold Backing Edge Layer (Visible as Crisp Slanted Seam on Desktop) */}
                          <div
                            className={`h-full w-full bg-gradient-to-b from-[#F5E0A5] via-[#C89B42] to-[#74511D] md:p-[2px] ${
                              isFirst ? "visionaries-panel-left" : "visionaries-panel-right"
                            }`}
                          >
                            <div
                              className={`relative h-full w-full overflow-hidden bg-[#ECE2D0] ${
                                isFirst ? "visionaries-panel-left" : "visionaries-panel-right"
                              }`}
                            >
                              <img
                                src={leader.image}
                                alt={`${leader.name} — ${leader.role}`}
                                referrerPolicy="no-referrer"
                                loading="lazy"
                                className={`h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                                  isFirst ? "object-[50%_10%]" : "object-[46%_12%]"
                                }`}
                              />
                              {/* Bottom Scrim Blending Portraits Smoothly into Plaques */}
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1E1109]/85 via-[#1E1109]/30 to-transparent"
                              />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Overlapping Dual Espresso-Gold Nameplate Plaques */}
                  <div className="relative z-30 -mt-12 grid grid-cols-1 gap-3 px-4 pb-5 sm:grid-cols-2 sm:px-6 md:-mt-20 md:pl-2 md:pr-6">
                    {MANAGING_DIRECTORS.leaders.map((leader, idx) => {
                      const isSelected = selectedLeaderIndex === idx;
                      return (
                        <button
                          key={leader.id}
                          type="button"
                          onClick={() => setSelectedLeaderIndex(idx)}
                          className={`visionaries-plaque rounded-2xl border px-4 py-3.5 text-center transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? "border-[#F4E1AC] ring-1 ring-[#E9C97C]/60"
                              : "border-[#DFC076]/55 hover:border-[#F4E1AC]/90"
                          }`}
                        >
                          <p className="font-editorial text-xl font-bold leading-tight text-[#F0D38A] sm:text-[1.35rem]">
                            {leader.name}
                          </p>
                          <p className="mt-1 text-[10.5px] font-bold tracking-[0.14em] text-[#FCF9F2]/90 uppercase">
                            {leader.role}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Below-Stage Typographic Husband & Wife Joint Stewardship & Profile Ledger */}
          <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Joint Stewardship Narrative (Left 5 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#DFC076]/30 bg-[#1B0F08]/55 p-6 lg:col-span-5 lg:p-7">
              <div>
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#E8D29B] uppercase">
                  United Educational Stewardship
                </span>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#F4E1AC] sm:text-[1.75rem]">
                  {MANAGING_DIRECTORS.sharedHeading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EFE8D8]/88">
                  {MANAGING_DIRECTORS.sharedMessage}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E6C87E]/20 pt-4 text-xs text-[#E8D29B]/85">
                <span>SIMS Group of Institutions</span>
                <span aria-hidden="true">·</span>
                <span>Southern Institute of Medical Sciences</span>
                <span aria-hidden="true">·</span>
                <span>Guntur, AP</span>
              </div>
            </div>

            {/* Active Selected Director Educational Focus & Quote (Right 7 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#DFC076]/40 bg-[#FFFDF9] p-6 text-[#14251C] shadow-[0_18px_40px_rgba(12,6,2,0.3)] lg:col-span-7 lg:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5D6B6] pb-3.5">
                  <div>
                    <span className="text-[11px] font-bold tracking-[0.18em] text-[#8A5422] uppercase">
                      {activeLeader.role}
                    </span>
                    <h3 className="mt-0.5 font-editorial text-2xl font-bold text-[#0C351E]">
                      {activeLeader.name}
                    </h3>
                  </div>

                  {/* Clean Selector Switch Between Husband & Wife */}
                  <div className="flex items-center gap-1 rounded-full border border-[#DFC99B] bg-[#FAF4E5] p-1">
                    {MANAGING_DIRECTORS.leaders.map((leader, idx) => (
                      <button
                        key={leader.id}
                        type="button"
                        onClick={() => setSelectedLeaderIndex(idx)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                          selectedLeaderIndex === idx
                            ? "bg-[#0E3F24] text-[#FCF9F2] shadow-xs"
                            : "text-[#5B4837] hover:text-[#0C351E]"
                        }`}
                      >
                        {leader.knownAs}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#3E352B]">
                  {activeLeader.bio}
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-[#E5D6B6] bg-[#FAF4E5] px-4 py-3.5">
                <div className="flex items-start gap-2.5">
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6A2C]" />
                  <p className="font-editorial text-[16px] italic leading-snug text-[#18291E]">
                    {activeLeader.quote}”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: Dedicated Standalone Campus Life & Student Facilities Showcase (Sunlit Warm Ivory) */}
      <section
        id="campus-life"
        className="relative overflow-hidden bg-gradient-to-b from-[#FAF5EA] via-[#FBF7EE] to-[#F6EFE0] py-18 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left 5 cols: Editorial Campus Life Narrative & Amenities */}
            <Reveal direction="left" className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#B88B36]" />
                <span className="text-[11px] font-bold tracking-[0.22em] text-[#8A5422] uppercase">
                  Student Facilities
                </span>
              </div>

              <h2 className="mt-2.5 font-editorial text-4xl font-semibold leading-tight text-[#0C351E] sm:text-5xl">
                Campus <span className="italic text-[#8A5422]">Life</span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#463B30] sm:text-[15.5px]">
                Experience a disciplined, vibrant residential and academic campus designed
                around student well-being, collaborative study, and clinical growth across
                Guntur.
              </p>

              <ul className="mt-6 space-y-2.5 border-y border-[#E2D4B6] py-5">
                {CAMPUS_AMENITIES.map((amenity, idx) => (
                  <li
                    key={amenity}
                    className="flex items-baseline gap-3 text-sm font-medium text-[#18291E]"
                  >
                    <span className="font-editorial text-base font-bold tabular-nums text-[#9A6A2C]">
                      0{idx + 1}.
                    </span>
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal("gallery")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0E3F24] px-6 py-3 text-xs font-semibold text-[#FCF9F2] shadow-[0_10px_24px_rgba(12,48,28,0.18)] transition-all hover:-translate-y-0.5 hover:bg-[#165231] whitespace-nowrap cursor-pointer"
                >
                  <Images className="h-3.5 w-3.5 text-[#F4E1AC]" />
                  <span>Explore Campus Gallery</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenModal("tour")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#B88B36]/75 bg-[#FFFDF9] px-5.5 py-3 text-xs font-semibold text-[#45281A] transition-colors hover:border-[#0E3F24] hover:text-[#0E3F24] whitespace-nowrap cursor-pointer"
                >
                  <Compass className="h-3.5 w-3.5 text-[#8A5422]" />
                  <span>Virtual Campus Tour</span>
                </button>
              </div>
            </Reveal>

            {/* Right 7 cols: Asymmetric 4-Photo Editorial Campus Mosaic */}
            <Reveal direction="right" delay={0.08} className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                {/* Large Lead Campus Photograph */}
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => onOpenModal("gallery")}
                  className="group relative h-64 overflow-hidden rounded-3xl border border-[#DFC99B]/80 bg-[#ECE4D2] text-left shadow-[0_18px_40px_rgba(24,20,12,0.12)] cursor-pointer sm:col-span-12 sm:h-72"
                >
                  <img
                    src={CAMPUS_MOSAIC[0].src}
                    alt={CAMPUS_MOSAIC[0].caption}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082415]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
                    <span className="font-editorial text-xl font-semibold text-[#FCF9F2]">
                      {CAMPUS_MOSAIC[0].caption}
                    </span>
                    <span className="text-xs font-semibold text-[#F4E1AC]">
                      View Gallery →
                    </span>
                  </div>
                </motion.button>

                {/* 3 Secondary Framed Campus Photography Tiles */}
                {CAMPUS_MOSAIC.slice(1).map((photo, idx) => (
                  <motion.button
                    key={photo.caption}
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: (idx + 1) * 0.07 }}
                    onClick={() => onOpenModal("gallery")}
                    className="group relative h-44 overflow-hidden rounded-2xl border border-[#DFC99B]/75 bg-[#ECE4D2] text-left shadow-[0_12px_28px_rgba(24,20,12,0.1)] cursor-pointer sm:col-span-4"
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#24130B]/90 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3.5 right-3.5 text-xs font-semibold leading-snug text-[#FCF9F2]">
                      {photo.caption}
                    </span>
                  </motion.button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
