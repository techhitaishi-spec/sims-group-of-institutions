import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  FAQS,
  NEWS_EVENTS,
  SIMS_CONTACT,
  TESTIMONIALS,
  type NewsItem,
} from "../data/simsData";
import { Reveal } from "./Reveal";
import type { ModalKind } from "./Navbar";

interface TestimonialsNewsFaqProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

export function TestimonialsNewsFaq({ onOpenModal }: TestimonialsNewsFaqProps) {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaqIds, setOpenFaqIds] = useState<number[]>([FAQS[0]?.id ?? 1]);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [showAllNews, setShowAllNews] = useState(false);

  // Subtle auto-rotation for alumni voices while allowing manual navigation
  useEffect(() => {
    const timer = window.setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentTestimonial = TESTIMONIALS[testimonialIdx];
  const leadNews = NEWS_EVENTS[0];
  const secondaryNews = showAllNews ? NEWS_EVENTS.slice(1) : NEWS_EVENTS.slice(1, 3);
  const allFaqsOpen = openFaqIds.length === FAQS.length;

  const toggleFaq = (id: number) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAllFaqs = () => {
    if (allFaqsOpen) {
      setOpenFaqIds([]);
    } else {
      setOpenFaqIds(FAQS.map((f) => f.id));
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF5EA] via-[#FBF7EE] to-[#F3EBD8] pt-18 pb-20 lg:pt-24 lg:pb-26">
      {/* Subtle Architectural Radial Warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-[#0F3D24]/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-24 h-96 w-96 rounded-full bg-[#C89B44]/[0.09] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Luxury Editorial Masthead */}
        <Reveal direction="up">
          <div className="flex flex-col justify-between gap-5 border-b border-[#D8C59B]/80 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#B88B36]" />
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#7D4E23]">
                  Campus Chronicles · Voices &amp; Guidance
                </span>
              </div>
              <h2 className="mt-2.5 font-editorial text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.35rem]">
                <span className="text-[#0B331E]">Student </span>
                <span className="italic text-[#875320]">Corner</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#46382B] lg:text-right">
              Reflections from SIMS graduates, verified campus dispatches, and concise
              admissions guidance for prospective students and families.
            </p>
          </div>
        </Reveal>

        {/* Row 1: Asymmetric Editorial Showcase — Engraved Emerald Alumni Salon (5 cols) + Porcelain Newsroom (7 cols) */}
        <div className="mt-10 grid items-stretch gap-7 lg:grid-cols-12">
          {/* Left 5 cols: Bespoke Botanical Emerald Alumni Salon */}
          <Reveal direction="left" className="flex lg:col-span-5">
            <div
              id="testimonials"
              className="relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-[#D8BA74]/55 bg-gradient-to-b from-[#0A2E1B] via-[#092717] to-[#061D11] p-7 text-[#FCF9F2] shadow-[0_24px_60px_rgba(7,26,15,0.28)] sm:p-9"
            >
              {/* Delicate Engraved Inner Hairline Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 rounded-[18px] border border-[#E6C87E]/18"
              />

              {/* Top Editorial Header + Minimalist Controls */}
              <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#E6C87E]/20 pb-5">
                <div>
                  <span className="text-[10.5px] font-semibold tracking-[0.22em] text-[#E6C87E]">
                    Alumni Voices
                  </span>
                  <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#FCF9F2]">
                    Student Testimonials
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className="mr-1 font-editorial text-sm font-semibold tabular-nums text-[#E6C87E]/90">
                    0{testimonialIdx + 1} / 0{TESTIMONIALS.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setTestimonialIdx(
                        (prev) =>
                          (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C87E]/40 bg-[#082214]/70 text-[#F4E1AC] transition-colors duration-200 hover:border-[#F4E1AC] hover:bg-[#E6C87E] hover:text-[#0B2A19] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() =>
                      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C87E]/40 bg-[#082214]/70 text-[#F4E1AC] transition-colors duration-200 hover:border-[#F4E1AC] hover:bg-[#E6C87E] hover:text-[#0B2A19] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Center Pull Quote Stage */}
              <div className="relative z-10 my-auto py-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonial.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span
                      aria-hidden="true"
                      className="block font-editorial text-6xl leading-[0.6] text-[#DFC076]/75"
                    >
                      “
                    </span>
                    <blockquote className="mt-4 font-editorial text-[1.42rem] italic leading-[1.45] text-[#FCF9F2] sm:text-[1.6rem]">
                      {currentTestimonial.quote}”
                    </blockquote>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Attribution Medallion + Hairline Progress Selector */}
              <div className="relative z-10 border-t border-[#E6C87E]/20 pt-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`author-${currentTestimonial.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#F0DC9E]/80 p-0.5 shadow-[0_8px_22px_rgba(0,0,0,0.35)]">
                        <img
                          src={currentTestimonial.image}
                          alt={currentTestimonial.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full rounded-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-editorial text-xl font-semibold text-[#FCF9F2]">
                          {currentTestimonial.name}
                        </h4>
                        <p className="mt-0.5 text-xs font-medium text-[#E6C87E]">
                          {currentTestimonial.credential}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {TESTIMONIALS.map((t, idx) => (
                        <button
                          key={t.id}
                          type="button"
                          aria-label={`View testimonial by ${t.name}`}
                          onClick={() => setTestimonialIdx(idx)}
                          className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === testimonialIdx
                              ? "w-7 bg-[#E6C87E]"
                              : "w-2 bg-[#FCF9F2]/30 hover:bg-[#E6C87E]/70"
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>

          {/* Right 7 cols: Museum-Grade Porcelain Campus Chronicle (Lead Story + Hairline Dispatches) */}
          <Reveal direction="right" delay={0.08} className="flex lg:col-span-7">
            <div
              id="news"
              className="flex w-full flex-col justify-between rounded-3xl border border-[#DFCFA9] bg-[#FFFDF9] p-7 shadow-[0_18px_48px_rgba(32,24,14,0.08)] sm:p-9"
            >
              <div>
                {/* Newsroom Header */}
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E7DAC0] pb-5">
                  <div>
                    <span className="text-[10.5px] font-semibold tracking-[0.22em] text-[#8A5422]">
                      Campus Chronicle
                    </span>
                    <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#0B331E] sm:text-[1.75rem]">
                      Latest News &amp; Events
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAllNews(!showAllNews)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E3F24] transition-colors hover:text-[#8A5422] whitespace-nowrap cursor-pointer"
                  >
                    <span>{showAllNews ? "Show Featured" : "View All Dispatches"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Tier 1: Lead Featured Story */}
                <article
                  onClick={() => setSelectedNews(leadNews)}
                  className="group mt-6 grid cursor-pointer gap-5 rounded-2xl border border-[#ECE0C6] bg-[#FAF5E9]/75 p-4 transition-colors duration-200 hover:border-[#CFA855] sm:grid-cols-12 sm:items-center sm:p-5"
                >
                  <div className="overflow-hidden rounded-xl bg-[#ECE4D2] sm:col-span-5">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={leadNews.image}
                        alt={leadNews.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-7">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#8A5422]">
                      <span>{leadNews.category}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={leadNews.date} className="tabular-nums">
                        {leadNews.displayDate}
                      </time>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-xl font-bold leading-snug text-[#0B331E] transition-colors group-hover:text-[#7E4A1E] sm:text-2xl">
                      {leadNews.title}
                    </h4>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#463B30] sm:text-[13px]">
                      {leadNews.excerpt}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E3F24] transition-colors group-hover:text-[#8A5422]">
                      <span>Read Full Story</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </article>

                {/* Tier 2: Hairline Secondary Dispatches */}
                <div className="mt-4 divide-y divide-[#E9DEC7]">
                  {secondaryNews.map((item) => (
                    <article
                      key={item.id}
                      onClick={() => setSelectedNews(item)}
                      className="group flex cursor-pointer items-center gap-4 py-4 last:pb-1"
                    >
                      <div className="h-18 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E5D7B8] bg-[#ECE4D2]">
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-[11.5px] font-medium text-[#8A5422]">
                          <span>{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={item.date} className="tabular-nums">
                            {item.displayDate}
                          </time>
                        </div>
                        <h4 className="mt-1 line-clamp-1 font-editorial text-lg font-bold text-[#0D3520] transition-colors group-hover:text-[#7E4A1E]">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 line-clamp-1 text-xs text-[#51463A]">
                          {item.excerpt}
                        </p>
                      </div>

                      <ArrowRight className="h-4 w-4 shrink-0 text-[#B49763] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#0E3F24]" />
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 2: Full-Width Bespoke Espresso & Porcelain Concierge FAQs Ledger */}
        <Reveal direction="up" delay={0.12} className="mt-8">
          <div
            id="faqs"
            className="grid overflow-hidden rounded-3xl border border-[#DFCFA9] bg-[#FFFDF9] shadow-[0_20px_50px_rgba(24,18,12,0.09)] lg:grid-cols-12"
          >
            {/* Left 4 cols: Richly Populated Deep Forest Emerald Admissions Concierge Desk */}
            <div className="relative flex flex-col justify-between overflow-hidden hero-forest-mesh p-7 text-[#FCF9F2] sm:p-9 lg:col-span-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 rounded-[18px] border border-[#E6C87E]/20"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10.5px] font-semibold tracking-[0.22em] text-[#E8D29B]">
                    Admissions Concierge
                  </span>
                  <img
                    src={SIMS_CONTACT.emblem}
                    alt="SIMS Crest"
                    className="h-10 w-auto shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(4,14,8,0.45)]"
                  />
                </div>

                <h3 className="mt-2 font-editorial text-3xl font-semibold leading-tight text-[#FCF9F2]">
                  Frequently Asked{" "}
                  <span className="italic text-[#F2DDA2]">Questions</span>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F2E9D8]/86">
                  Verified answers regarding admissions, statutory approvals, merit
                  scholarships, hostels, and clinical training across SIMS Group of
                  Institutions.
                </p>

                {/* Framed Real SIMS Entrance Card */}
                <div className="mt-5 overflow-hidden rounded-2xl border border-[#DFC076]/45 bg-[#072012]">
                  <div className="relative h-32 w-full overflow-hidden">
                    <img
                      src="/assets/aistudio/image_29bffac9.png"
                      alt="SIMS Group of Institutions Main Entrance, Guntur"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#072012]/90 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3.5 text-[11px] font-semibold text-[#F4E1AC]">
                      SIMS Admissions Desk · Guntur
                    </span>
                  </div>
                </div>

                {/* Direct Verified Admissions Contact Strip */}
                <div className="mt-5 space-y-2.5 border-y border-[#E6C87E]/22 py-4 text-xs text-[#EFE8D8]/92">
                  <a
                    href={`tel:${SIMS_CONTACT.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-[#F4E1AC]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#E6C87E]" />
                    <span className="font-semibold tabular-nums">
                      {SIMS_CONTACT.phone}
                    </span>
                  </a>
                  <a
                    href={`mailto:${SIMS_CONTACT.email}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-[#F4E1AC]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#E6C87E]" />
                    <span>{SIMS_CONTACT.email}</span>
                  </a>
                  <div className="flex items-start gap-2.5 text-[#EFE8D8]/80">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E6C87E]" />
                    <span>{SIMS_CONTACT.address}</span>
                  </div>
                </div>

                {/* Verified Quick-Facts Ledger */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-[#E6C87E]/25 bg-[#072214]/65 px-3 py-2.5">
                    <span className="block font-editorial text-xl font-bold tabular-nums text-[#F4E1AC]">
                      25+ Yrs
                    </span>
                    <span className="text-[10.5px] text-[#EFE8D8]/80">
                      Academic Legacy
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#E6C87E]/25 bg-[#072214]/65 px-3 py-2.5">
                    <span className="block font-editorial text-xl font-bold tabular-nums text-[#F4E1AC]">
                      95%
                    </span>
                    <span className="text-[10.5px] text-[#EFE8D8]/80">
                      Placement Support
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E6C87E]/22 pt-5">
                <button
                  type="button"
                  onClick={() => onOpenModal("admissions")}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F4E1AC] via-[#DFB963] to-[#C2953B] px-5 py-2.5 text-xs font-bold text-[#14251C] shadow-md transition-all hover:-translate-y-0.5 hover:brightness-105 whitespace-nowrap cursor-pointer"
                >
                  <span>Speak with Admissions</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={handleToggleAllFaqs}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C87E]/60 bg-[#072214]/60 px-4 py-2.5 text-xs font-semibold text-[#F4E1AC] transition-colors duration-200 hover:bg-[#E6C87E] hover:text-[#14251C] whitespace-nowrap cursor-pointer"
                >
                  <span>{allFaqsOpen ? "Collapse All" : "Expand All"}</span>
                </button>
              </div>
            </div>

            {/* Right 8 cols: Numbered Hairline Editorial Accordion Rows */}
            <div className="divide-y divide-[#E9DEC7] px-6 py-3 sm:px-9 sm:py-4 lg:col-span-8">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIds.includes(faq.id);
                return (
                  <div key={faq.id} className="py-1">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(faq.id)}
                      className="group flex w-full items-center justify-between gap-5 py-4 text-left cursor-pointer focus-visible:outline-none"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-editorial text-lg font-semibold tabular-nums text-[#9B6B2E]">
                          0{idx + 1}
                        </span>
                        <span className="font-editorial text-lg font-bold leading-snug text-[#0D3520] transition-colors group-hover:text-[#7E4A1E] sm:text-[1.2rem]">
                          {faq.question}
                        </span>
                      </div>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                          isOpen
                            ? "border-[#0E3F24] bg-[#0E3F24] text-[#F4E1AC]"
                            : "border-[#D8C59B] bg-[#FAF5E9] text-[#0E3F24] group-hover:border-[#0E3F24]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-5 pl-9 text-sm leading-relaxed text-[#463B30]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Verified News Article Reader Modal */}
      <AnimatePresence>
        {selectedNews && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNews(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#082415]/78 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#DFC076]/55 bg-[#FFFDF9] shadow-2xl"
            >
              <div className="relative h-60 w-full bg-[#ECE4D2]">
                <img
                  src={selectedNews.image}
                  alt={selectedNews.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  aria-label="Close news article"
                  onClick={() => setSelectedNews(null)}
                  className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#082415]/85 text-[#FCF9F2] transition-colors hover:bg-[#082415] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#8A5422]">
                  <span>{selectedNews.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={selectedNews.date} className="tabular-nums">
                    {selectedNews.displayDate}
                  </time>
                </div>
                <h3 className="mt-2 font-editorial text-2xl font-bold leading-snug text-[#0B331E]">
                  {selectedNews.title}
                </h3>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#38322B]">
                  {selectedNews.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div className="mt-6 flex justify-end border-t border-[#E9DEC7] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedNews(null)}
                    className="rounded-full bg-[#0B331E] px-5.5 py-2 text-xs font-semibold text-[#FCF9F2] transition-colors hover:bg-[#134D2E] cursor-pointer"
                  >
                    Close Dispatch
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
