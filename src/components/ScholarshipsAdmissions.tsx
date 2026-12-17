import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Check,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  MessageSquareText,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ADMISSIONS_STEPS } from "../data/simsData";
import { Reveal } from "./Reveal";
import type { ModalKind } from "./Navbar";

interface ScholarshipsAdmissionsProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

const STEP_DURATION_MS = 4000;

interface StepMeta {
  icon: typeof MessageSquareText;
  shortTag: string;
  ctaLabel: string;
  modalKind: ModalKind;
}

const STEP_META: readonly StepMeta[] = [
  {
    icon: MessageSquareText,
    shortTag: "Online or Guntur Campus",
    ctaLabel: "Submit Admission Enquiry",
    modalKind: "admissions",
  },
  {
    icon: BookOpenCheck,
    shortTag: "5 Institutions · 10+ Degrees",
    ctaLabel: "Browse Academic Programs",
    modalKind: "programs",
  },
  {
    icon: GraduationCap,
    shortTag: "Ranks & Eligibility Review",
    ctaLabel: "Speak with a Counselor",
    modalKind: "admissions",
  },
  {
    icon: ClipboardCheck,
    shortTag: "Documents & Scholarships",
    ctaLabel: "Start Your Application",
    modalKind: "admissions",
  },
  {
    icon: FileCheck2,
    shortTag: "Seat & Campus Induction",
    ctaLabel: "Explore Campus & Hostels",
    modalKind: "tour",
  },
];

export function ScholarshipsAdmissions({
  onOpenModal,
}: ScholarshipsAdmissionsProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);

  const current = ADMISSIONS_STEPS[activeStep];
  const currentMeta = STEP_META[activeStep];
  const CurrentIcon = currentMeta.icon;

  useEffect(() => {
    if (hoverPaused) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % ADMISSIONS_STEPS.length);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [hoverPaused, activeStep]);

  return (
    <section
      id="admissions"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      className="relative overflow-hidden bg-[#FCF9F2]"
    >
      {/* Organic curved entry transition matching warm espresso-mahogany backdrop */}
      <div className="relative h-7 w-full bg-[#F6EFE0]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-full w-full"
        >
          <defs>
            <linearGradient id="admTopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2B180F" />
              <stop offset="50%" stopColor="#3E2316" />
              <stop offset="100%" stopColor="#4A2C1D" />
            </linearGradient>
          </defs>
          <path d="M0,42 L0,18 Q720,-8 1440,18 L1440,42 Z" fill="url(#admTopGrad)" />
        </svg>
      </div>

      <div className="relative espresso-panel-mesh py-16 text-[#FCF9F2] lg:py-20">
        {/* Subtle vertical architectural gold sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-vertical-sheen opacity-60"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          {/* Balanced Editorial Header Row */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal direction="left" className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#E8D29B]">
                  2026–27 Academic Intake
                </span>
                <span className="h-[1px] w-12 bg-gradient-to-r from-[#D2AC58] to-transparent" />
              </div>
              <h2 className="mt-2 font-editorial text-4xl font-semibold leading-tight text-[#FCF9F2] sm:text-5xl">
                Scholarships &amp;{" "}
                <span className="italic text-[#F1DBA0]">Admissions</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#EFE8D8]/85 sm:text-[15px]">
                Follow the guided 5-step pathway from initial enquiry to seat confirmation at SIMS Group of Institutions.
              </p>
            </Reveal>

            <Reveal direction="right" className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onOpenModal("admissions")}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F4E1AC] via-[#DFB963] to-[#C2953B] px-6 py-3 text-sm font-bold text-[#14251C] shadow-[0_12px_28px_rgba(14,8,3,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </Reveal>
          </div>

          {/* Interactive 5-Step Connected Pathway Cards: Enquiry -> Program Selection -> Counselling -> Application -> Confirmation */}
          <div className="relative mt-10">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              {ADMISSIONS_STEPS.map((item, idx) => {
                const Icon = STEP_META[idx].icon;
                const isActive = idx === activeStep;
                const isCompleted = idx < activeStep;
                const hasNext = idx < ADMISSIONS_STEPS.length - 1;

                return (
                  <div key={item.step} className="relative flex items-stretch">
                    <motion.button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      onMouseEnter={() => setActiveStep(idx)}
                      animate={{ y: isActive ? -6 : 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 26 }}
                      className={`group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0DC9E] ${
                        isActive
                          ? "border-[#F4E1AC] bg-[#FCF9F2] text-[#14251C] shadow-[0_22px_46px_rgba(8,18,12,0.45)]"
                          : isCompleted
                            ? "border-[#D2AC58]/55 bg-[#124227]/85 text-[#FCF9F2] hover:border-[#F0DC9E]/80"
                            : "border-[#DFC076]/25 bg-[#1E140D]/65 text-[#EFE8D8]/85 hover:border-[#DFC076]/60 hover:bg-[#2C1B10]/80"
                      }`}
                    >
                      {/* Shared-layout Luminous Golden Framing Ring on Active Step */}
                      {isActive && (
                        <motion.span
                          layoutId="activeAdmissionHighlight"
                          transition={{ type: "spring", stiffness: 280, damping: 28 }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-[#E6C87E]/80"
                        />
                      )}

                      <div>
                        {/* Top Row: Step Number + Icon Medallion */}
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                              isActive
                                ? "bg-gradient-to-br from-[#0E3F24] to-[#165935] text-[#F4E1AC] shadow-md"
                                : isCompleted
                                  ? "border border-[#E6C87E]/65 bg-[#53301B] text-[#F4E1AC]"
                                  : "border border-[#DFC076]/30 bg-[#0B2C1A]/80 text-[#E8D29B]/85"
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="h-4.5 w-4.5 stroke-[2.5]" />
                            ) : (
                              <Icon className="h-4.5 w-4.5" />
                            )}
                          </span>

                          <span
                            className={`font-editorial text-2xl font-bold tabular-nums leading-none ${
                              isActive
                                ? "text-[#9A6A2C]"
                                : isCompleted
                                  ? "text-[#E6C87E]/80"
                                  : "text-[#E8D29B]/35"
                            }`}
                          >
                            0{item.step}
                          </span>
                        </div>

                        {/* Title & Short Cue */}
                        <h3
                          className={`mt-4 font-editorial text-xl font-bold leading-snug ${
                            isActive ? "text-[#0D3821]" : "text-[#FCF9F2]"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`mt-1 text-xs font-medium ${
                            isActive
                              ? "text-[#7A4B23]"
                              : isCompleted
                                ? "text-[#EED79B]/85"
                                : "text-[#EFE8D8]/65"
                          }`}
                        >
                          {STEP_META[idx].shortTag}
                        </p>
                      </div>

                      {/* Bottom Razor-Thin Live Progress Sweep on Active Card */}
                      <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-current/12">
                        {isCompleted && (
                          <span className="block h-full w-full rounded-full bg-[#D2AC58]" />
                        )}
                        {isActive && (
                          <motion.span
                            key={`sweep-${activeStep}-${hoverPaused ? "paused" : "run"}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: hoverPaused ? 0.45 : 1 }}
                            transition={{
                              duration: hoverPaused ? 0.25 : STEP_DURATION_MS / 1000,
                              ease: "linear",
                            }}
                            style={{ transformOrigin: "left center" }}
                            className="block h-full w-full rounded-full bg-gradient-to-r from-[#0F4527] via-[#B88630] to-[#E6C87E]"
                          />
                        )}
                      </div>
                    </motion.button>

                    {/* Animated Directional Flow Chevron Between Steps on Desktop */}
                    {hasNext && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-3.5 top-1/2 z-20 hidden -translate-y-1/2 lg:flex items-center justify-center"
                      >
                        <motion.span
                          animate={{
                            scale: isActive || isCompleted ? [1, 1.18, 1] : 1,
                            opacity: isActive || isCompleted ? 1 : 0.45,
                          }}
                          transition={{
                            duration: 1.4,
                            repeat: isActive ? Infinity : 0,
                            ease: "easeInOut",
                          }}
                          className={`flex h-6 w-6 items-center justify-center rounded-full border shadow-sm ${
                            isActive
                              ? "border-[#F4E1AC] bg-[#D2AC58] text-[#14251C]"
                              : isCompleted
                                ? "border-[#D2AC58] bg-[#3E2414] text-[#F4E1AC]"
                                : "border-[#DFC076]/30 bg-[#18291E] text-[#E8D29B]/60"
                          }`}
                        >
                          <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
                        </motion.span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Synchronized Active Step Spotlight & Merit Scholarships Plaque */}
          <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-12">
            {/* Left 7 cols: Luminous Warm-Ivory Active Step Guidance Panel */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DFC076]/60 bg-[#FCF9F2] p-6 text-[#14251C] shadow-[0_18px_42px_rgba(10,18,12,0.34)] sm:p-7 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0C3820] to-[#175534] text-[#F4E1AC] shadow-md">
                      <CurrentIcon className="h-6 w-6" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8A5422]">
                        <span className="tabular-nums">
                          Step 0{current.step} of 0{ADMISSIONS_STEPS.length}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{currentMeta.shortTag}</span>
                      </div>
                      <h3 className="mt-1 font-editorial text-2xl font-bold text-[#0C351E] sm:text-[26px]">
                        {current.title}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#3F372E]">
                        {current.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4D7BB] pt-4">
                <button
                  type="button"
                  onClick={() => onOpenModal(currentMeta.modalKind)}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#0E3F24] transition-colors hover:text-[#8A5422] whitespace-nowrap cursor-pointer"
                >
                  <span>{currentMeta.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                {/* Subtle Inline Journey Map */}
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#7A5934]">
                  {ADMISSIONS_STEPS.map((s, idx) => (
                    <React.Fragment key={s.step}>
                      <button
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        className={`transition-colors cursor-pointer ${
                          idx === activeStep
                            ? "font-bold text-[#0C351E] underline decoration-[#C89B48] underline-offset-4"
                            : "hover:text-[#0C351E]"
                        }`}
                      >
                        0{s.step}
                      </button>
                      {idx < ADMISSIONS_STEPS.length - 1 && (
                        <span aria-hidden="true" className="text-[#C7B084]">
                          /
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 cols: Deep Forest Emerald Merit Scholarships Plaque */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#DFC076]/60 hero-forest-mesh p-6 shadow-[0_18px_42px_rgba(14,7,3,0.42)] sm:p-7 lg:col-span-5">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F0DC9E]/65 bg-[#082415]/80 text-[#F4E1AC] shadow-md">
                  <Award className="h-5.5 w-5.5" />
                </span>
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#E8D29B]">
                    Merit Scholarships
                  </span>
                  <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#FCF9F2]">
                    Rewarding Academic Merit
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#FCF9F2]/90">
                    Merit Scholarships are available for top rankers in{" "}
                    <strong className="text-[#F4E1AC]">
                      AP EAPCET, ECET &amp; PGECET
                    </strong>
                    , verified during admissions counselling.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D2AC58]/25 pt-4">
                <span className="text-xs text-[#E8D29B]/85">
                  All 5 Institutions Eligible · 2026–27
                </span>
                <button
                  type="button"
                  onClick={() => onOpenModal("admissions")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F4E1AC] transition-colors hover:text-[#FCF9F2] whitespace-nowrap cursor-pointer"
                >
                  <span>Check Eligibility</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organic curved exit transition matching warm espresso-mahogany into alabaster Student Corner */}
      <div className="relative h-7 w-full bg-[#FAF5EA]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          className="absolute top-0 left-0 h-full w-full"
        >
          <defs>
            <linearGradient id="admBotGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2B180F" />
              <stop offset="50%" stopColor="#3E2316" />
              <stop offset="100%" stopColor="#4A2C1D" />
            </linearGradient>
          </defs>
          <path d="M0,0 L1440,0 L1440,20 Q720,44 0,20 Z" fill="url(#admBotGrad)" />
        </svg>
      </div>
    </section>
  );
}
