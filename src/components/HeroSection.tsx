import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Compass,
  GraduationCap,
  HeartHandshake,
  PlusCircle,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { HERO_SLIDES } from "../data/simsData";
import type { ModalKind } from "./Navbar";

interface HeroSectionProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

const SLIDE_INTERVAL_MS = 4000;

const HERO_PILLARS = [
  { label: "Academic Programs", href: "#programs", icon: GraduationCap },
  { label: "Expert Faculty", href: "#advantage", icon: Users },
  { label: "Clinical Learning", href: "#facilities", icon: PlusCircle },
  { label: "Student Support", href: "#admissions", icon: HeartHandshake },
] as const;

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section id="top" className="relative overflow-hidden bg-[#0A2617]">
      {/* Full-Bleed Sunlit SIMS Main Entrance Stage with Translucent Feathered Emerald Curve */}
      <div className="relative flex min-h-[580px] w-full flex-col justify-between overflow-hidden sm:min-h-[630px] lg:min-h-[680px]">
        {/* Full-Width Auto-Rotating 4-Second Campus Photography */}
        <AnimatePresence initial={false} mode="sync">
          <motion.img
            key={current.image}
            src={current.image}
            alt={current.caption}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute inset-0 h-full w-full object-cover ${
              activeSlide === 0 ? "object-[66%_42%]" : "object-center"
            }`}
          />
        </AnimatePresence>

        {/* Soft Translucent Left Feathered Emerald Mist (Campus Photo Remains Visible Behind) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#072113]/88 via-[#0B301C]/62 via-42% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#082415]/85 via-transparent to-[#082415]/15"
        />

        {/* Delicate Translucent Champagne-Gold Sweeping Ribbon Veil (Matching Reference Arc) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 680"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        >
          <defs>
            <linearGradient id="heroRibbonSheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1B5A36" stopOpacity="0.18" />
              <stop offset="52%" stopColor="#C8A24A" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#F0DC9E" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="heroRibbonEdge" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E8D29B" stopOpacity="0.1" />
              <stop offset="55%" stopColor="#F0DC9E" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#FFF0BD" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Soft translucent curved gold-emerald sweep from upper mid-left down toward bottom center */}
          <path
            d="M460,0 C445,250 560,465 790,615 L725,615 C515,470 400,255 415,0 Z"
            fill="url(#heroRibbonSheen)"
          />
          <path
            d="M460,0 C445,250 560,465 790,615"
            fill="none"
            stroke="url(#heroRibbonEdge)"
            strokeWidth="2"
          />
        </svg>

        {/* Main Left Editorial Copy & CTAs */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-18">
          <div className="max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-copy-${current.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-3.5 text-[11.5px] font-bold tracking-[0.22em] text-[#EBD497] uppercase">
                  <span>{current.kicker}</span>
                  <span className="h-[1px] w-24 bg-gradient-to-r from-[#E6C87E] to-transparent" />
                </div>

                <h1 className="mt-4 font-editorial text-5xl font-semibold leading-[1.04] tracking-tight text-[#F6E6B8] drop-shadow-[0_4px_22px_rgba(4,16,9,0.5)] sm:text-6xl lg:text-[4.25rem]">
                  {current.headlineLead}{" "}
                  <span className="italic font-medium text-[#EDD288]">
                    {current.headlineAccent}
                  </span>
                </h1>

                <p className="mt-5 max-w-md text-base leading-relaxed text-[#FAF6EC]/95 drop-shadow-[0_2px_10px_rgba(4,16,9,0.45)] sm:text-[1.08rem]">
                  {current.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary Apply CTA + Explore Programs Button */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenModal("admissions")}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F6E4B0] via-[#DDB75E] to-[#C2953B] px-7 py-3.5 text-sm font-bold text-[#14251C] shadow-[0_12px_30px_rgba(5,18,11,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 whitespace-nowrap cursor-pointer"
              >
                <span>Apply for Admissions</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenModal("programs", "All")}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#E6C87E]/80 bg-[#082415]/55 px-6 py-3.5 text-sm font-semibold text-[#FCF9F2] backdrop-blur-md transition-all duration-200 hover:border-[#F6E4B0] hover:bg-[#0F3D24]/85 whitespace-nowrap cursor-pointer"
              >
                <span>Explore Programs</span>
                <Compass className="h-4 w-4 text-[#F0DC9E]" />
              </button>
            </div>

            {/* Editorial Numbered Slide Switcher (01 — 02 — 03) */}
            <div className="mt-8 flex items-center gap-3 text-xs font-semibold tracking-widest tabular-nums">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <React.Fragment key={slide.id}>
                    <button
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View slide 0${idx + 1}: ${slide.tag}`}
                      className={`transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#F4E1AC] font-bold"
                          : "text-[#FAF6EC]/55 hover:text-[#F4E1AC]"
                      }`}
                    >
                      0{idx + 1}
                    </button>
                    {idx < HERO_SLIDES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={`h-[1px] w-4 transition-colors ${
                          isActive ? "bg-[#F4E1AC]" : "bg-[#FAF6EC]/30"
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
              <span
                aria-hidden="true"
                className="ml-1 hidden h-[1px] w-16 bg-gradient-to-r from-[#E6C87E]/65 to-transparent sm:inline-block"
              />
            </div>
          </div>
        </div>

        {/* Integrated Lower Deep Forest Green 4-Pillar Institutional Strip */}
        <div className="relative z-10 w-full border-t border-[#E6C87E]/45 bg-[#092717]/92 backdrop-blur-md">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 divide-y divide-[#E6C87E]/20 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {HERO_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <a
                    key={pillar.label}
                    href={pillar.href}
                    className="group flex items-center justify-center gap-3 px-4 py-4.5 text-[#FCF9F2] transition-colors hover:bg-[#113D25]/70"
                  >
                    <Icon className="h-5.5 w-5.5 shrink-0 text-[#E8CA80] stroke-[1.7] transition-transform duration-200 group-hover:scale-110" />
                    <span className="text-xs font-semibold tracking-wide text-[#FAF5E9] group-hover:text-[#F5E0A3] sm:text-sm whitespace-nowrap">
                      {pillar.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
