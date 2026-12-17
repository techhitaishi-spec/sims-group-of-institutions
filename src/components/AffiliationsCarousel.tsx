import React from "react";
import { motion } from "motion/react";
import { APPROVALS, SIMS_CONTACT } from "../data/simsData";
import { Reveal } from "./Reveal";

const AFFILIATION_SUBTITLES: Record<string, string> = {
  AICTE: "Statutory Technical Council",
  "Pharmacy Council of India (PCI)": "Pharmaceutical Education Approval",
  "Acharya Nagarjuna University (ANU)": "Affiliated State University",
  "Dr. NTR University of Health Sciences": "Affiliated Health Sciences University",
  "Indian Nursing Council (INC)": "National Nursing Recognition",
  APNMC: "Andhra Pradesh Nursing Council",
  "Indian Association of Physiotherapists": "Physiotherapy Recognition",
  "Government of Andhra Pradesh": "State Government Recognition",
};

export function AffiliationsCarousel() {
  return (
    <div id="approvals" className="mt-14 pt-2">
      <Reveal direction="up">
        <div className="relative overflow-hidden rounded-3xl border border-[#DFC076]/50 espresso-panel-mesh px-6 py-12 text-[#FCF9F2] shadow-[0_24px_60px_rgba(24,13,7,0.28)] sm:px-10 sm:py-16 lg:px-14 lg:py-18">
          {/* Ultra-subtle radial depth so the deep burnished espresso feels luminous */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_50%,rgba(22,82,49,0.28)_0%,transparent_55%),radial-gradient(circle_at_85%_20%,rgba(232,202,128,0.14)_0%,transparent_48%)]"
          />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* LEFT ZONE: Large Commanding SIMS Emblem & Institutional Wordmark (Matching Reference) */}
            <div className="flex flex-col items-center text-center lg:col-span-4 lg:pr-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Soft subtle gold halo behind the large SIMS seal */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-full bg-[#D2AC58]/14 blur-2xl"
                />
                <div className="relative flex h-60 w-48 items-center justify-center sm:h-68 sm:w-52">
                  <img
                    src={SIMS_CONTACT.emblem}
                    alt="SIMS Group of Institutions Official Emblem"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain drop-shadow-[0_18px_36px_rgba(4,12,8,0.65)]"
                  />
                </div>
              </motion.div>

              <h3 className="mt-7 font-editorial text-4xl font-bold tracking-tight text-[#FCF9F2] sm:text-5xl">
                SIMS
              </h3>
              <p className="mt-2 max-w-[260px] text-sm font-medium tracking-[0.06em] text-[#E8D29B] sm:text-[15px]">
                Group of Institutions
              </p>
              <div className="mt-4 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#D2AC58]/70 to-transparent" />
              <p className="mt-3 text-xs tracking-[0.14em] text-[#EFE8D8]/70 uppercase">
                Recognized &amp; Affiliated · Guntur
              </p>
            </div>

            {/* Subtle Vertical Gold Hairline Divider on Desktop */}
            <div className="hidden lg:col-span-1 lg:flex lg:justify-center">
              <div className="h-80 w-[1px] bg-gradient-to-b from-transparent via-[#D2AC58]/45 to-transparent" />
            </div>

            {/* RIGHT ZONE: Clean Spacious 8-Affiliation Logo Lockup Matrix */}
            <div className="lg:col-span-7">
              <div className="mb-8 text-center lg:text-left">
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#E8D29B] uppercase">
                  Statutory Approvals &amp; University Affiliations
                </span>
              </div>

              <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
                {APPROVALS.map((body, idx) => (
                  <motion.div
                    key={body.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.48,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex items-center gap-4 rounded-xl px-3 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FCF9F2]/[0.05]"
                  >
                    {/* Crisp Original Organization Seal */}
                    <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-xl border border-[#D2AC58]/50 bg-[#FCF9F2] p-2 shadow-[0_8px_20px_rgba(5,20,11,0.35)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#F0DC9E]">
                      <img
                        src={body.image}
                        alt={body.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    {/* Clean Typographic Lockup Beside Logo */}
                    <div className="min-w-0 flex-1 text-left">
                      <h4 className="font-editorial text-[16px] font-semibold leading-snug text-[#FCF9F2] transition-colors group-hover:text-[#F0DC9E]">
                        {body.name}
                      </h4>
                      <div className="mt-1.5 h-[1px] w-10 bg-[#D2AC58]/40 transition-all duration-300 group-hover:w-16 group-hover:bg-[#E8D29B]" />
                      <p className="mt-1.5 text-[11.5px] font-medium tracking-wide text-[#EFE8D8]/70">
                        {AFFILIATION_SUBTITLES[body.name] || "Official Recognition"}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
