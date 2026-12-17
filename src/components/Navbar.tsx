import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SIMS_CONTACT } from "../data/simsData";

export type ModalKind =
  | "admissions"
  | "programs"
  | "tour"
  | "gallery"
  | "results"
  | "careers"
  | "heritage"
  | "founder"
  | "research";

interface NavbarProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

interface NavDropdownItem {
  label: string;
  href?: string;
  action?: () => void;
}

interface NavGroup {
  label: string;
  href?: string;
  items?: NavDropdownItem[];
}

export function Navbar({ onOpenModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const navGroups: NavGroup[] = [
    {
      label: "About Us",
      items: [
        { label: "Institutional Heritage", href: "#about" },
        { label: "Vision & Mission", href: "#about" },
        { label: "Founder's Message", href: "#leadership" },
        { label: "Managing Directors", href: "#directors" },
        { label: "Approvals & Affiliations", href: "#approvals" },
        { label: "Careers at SIMS", action: () => onOpenModal("careers") },
      ],
    },
    {
      label: "Academics",
      items: [
        { label: "Explore Academic Path", href: "#programs" },
        { label: "Labs & Clinical Training", href: "#facilities" },
        { label: "The SIMS Advantage", href: "#advantage" },
        { label: "Research & Innovation", href: "#research" },
        { label: "Examination Results", action: () => onOpenModal("results") },
      ],
    },
    {
      label: "Programs",
      items: [
        { label: "All 10 Degree Programs", action: () => onOpenModal("programs", "All") },
        { label: "Pharmaceutical Sciences", action: () => onOpenModal("programs", "Pharmacy") },
        { label: "Nursing Sciences", action: () => onOpenModal("programs", "Nursing") },
        { label: "Physiotherapy (BPT & MPT)", action: () => onOpenModal("programs", "Physiotherapy") },
        { label: "Allied Health & MLT", action: () => onOpenModal("programs", "Allied Health") },
        { label: "Healthcare Management", action: () => onOpenModal("programs", "Management") },
      ],
    },
    {
      label: "Institutions",
      href: "#institutions",
    },
    {
      label: "Admissions",
      items: [
        { label: "5-Step Admissions Process", href: "#admissions" },
        { label: "Merit Scholarships", href: "#admissions" },
        { label: "Apply Online 2026–27", action: () => onOpenModal("admissions") },
        { label: "Admissions FAQs", href: "#faqs" },
      ],
    },
    {
      label: "Campus Life",
      items: [
        { label: "Student Facilities", href: "#campus-life" },
        { label: "Photo Gallery", action: () => onOpenModal("gallery") },
        { label: "Virtual Campus Tour", action: () => onOpenModal("tour") },
        { label: "Student Testimonials", href: "#testimonials" },
      ],
    },
    {
      label: "News & Events",
      href: "#news",
    },
    {
      label: "Contact",
      href: "#contact",
    },
  ];

  const handleLinkClick = (item: NavDropdownItem) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    if (item.action) {
      item.action();
    } else if (item.href) {
      const target = document.querySelector(item.href);
      target?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div ref={navRef} className="sticky top-0 z-40 w-full">
      {/* Top Utility Navigation Bar */}
      <div className="bg-[#0B2B1A] text-[#F1ECE1] border-b border-[#C9A452]/25">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 py-1.5 text-[11.5px] sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={`tel:${SIMS_CONTACT.phone}`}
              className="inline-flex items-center gap-1.5 text-[#F1ECE1]/90 transition-colors hover:text-[#EDD699] whitespace-nowrap"
            >
              <Phone className="h-3 w-3 text-[#D6B15C]" />
              <span className="tabular-nums">{SIMS_CONTACT.phone}</span>
            </a>
            <a
              href={`mailto:${SIMS_CONTACT.email}`}
              className="hidden items-center gap-1.5 text-[#F1ECE1]/90 transition-colors hover:text-[#EDD699] sm:inline-flex whitespace-nowrap"
            >
              <Mail className="h-3 w-3 text-[#D6B15C]" />
              <span>{SIMS_CONTACT.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3.5 sm:gap-4.5">
            <button
              type="button"
              onClick={() => onOpenModal("gallery")}
              className="text-[#F1ECE1]/88 transition-colors hover:text-[#EDD699] whitespace-nowrap cursor-pointer"
            >
              Photo Gallery
            </button>
            <span className="text-[#D6B15C]/35" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenModal("results")}
              className="text-[#F1ECE1]/88 transition-colors hover:text-[#EDD699] whitespace-nowrap cursor-pointer"
            >
              Results
            </button>
            <span className="hidden text-[#D6B15C]/35 sm:inline" aria-hidden="true">|</span>
            <a
              href="#faqs"
              className="hidden text-[#F1ECE1]/88 transition-colors hover:text-[#EDD699] sm:inline whitespace-nowrap"
            >
              FAQs
            </a>
            <span className="hidden text-[#D6B15C]/35 md:inline" aria-hidden="true">|</span>
            <a
              href="#testimonials"
              className="hidden text-[#F1ECE1]/88 transition-colors hover:text-[#EDD699] md:inline whitespace-nowrap"
            >
              Testimonials
            </a>
            <span className="hidden text-[#D6B15C]/35 md:inline" aria-hidden="true">|</span>
            <a
              href="#contact"
              className="hidden text-[#F1ECE1]/88 transition-colors hover:text-[#EDD699] md:inline whitespace-nowrap"
            >
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Main Sunlit Alabaster Institutional Navbar */}
      <header
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF8F3]/95 backdrop-blur-md shadow-[0_8px_28px_rgba(16,36,26,0.08)] border-b border-[#D8C7A0]/55"
            : "bg-[#FAF8F3] border-b border-[#D8C7A0]/45"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Original SIMS Emblem + Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-[#0F3D24] rounded-md"
          >
            <img
              src={SIMS_CONTACT.emblem}
              alt="SIMS Group of Institutions Emblem"
              className="h-13 w-auto object-contain drop-shadow-[0_2px_6px_rgba(12,48,28,0.18)] sm:h-14"
            />
            <div className="flex flex-col leading-none">
              <span className="font-editorial text-2xl font-bold tracking-tight text-[#0F3D24]">
                SIMS
              </span>
              <span className="mt-0.5 text-[9.5px] font-semibold tracking-[0.14em] text-[#45281A] uppercase whitespace-nowrap">
                Group of Institutions
              </span>
            </div>
          </a>

          {/* Primary Navigation */}
          <nav
            aria-label="Primary Institutional Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            {navGroups.map((group) => {
              const isOpen = openDropdown === group.label;
              if (!group.items) {
                return (
                  <a
                    key={group.label}
                    href={group.href}
                    className="rounded-md px-2 py-2 text-[12.5px] font-medium text-[#1D3225] transition-colors hover:bg-[#EFE8D8]/70 hover:text-[#0F3D24] whitespace-nowrap shrink-0 xl:px-3 xl:text-[13.5px]"
                  >
                    {group.label}
                  </a>
                );
              }
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenDropdown(isOpen ? null : group.label)
                    }
                    className={`inline-flex items-center gap-0.5 rounded-md px-2 py-2 text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer xl:gap-1 xl:px-3 xl:text-[13.5px] ${
                      isOpen
                        ? "bg-[#EFE8D8] text-[#0F3D24]"
                        : "text-[#1D3225] hover:bg-[#EFE8D8]/70 hover:text-[#0F3D24]"
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-[#967227] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 top-full pt-1.5 w-60 z-50"
                      >
                        <div className="rounded-xl bg-[#FCF9F2] p-2 shadow-[0_18px_45px_rgba(11,44,26,0.16)] border border-[#D2AC58]/40">
                          {group.items.map((item) => (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => handleLinkClick(item)}
                              className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-[13px] font-medium text-[#1D3225] transition-colors hover:bg-[#0F3D24] hover:text-[#FCF9F2] cursor-pointer"
                            >
                              <span>{item.label}</span>
                              <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal("admissions")}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#DEC078] via-[#D2AC58] to-[#C29940] px-5 py-2.5 text-[13px] font-semibold text-[#18291E] shadow-[0_6px_18px_rgba(185,145,59,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(185,145,59,0.42)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D2AC58]/40 bg-[#F6F1E5] text-[#0F3D24] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Continuous Admissions Announcement Marquee (Below Main Navbar) */}
      <div className="relative overflow-hidden border-b border-[#D2AC58]/45 bg-gradient-to-r from-[#2D1A0F] via-[#3F2415] to-[#2D1A0F] py-1.5 text-[#FAF5E9]">
        <button
          type="button"
          onClick={() => onOpenModal("admissions")}
          aria-label="Admissions Open — Click to Enquire"
          className="block w-full cursor-pointer text-left focus-visible:outline-none"
        >
          <div className="sims-marquee-track items-center text-xs font-semibold tracking-wide">
            {Array.from({ length: 8 }).map((_, idx) => (
              <span
                key={idx}
                className="mx-8 inline-flex items-center gap-3 whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rotate-45 bg-[#F0DC9E]" aria-hidden="true" />
                <span className="text-[#FAF5E9]">
                  Your Future in Healthcare Starts Here –{" "}
                  <span className="text-[#F4DF9E] underline decoration-[#D6B15C]/70 underline-offset-2">
                    Applications Now Open!
                  </span>
                </span>
              </span>
            ))}
          </div>
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-[#D2AC58]/35 bg-[#FCF9F2] shadow-xl lg:hidden"
          >
            <div className="max-h-[75vh] overflow-y-auto px-4 py-4 space-y-1">
              {navGroups.map((group) => {
                if (!group.items) {
                  return (
                    <a
                      key={group.label}
                      href={group.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3.5 py-2.5 text-sm font-semibold text-[#0F3D24] hover:bg-[#EFE8D8]"
                    >
                      {group.label}
                    </a>
                  );
                }
                const expanded = mobileExpanded === group.label;
                return (
                  <div key={group.label} className="rounded-lg border border-[#D2AC58]/20 bg-[#F6F1E5]/60">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : group.label)}
                      className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-[#0F3D24] cursor-pointer"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#967227] transition-transform ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {expanded && (
                      <div className="border-t border-[#D2AC58]/20 px-2 py-1.5 space-y-0.5">
                        {group.items.map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => handleLinkClick(item)}
                            className="block w-full rounded-md px-3 py-2 text-left text-xs font-medium text-[#2E4235] hover:bg-[#0F3D24] hover:text-[#FCF9F2] cursor-pointer"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
