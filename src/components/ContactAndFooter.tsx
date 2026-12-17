import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { PROGRAMS, SIMS_CONTACT } from "../data/simsData";
import { Reveal } from "./Reveal";
import type { ModalKind } from "./Navbar";

interface ContactAndFooterProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

export function ContactAndFooter({ onOpenModal }: ContactAndFooterProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    program: PROGRAMS[0].name,
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit your enquiry right now.");
      }
      setSubmittedRef(data.referenceId || "SIMS-ENQ");
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not send enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative overflow-hidden">
      {/* Clean Gold-Rimmed Curved Transition Separating Alabaster Student Corner from Warm Espresso Contact Us */}
      <div className="relative h-8 w-full bg-[#F3EBD8]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-full w-full"
        >
          <defs>
            <linearGradient id="contactTopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#27140B" />
              <stop offset="40%" stopColor="#3C2113" />
              <stop offset="75%" stopColor="#4F2C18" />
              <stop offset="100%" stopColor="#331B0E" />
            </linearGradient>
          </defs>
          <path d="M0,48 L0,22 Q480,-4 960,24 T1440,14 L1440,48 Z" fill="url(#contactTopGrad)" />
          <path
            d="M0,22 Q480,-4 960,24 T1440,14"
            fill="none"
            stroke="#E6C87E"
            strokeWidth="2.2"
          />
        </svg>
      </div>

      {/* Contact Us Section — Warm Burnished Espresso & Amber-Gold with Deep Forest Green Cards */}
      <section
        id="contact"
        className="relative overflow-hidden contact-emerald-espresso py-16 text-[#FCF9F2] lg:py-22"
      >
        {/* Soft Sunlit Campus Architectural Backdrop Blending Behind Center-Right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-3/5 opacity-22 lg:block"
        >
          <img
            src="/src/assets/images/hero_sims_campus_aerial_1797070182033.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2B160C] via-[#412414]/70 to-[#331B0E]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#27140B]/85 via-transparent to-[#27140B]/55" />
        </div>

        {/* Subtle Luminous Emerald & Champagne Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#1C6A3E]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6C87E]/12 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Left Column: Admissions Office & Sculpted Info Cards */}
            <Reveal direction="left" className="flex flex-col justify-between lg:col-span-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-bold tracking-[0.22em] text-[#EDD699] uppercase">
                    Admissions Office
                  </span>
                  <span className="h-[1px] w-14 bg-gradient-to-r from-[#E6C87E] to-transparent" />
                </div>

                <h2 className="mt-2.5 font-editorial text-4xl font-semibold tracking-tight text-[#F7ECC8] sm:text-[3.1rem]">
                  Contact Us
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#F2E9D6]/90">
                  We&apos;re here to guide prospective students and parents with admissions,
                  eligibility, scholarships, and campus visits.
                </p>

                {/* 3 Sculpted Emerald-Espresso Contact Info Cards */}
                <div className="mt-6 space-y-3">
                  <div className="contact-info-card flex items-center gap-4 rounded-2xl border border-[#DFC076]/35 px-4 py-3.5 backdrop-blur-md transition-colors hover:border-[#EDD699]/70">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#E6C87E]/80 bg-gradient-to-br from-[#164A2D] to-[#2B190F] text-[#F2DC9F] shadow-[0_0_16px_rgba(230,200,126,0.22)]">
                      <MapPin className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#EDD699] uppercase">
                        Campus Address
                      </p>
                      <p className="mt-0.5 text-[13.5px] leading-snug text-[#FCF9F2]">
                        {SIMS_CONTACT.address}
                      </p>
                    </div>
                  </div>

                  <a
                    href={`tel:${SIMS_CONTACT.phone}`}
                    className="contact-info-card group flex items-center gap-4 rounded-2xl border border-[#DFC076]/35 px-4 py-3.5 backdrop-blur-md transition-all hover:border-[#EDD699]/80"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#E6C87E]/80 bg-gradient-to-br from-[#164A2D] to-[#2B190F] text-[#F2DC9F] shadow-[0_0_16px_rgba(230,200,126,0.22)] transition-transform group-hover:scale-105">
                      <Phone className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#EDD699] uppercase">
                        Admissions Helpline
                      </p>
                      <p className="mt-0.5 text-[14px] font-medium tabular-nums text-[#FCF9F2] group-hover:text-[#F2DC9F]">
                        {SIMS_CONTACT.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${SIMS_CONTACT.email}`}
                    className="contact-info-card group flex items-center gap-4 rounded-2xl border border-[#DFC076]/35 px-4 py-3.5 backdrop-blur-md transition-all hover:border-[#EDD699]/80"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#E6C87E]/80 bg-gradient-to-br from-[#164A2D] to-[#2B190F] text-[#F2DC9F] shadow-[0_0_16px_rgba(230,200,126,0.22)] transition-transform group-hover:scale-105">
                      <Mail className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#EDD699] uppercase">
                        Official Email
                      </p>
                      <p className="mt-0.5 truncate text-[13.5px] text-[#FCF9F2] group-hover:text-[#F2DC9F]">
                        {SIMS_CONTACT.email}
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=SIMS+College+Mangaldas+Nagar+Guntur+Andhra+Pradesh"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E6C87E]/60 bg-[#0D321E]/70 px-5 py-3 text-xs font-semibold text-[#F4E1AC] backdrop-blur-md transition-all hover:border-[#F4E1AC] hover:bg-[#E6C87E] hover:text-[#14251C]"
                >
                  <span>Open SIMS Campus Directions in Maps</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>

            {/* Center Column: Luminous Double-Beveled Champagne Gold Map Frame */}
            <Reveal direction="up" delay={0.08} className="flex lg:col-span-4">
              <div className="contact-map-gold-frame relative flex w-full flex-col rounded-[26px] border-2 border-[#E8CA80] bg-gradient-to-b from-[#F4DF9E]/25 via-[#103822]/40 to-[#3A2315]/45 p-2">
                {/* Subtle Luminous Gold Edge Highlight Top & Bottom */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 -top-[2px] h-[2px] bg-gradient-to-r from-transparent via-[#FFF4D1] to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-12 -bottom-[2px] h-[2px] bg-gradient-to-r from-transparent via-[#FFF4D1] to-transparent"
                />

                <div className="relative flex flex-1 flex-col overflow-hidden rounded-[20px] bg-[#FCF9F2]">
                  {/* Floating "Open in Maps" Pill Button Top-Right (Clear of Built-In Map Controls) */}
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=SIMS+College+Mangaldas+Nagar+Guntur+Andhra+Pradesh"
                    target="_blank"
                    rel="noreferrer"
                    className="absolute right-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-xl bg-[#0F3D24] px-3.5 py-2 text-xs font-bold text-[#F6E4B0] shadow-[0_6px_18px_rgba(8,36,21,0.3)] ring-1 ring-[#E6C87E]/65 transition-all hover:bg-[#165231]"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <iframe
                    title="SIMS Group of Institutions, Mangaldas Nagar, Guntur Map"
                    src={SIMS_CONTACT.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="min-h-[340px] w-full flex-1 border-0"
                  />

                  <div className="flex items-center justify-between border-t border-[#D8C7A0]/60 bg-[#FAF6EC] px-4 py-3 text-xs text-[#0F3524]">
                    <span className="font-semibold">SIMS Campus · Mangaldas Nagar, Guntur</span>
                    <span className="font-bold tabular-nums text-[#967227]">522001</span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Frosted Emerald & Espresso Luxury Send Enquiry Glass Panel */}
            <Reveal direction="right" delay={0.14} className="flex lg:col-span-4">
              <div className="contact-enquiry-glass relative flex w-full flex-col justify-between rounded-[26px] border border-[#E6C87E]/65 p-6 text-[#FCF9F2] backdrop-blur-xl sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-12 -top-[1px] h-[1.5px] bg-gradient-to-r from-transparent via-[#F6E4B0] to-transparent"
                />

                <div>
                  <h3 className="font-editorial text-3xl font-semibold text-[#F7ECC8]">
                    Send Enquiry
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#EFE6D2]/85">
                    Our admissions counselors respond promptly to all queries.
                  </p>
                </div>

                {submittedRef ? (
                  <div className="my-auto rounded-2xl border border-[#E6C87E]/50 bg-[#0D321E]/75 p-6 text-center backdrop-blur-md">
                    <CheckCircle2 className="mx-auto h-11 w-11 text-[#EDD699]" />
                    <h4 className="mt-3 font-editorial text-2xl font-semibold text-[#FCF9F2]">
                      Enquiry Received
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#EFE8D8]/90">
                      Thank you, <strong className="text-[#F4E1AC]">{formState.name}</strong>. Your
                      reference ID is{" "}
                      <span className="font-bold tabular-nums text-[#F4E1AC]">
                        {submittedRef}
                      </span>
                      . Our Guntur admissions team will reach out regarding{" "}
                      <strong className="text-[#FCF9F2]">{formState.program}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setFormState({
                          name: "",
                          email: "",
                          phone: "",
                          program: PROGRAMS[0].name,
                          message: "",
                        });
                      }}
                      className="mt-5 rounded-full bg-gradient-to-r from-[#F0DC9E] via-[#D6B15C] to-[#C29940] px-5 py-2.5 text-xs font-bold text-[#14251C] hover:brightness-105 cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                    <div>
                      <label htmlFor="contact-name" className="sr-only">
                        Your Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Your Full Name *"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#DFC076]/40 bg-[#0C2618]/65 px-4 py-3 text-sm text-[#FCF9F2] placeholder:text-[#EFE6D2]/60 transition-colors focus:border-[#F0DC9E] focus:bg-[#0D2E1C]/85 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="sr-only">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="Your Email *"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#DFC076]/40 bg-[#0C2618]/65 px-4 py-3 text-sm text-[#FCF9F2] placeholder:text-[#EFE6D2]/60 transition-colors focus:border-[#F0DC9E] focus:bg-[#0D2E1C]/85 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="sr-only">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="Phone Number *"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, phone: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#DFC076]/40 bg-[#0C2618]/65 px-4 py-3 text-sm text-[#FCF9F2] placeholder:text-[#EFE6D2]/60 transition-colors focus:border-[#F0DC9E] focus:bg-[#0D2E1C]/85 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-program" className="sr-only">
                        Program Interested In
                      </label>
                      <select
                        id="contact-program"
                        value={formState.program}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, program: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#DFC076]/40 bg-[#15281C] px-4 py-3 text-sm text-[#FCF9F2] transition-colors focus:border-[#F0DC9E] focus:bg-[#10301E] focus:outline-none"
                      >
                        {PROGRAMS.map((p) => (
                          <option key={p.id} value={p.name} className="bg-[#12291C] text-[#FCF9F2]">
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="sr-only">
                        Your Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        placeholder="Your Message (eligibility, hostel, scholarships...)"
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, message: e.target.value }))
                        }
                        className="w-full resize-none rounded-xl border border-[#DFC076]/40 bg-[#0C2618]/65 px-4 py-3 text-sm text-[#FCF9F2] placeholder:text-[#EFE6D2]/60 transition-colors focus:border-[#F0DC9E] focus:bg-[#0D2E1C]/85 focus:outline-none"
                      />
                    </div>

                    {errorMsg && (
                      <p className="text-xs font-medium text-[#F5C1A8]">{errorMsg}</p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F4E1AC] via-[#DFB963] to-[#C2953B] px-6 py-3.5 text-sm font-bold text-[#14251C] shadow-[0_10px_28px_rgba(223,185,99,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 disabled:opacity-60 cursor-pointer"
                    >
                      <span>{submitting ? "Sending..." : "Send Message"}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Complete University Footer with Architectural Vertical Shades of Green to Gold */}
      <footer className="relative overflow-hidden border-t-2 border-[#DEC078]/70 footer-vertical-green-gold text-[#FCF9F2]">
        {/* Crisp vertical fluted green-to-gold architectural lines across full width */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 footer-vertical-ribs"
        />
        {/* Subtle vertical vignette ensuring razor-sharp WCAG AA text contrast over every stripe */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061B10]/55 via-[#072012]/40 to-[#05170D]/70"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4 lg:pr-6">
              <a href="#top" className="inline-flex items-center gap-3.5">
                <img
                  src={SIMS_CONTACT.emblem}
                  alt="SIMS Group of Institutions Official Emblem"
                  className="h-16 w-auto shrink-0 object-contain drop-shadow-[0_4px_12px_rgba(4,14,8,0.55)]"
                />
                <div className="leading-none">
                  <span className="block font-editorial text-2xl font-bold text-[#FCF9F2]">
                    SIMS
                  </span>
                  <span className="mt-1 block text-[10px] font-semibold tracking-[0.15em] text-[#E8D29B] uppercase">
                    Group of Institutions
                  </span>
                </div>
              </a>

              <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#F6F1E5]/88">
                Advancing pharmaceutical, nursing, physiotherapy, allied health, and
                healthcare management education through clinical excellence and ethical
                leadership in Guntur, Andhra Pradesh.
              </p>

              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={SIMS_CONTACT.social.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="SIMS Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8D29B]/55 bg-[#082415]/75 transition-colors hover:bg-[#D2AC58]"
                >
                  <img src="/images/fb.svg" alt="" className="h-3.5 invert" />
                </a>
                <a
                  href={SIMS_CONTACT.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="SIMS LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8D29B]/55 bg-[#082415]/75 transition-colors hover:bg-[#D2AC58]"
                >
                  <img src="/images/lin.svg" alt="" className="h-3.5 invert" />
                </a>
                <a
                  href={SIMS_CONTACT.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="SIMS Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8D29B]/55 bg-[#082415]/75 transition-colors hover:bg-[#D2AC58]"
                >
                  <img src="/images/insta1.svg" alt="" className="h-3.5 invert" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 lg:border-l lg:border-[#E8D29B]/25 lg:pl-6">
              <h3 className="font-editorial text-base font-bold text-[#F0DC9E]">
                Quick Links
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#FCF9F2]/90">
                <li>
                  <a href="#top" className="transition-colors hover:text-[#F0DC9E]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors hover:text-[#F0DC9E]">
                    About Us
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("founder")}
                    className="transition-colors hover:text-[#F0DC9E] cursor-pointer"
                  >
                    Founder&apos;s Message
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("results")}
                    className="transition-colors hover:text-[#F0DC9E] cursor-pointer"
                  >
                    Exam Results
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("careers")}
                    className="transition-colors hover:text-[#F0DC9E] cursor-pointer"
                  >
                    Faculty Careers
                  </button>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-[#F0DC9E]">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Academics */}
            <div className="lg:col-span-2 lg:border-l lg:border-[#E8D29B]/25 lg:pl-6">
              <h3 className="font-editorial text-base font-bold text-[#F0DC9E]">
                Academics
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#FCF9F2]/90">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("programs", "Pharmacy")}
                    className="transition-colors hover:text-[#F0DC9E] cursor-pointer"
                  >
                    Pharmaceutical Sciences
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("programs", "Nursing")}
                    className="transition-colors hover:text-[#F0DC9E] cursor-pointer"
                  >
                    Nursing Sciences
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("programs", "Physiotherapy")}
                    className="transition-colors hover:text-[#F0DC9E] cursor-pointer"
                  >
                    Physiotherapy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("programs", "Allied Health")}
                    className="transition-colors hover:text-[#F0DC9E] cursor-pointer"
                  >
                    Allied Health Sciences
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("programs", "Management")}
                    className="transition-colors hover:text-[#F0DC9E] cursor-pointer"
                  >
                    Healthcare Management
                  </button>
                </li>
              </ul>
            </div>

            {/* Admissions */}
            <div className="lg:col-span-2 lg:border-l lg:border-[#E8D29B]/30 lg:pl-6">
              <h3 className="font-editorial text-base font-bold text-[#F0DC9E]">
                Admissions
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#FCF9F2]/92">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("admissions")}
                    className="transition-colors hover:text-[#F0DC9E] cursor-pointer"
                  >
                    Apply Now 2026–27
                  </button>
                </li>
                <li>
                  <a href="#admissions" className="transition-colors hover:text-[#F0DC9E]">
                    Admissions Process
                  </a>
                </li>
                <li>
                  <a href="#admissions" className="transition-colors hover:text-[#F0DC9E]">
                    Merit Scholarships
                  </a>
                </li>
                <li>
                  <a href="#approvals" className="transition-colors hover:text-[#F0DC9E]">
                    Approvals &amp; Affiliations
                  </a>
                </li>
                <li>
                  <a href="#faqs" className="transition-colors hover:text-[#F0DC9E]">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            {/* Campus */}
            <div className="lg:col-span-2 lg:border-l lg:border-[#F0DC9E]/35 lg:pl-6">
              <h3 className="font-editorial text-base font-bold text-[#FCF9F2]">
                Campus
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#FCF9F2]/95">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("gallery")}
                    className="transition-colors hover:text-[#F0DC9E] cursor-pointer"
                  >
                    Photo Gallery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("tour")}
                    className="transition-colors hover:text-[#F0DC9E] cursor-pointer"
                  >
                    Campus Tour
                  </button>
                </li>
                <li>
                  <a href="#facilities" className="transition-colors hover:text-[#F0DC9E]">
                    Laboratories &amp; Hospital
                  </a>
                </li>
                <li>
                  <a href="#campus-life" className="transition-colors hover:text-[#F0DC9E]">
                    Campus Life
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="transition-colors hover:text-[#F0DC9E]">
                    Alumni Testimonials
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E8D29B]/35 pt-6 text-xs text-[#FCF9F2]/85 sm:flex-row">
            <p>
              © {new Date().getFullYear()} SIMS Group of Institutions. All Rights Reserved.
            </p>
            <p className="font-medium text-[#FCF9F2]">{SIMS_CONTACT.cityState}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
