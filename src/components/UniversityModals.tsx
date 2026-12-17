import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  ABOUT_SIMS,
  APPROVALS,
  CAREER_OPENINGS,
  GALLERY_ITEMS,
  LEADERSHIP_MESSAGE,
  PROGRAMS,
  RESEARCH_HIGHLIGHTS,
  SIMS_CONTACT,
  type GalleryItem,
  type Program,
} from "../data/simsData";
import type { ModalKind } from "./Navbar";

interface UniversityModalsProps {
  activeModal: ModalKind | null;
  modalContext?: string;
  onClose: () => void;
  onSwitchModal: (kind: ModalKind, context?: string) => void;
}

export function UniversityModals({
  activeModal,
  modalContext,
  onClose,
  onSwitchModal,
}: UniversityModalsProps) {
  // Admissions form state
  const [admForm, setAdmForm] = useState({
    name: "",
    phone: "",
    email: "",
    program: PROGRAMS[0].name,
    message: "",
  });
  const [admRef, setAdmRef] = useState<string | null>(null);
  const [admSubmitting, setAdmSubmitting] = useState(false);
  const [admError, setAdmError] = useState<string | null>(null);

  // Programs explorer state
  const [progDept, setProgDept] = useState<"All" | Program["department"]>("All");
  const [progSearch, setProgSearch] = useState("");

  // Gallery state
  const [galleryCat, setGalleryCat] = useState<"All" | GalleryItem["category"]>("All");

  // Results lookup state
  const [hallTicket, setHallTicket] = useState("");
  const [resultChecked, setResultChecked] = useState(false);

  // Campus Tour slide state
  const [tourIdx, setTourIdx] = useState(0);

  useEffect(() => {
    if (activeModal === "admissions" && modalContext) {
      setAdmForm((prev) => ({ ...prev, program: modalContext }));
    }
    if (activeModal === "programs") {
      const valid = ["All", "Pharmacy", "Nursing", "Physiotherapy", "Allied Health", "Management"];
      if (modalContext && valid.includes(modalContext)) {
        setProgDept(modalContext as "All" | Program["department"]);
      } else {
        setProgDept("All");
      }
      setProgSearch("");
    }
    if (activeModal === "admissions") {
      setAdmRef(null);
      setAdmError(null);
    }
    if (activeModal === "results") {
      setResultChecked(false);
    }
  }, [activeModal, modalContext]);

  useEffect(() => {
    if (!activeModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeModal, onClose]);

  const handleAdmissionsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdmError(null);
    setAdmSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(admForm),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Please verify your details and try again.");
      }
      setAdmRef(data.referenceId || "SIMS-2026");
    } catch (err: unknown) {
      setAdmError(
        err instanceof Error
          ? err.message
          : "Unable to submit your enquiry right now. Please try again."
      );
    } finally {
      setAdmSubmitting(false);
    }
  };

  const filteredPrograms = PROGRAMS.filter((p) => {
    const matchDept = progDept === "All" || p.department === progDept;
    const q = progSearch.trim().toLowerCase();
    const matchText =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.department.toLowerCase().includes(q) ||
      p.eligibility.toLowerCase().includes(q);
    return matchDept && matchText;
  });

  const filteredGallery =
    galleryCat === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === galleryCat);

  const tourStops = [
    {
      title: "SIMS Group of Institutions — Main Entrance",
      image: "/assets/aistudio/image_29bffac9.png",
      detail:
        "Signature sandstone main entrance welcoming students, scholars, and visitors to Mangaldas Nagar, Guntur.",
    },
    {
      title: "SIMS Academic Courtyard & Lawns",
      image: "/src/assets/images/hero_sims_campus_aerial_1797070182033.jpg",
      detail:
        "Expansive multi-wing travertine campus housing academic blocks, auditoriums, and palm-lined landscaped avenues.",
    },
    {
      title: "Teaching Hospital Clinical Rounds",
      image: "/src/assets/images/card_clinical_hospital_care_1797070182397.jpg",
      detail:
        "Dedicated bedside teaching environment paired with 10+ multi-specialty partner hospitals for supervised clinical rotations.",
    },
    {
      title: "Pharmaceutical & Analytical Laboratories",
      image: "/src/assets/images/card_pharmacy_research_lab_1797070181740.jpg",
      detail:
        "PCI & AICTE approved laboratories equipped for pharmaceutics, pharmacognosy, pharmacology, and formulation analysis.",
    },
    {
      title: "Physiotherapy & Rehabilitation Studio",
      image: "/src/assets/images/card_physiotherapy_rehab_1797070182135.jpg",
      detail:
        "Modern rehabilitation suites, electrotherapy clinics, and supervised mobility training studios.",
    },
    {
      title: "Central Health Sciences Library",
      image: "/src/assets/images/card_university_library_life_1797070184501.jpg",
      detail:
        "Sunlit reading hall with comprehensive medical, pharmaceutical, nursing, and allied health collections and digital journals.",
    },
  ];

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#082415]/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#D2AC58]/50 bg-[#FCF9F2] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#D2AC58]/30 bg-[#0F3D24] px-6 py-4 text-[#FCF9F2]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8D29B] uppercase">
                  SIMS Group of Institutions
                </p>
                <h3 className="mt-0.5 font-editorial text-xl font-bold sm:text-2xl">
                  {activeModal === "admissions" && "Admissions Open 2026–27"}
                  {activeModal === "programs" && "Academic Program Directory"}
                  {activeModal === "gallery" && "Campus Photo Gallery"}
                  {activeModal === "tour" && "Interactive Campus Tour — Guntur"}
                  {activeModal === "results" && "University & Semester Results"}
                  {activeModal === "careers" && "Academic & Faculty Careers"}
                  {activeModal === "heritage" && "About SIMS Heritage & Approvals"}
                  {activeModal === "founder" && LEADERSHIP_MESSAGE.title}
                  {activeModal === "research" && RESEARCH_HIGHLIGHTS.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D2AC58]/40 text-[#FCF9F2] transition-colors hover:bg-[#D2AC58] hover:text-[#082415] cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="sims-scroll flex-1 overflow-y-auto p-6">
              {/* 1. ADMISSIONS MODAL */}
              {activeModal === "admissions" && (
                <div className="mx-auto max-w-xl">
                  {admRef ? (
                    <div className="rounded-2xl border border-[#D2AC58]/40 bg-[#F6F1E5] p-8 text-center">
                      <CheckCircle2 className="mx-auto h-12 w-12 text-[#0F3D24]" />
                      <h4 className="mt-4 font-editorial text-2xl font-bold text-[#0F3D24]">
                        Application Enquiry Confirmed
                      </h4>
                      <p className="mt-2 text-sm text-[#2A3D31]">
                        Thank you, <strong>{admForm.name}</strong>. Reference ID:{" "}
                        <span className="font-bold tabular-nums text-[#967227]">
                          {admRef}
                        </span>
                        . Our admissions counselor will contact you shortly regarding{" "}
                        <strong>{admForm.program}</strong>.
                      </p>
                      <button
                        type="button"
                        onClick={onClose}
                        className="mt-6 rounded-full bg-[#0F3D24] px-6 py-2.5 text-sm font-semibold text-[#FCF9F2] hover:bg-[#165231] cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleAdmissionsSubmit} className="space-y-4">
                      <p className="text-sm text-[#45281A]">
                        Submit your details for 2026–27 Admissions Counselling and Merit
                        Scholarship eligibility assessment.
                      </p>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#0F3D24]">
                          Student Full Name*
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Enter full name"
                          value={admForm.name}
                          onChange={(e) =>
                            setAdmForm((s) => ({ ...s, name: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[#D2AC58]/45 bg-[#F6F1E5] px-4 py-2.5 text-sm focus:border-[#0F3D24] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#0F3D24]">
                            Phone Number*
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="+91 98765 43210"
                            value={admForm.phone}
                            onChange={(e) =>
                              setAdmForm((s) => ({ ...s, phone: e.target.value }))
                            }
                            className="w-full rounded-xl border border-[#D2AC58]/45 bg-[#F6F1E5] px-4 py-2.5 text-sm focus:border-[#0F3D24] focus:bg-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#0F3D24]">
                            Email Address*
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="student@example.com"
                            value={admForm.email}
                            onChange={(e) =>
                              setAdmForm((s) => ({ ...s, email: e.target.value }))
                            }
                            className="w-full rounded-xl border border-[#D2AC58]/45 bg-[#F6F1E5] px-4 py-2.5 text-sm focus:border-[#0F3D24] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#0F3D24]">
                          Program Interested In*
                        </label>
                        <select
                          value={admForm.program}
                          onChange={(e) =>
                            setAdmForm((s) => ({ ...s, program: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[#D2AC58]/45 bg-[#F6F1E5] px-4 py-2.5 text-sm focus:border-[#0F3D24] focus:bg-white focus:outline-none"
                        >
                          {PROGRAMS.map((p) => (
                            <option key={p.id} value={p.name}>
                              {p.name} ({p.department})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#0F3D24]">
                          Questions or Entrance Exam Rank (Optional)
                        </label>
                        <textarea
                          rows={3}
                          placeholder="AP EAPCET / ECET / PGECET rank, hostel, or scholarship questions..."
                          value={admForm.message}
                          onChange={(e) =>
                            setAdmForm((s) => ({ ...s, message: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[#D2AC58]/45 bg-[#F6F1E5] px-4 py-2.5 text-sm focus:border-[#0F3D24] focus:bg-white focus:outline-none"
                        />
                      </div>
                      {admError && (
                        <p className="text-xs font-medium text-[#8C2416]">{admError}</p>
                      )}
                      <button
                        type="submit"
                        disabled={admSubmitting}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E6CE8F] via-[#D2AC58] to-[#C29940] px-6 py-3 text-sm font-semibold text-[#18291E] shadow-md hover:brightness-105 cursor-pointer"
                      >
                        <span>
                          {admSubmitting ? "Submitting..." : "Submit Application Enquiry"}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* 2. PROGRAMS DIRECTORY MODAL */}
              {activeModal === "programs" && (
                <div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {(["All", "Pharmacy", "Nursing", "Physiotherapy", "Allied Health", "Management"] as const).map(
                        (dept) => (
                          <button
                            key={dept}
                            type="button"
                            onClick={() => setProgDept(dept)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                              progDept === dept
                                ? "bg-[#0F3D24] text-[#FCF9F2]"
                                : "bg-[#F6F1E5] text-[#45281A] hover:bg-[#ECE4D2]"
                            }`}
                          >
                            {dept}
                          </button>
                        )
                      )}
                    </div>

                    <div className="relative w-full sm:w-60">
                      <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#967227]" />
                      <input
                        type="text"
                        placeholder="Search programs..."
                        value={progSearch}
                        onChange={(e) => setProgSearch(e.target.value)}
                        className="w-full rounded-xl border border-[#D2AC58]/40 bg-[#F6F1E5] py-2 pl-9 pr-3 text-xs focus:border-[#0F3D24] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    {filteredPrograms.map((prog) => (
                      <div
                        key={prog.id}
                        className="flex flex-col justify-between rounded-xl border border-[#D2AC58]/30 bg-[#F6F1E5] p-5"
                      >
                        <div>
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#967227]">
                            <span>{prog.department}</span>
                            <span aria-hidden="true">·</span>
                            <span>{prog.level}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{prog.duration}</span>
                          </div>
                          <h4 className="mt-1.5 font-editorial text-lg font-bold text-[#0F3D24]">
                            {prog.name}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-[#2A3D31]">
                            <strong>Eligibility:</strong> {prog.eligibility}
                          </p>
                          <p className="mt-1 text-xs font-medium text-[#165231]">
                            <strong>Recognition:</strong> {prog.approval}
                          </p>
                        </div>
                        <div className="mt-4 flex justify-end border-t border-[#D2AC58]/20 pt-3">
                          <button
                            type="button"
                            onClick={() => onSwitchModal("admissions", prog.name)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3D24] px-4 py-1.5 text-xs font-semibold text-[#FCF9F2] hover:bg-[#165231] cursor-pointer"
                          >
                            <span>Apply for Program</span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#E8D29B]" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  {filteredPrograms.length === 0 && (
                    <p className="py-10 text-center text-sm text-[#45281A]">
                      No programs matched your search. Try selecting “All”.
                    </p>
                  )}
                </div>
              )}

              {/* 3. CAMPUS PHOTO GALLERY */}
              {activeModal === "gallery" && (
                <div>
                  <div className="flex flex-wrap gap-2">
                    {(["All", "Campus", "Labs", "Graduation", "Events"] as const).map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setGalleryCat(cat)}
                          className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                            galleryCat === cat
                              ? "bg-[#0F3D24] text-[#FCF9F2]"
                              : "bg-[#F6F1E5] text-[#45281A] hover:bg-[#ECE4D2]"
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                    {filteredGallery.map((item) => (
                      <figure
                        key={item.caption}
                        className="overflow-hidden rounded-xl border border-[#D2AC58]/35 bg-[#F6F1E5]"
                      >
                        <div className="h-44 w-full overflow-hidden bg-[#ECE4D2]">
                          <img
                            src={item.src}
                            alt={item.caption}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </div>
                        <figcaption className="p-3">
                          <span className="text-[10.5px] font-semibold text-[#967227] uppercase">
                            {item.category}
                          </span>
                          <p className="mt-0.5 text-xs font-semibold text-[#0F3D24]">
                            {item.caption}
                          </p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. VIRTUAL CAMPUS TOUR */}
              {activeModal === "tour" && (
                <div className="space-y-5">
                  <div className="overflow-hidden rounded-2xl border border-[#D2AC58]/40 bg-[#0F3D24]">
                    <div className="relative h-72 w-full sm:h-80">
                      <img
                        src={tourStops[tourIdx].image}
                        alt={tourStops[tourIdx].title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#082415]/90 via-transparent to-transparent" />
                      <div className="absolute bottom-5 left-6 right-6 text-[#FCF9F2]">
                        <span className="text-xs font-semibold text-[#E8D29B]">
                          Stop {tourIdx + 1} of {tourStops.length}
                        </span>
                        <h4 className="mt-0.5 font-editorial text-2xl font-bold">
                          {tourStops[tourIdx].title}
                        </h4>
                        <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#EFE8D8]/90">
                          {tourStops[tourIdx].detail}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {tourStops.map((stop, idx) => (
                      <button
                        key={stop.title}
                        type="button"
                        onClick={() => setTourIdx(idx)}
                        className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                          idx === tourIdx
                            ? "border-[#0F3D24] bg-[#0F3D24] text-[#FCF9F2]"
                            : "border-[#D2AC58]/35 bg-[#F6F1E5] text-[#0F3D24] hover:bg-[#ECE4D2]"
                        }`}
                      >
                        <span className="mr-1.5 tabular-nums opacity-70">0{idx + 1}.</span>
                        {stop.title}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F6F1E5] p-4 border border-[#D2AC58]/30">
                    <div className="flex items-center gap-2 text-xs text-[#2A3D31]">
                      <MapPin className="h-4 w-4 text-[#967227]" />
                      <span>{SIMS_CONTACT.address}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSwitchModal("admissions")}
                      className="rounded-full bg-[#0F3D24] px-5 py-2 text-xs font-semibold text-[#FCF9F2] hover:bg-[#165231] cursor-pointer"
                    >
                      Schedule In-Person Visit
                    </button>
                  </div>
                </div>
              )}

              {/* 5. EXAMINATION RESULTS */}
              {activeModal === "results" && (
                <div className="mx-auto max-w-xl py-4 text-center">
                  <p className="text-sm text-[#45281A]">
                    Enter your University Hall Ticket / Register Number below to check
                    examination status and published notifications.
                  </p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (hallTicket.trim()) setResultChecked(true);
                    }}
                    className="mt-5 flex flex-col gap-3 sm:flex-row"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Enter Hall Ticket No. (e.g. 25SIMS1042)"
                      value={hallTicket}
                      onChange={(e) => {
                        setHallTicket(e.target.value);
                        setResultChecked(false);
                      }}
                      className="flex-1 rounded-xl border border-[#D2AC58]/50 bg-[#F6F1E5] px-4 py-2.5 text-sm focus:border-[#0F3D24] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-[#0F3D24] px-6 py-2.5 text-sm font-semibold text-[#FCF9F2] hover:bg-[#165231] cursor-pointer"
                    >
                      Check Result
                    </button>
                  </form>

                  {resultChecked && (
                    <div className="mt-5 rounded-xl border border-[#D2AC58]/50 bg-[#F6F1E5] p-5 text-sm text-[#0F3D24]">
                      No published mark sheet found yet for{" "}
                      <strong className="tabular-nums">{hallTicket}</strong>. Upcoming
                      semester results will be published as per the university examination
                      schedule.
                    </div>
                  )}
                </div>
              )}

              {/* 6. CAREERS */}
              {activeModal === "careers" && (
                <div className="space-y-5">
                  <p className="text-sm leading-relaxed text-[#2A3D31]">
                    We welcome passionate educators, researchers, clinical instructors, and
                    academic leaders to join SIMS Group of Institutions, Guntur.
                  </p>
                  <div className="space-y-4">
                    {CAREER_OPENINGS.map((job) => (
                      <div
                        key={job.id}
                        className="rounded-xl border border-[#D2AC58]/35 bg-[#F6F1E5] p-5"
                      >
                        <p className="text-xs font-semibold text-[#967227]">
                          {job.department}
                        </p>
                        <h4 className="mt-1 font-editorial text-lg font-bold text-[#0F3D24]">
                          {job.title}
                        </h4>
                        <ul className="mt-3 space-y-1.5 text-xs text-[#2A3D31]">
                          {job.qualifications.map((q) => (
                            <li key={q} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9913B]" />
                              <span>{q}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4">
                          <a
                            href={`mailto:${SIMS_CONTACT.email}?subject=Faculty Application: ${encodeURIComponent(job.title)}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D24] underline decoration-[#D2AC58] underline-offset-4 hover:text-[#967227]"
                          >
                            <span>Send CV to {SIMS_CONTACT.email}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 7. HERITAGE & APPROVALS */}
              {activeModal === "heritage" && (
                <div className="space-y-5">
                  <div className="grid gap-4 md:grid-cols-3">
                    {["/images/about.png", "/images/college2.jpg", "/images/college3.jpg"].map(
                      (src, i) => (
                        <img
                          key={src}
                          src={src}
                          alt={`SIMS Campus View ${i + 1}`}
                          referrerPolicy="no-referrer"
                          className="h-40 w-full rounded-xl border border-[#D2AC58]/35 object-cover"
                        />
                      )
                    )}
                  </div>
                  <div className="space-y-3 text-sm leading-relaxed text-[#2A3D31]">
                    {ABOUT_SIMS.extendedParagraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <div className="border-t border-[#D2AC58]/30 pt-4">
                    <h4 className="font-editorial text-lg font-bold text-[#0F3D24]">
                      Approvals &amp; Affiliations
                    </h4>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {APPROVALS.map((a) => (
                        <div
                          key={a.name}
                          className="flex items-center gap-2.5 rounded-xl border border-[#D2AC58]/30 bg-white p-2.5"
                        >
                          <img
                            src={a.image}
                            alt={a.name}
                            className="h-8 w-8 shrink-0 object-contain"
                          />
                          <span className="text-[11px] font-semibold text-[#18291E]">
                            {a.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 8. FOUNDER'S MESSAGE */}
              {activeModal === "founder" && (
                <div className="grid gap-6 sm:grid-cols-12 sm:items-start">
                  <div className="sm:col-span-4">
                    <img
                      src={LEADERSHIP_MESSAGE.image}
                      alt={LEADERSHIP_MESSAGE.title}
                      referrerPolicy="no-referrer"
                      className="w-full rounded-xl border-2 border-[#D2AC58]/60 object-cover shadow-md"
                    />
                    <p className="mt-3 text-sm font-bold text-[#0F3D24]">
                      Founder
                    </p>
                    <p className="text-xs text-[#45281A]">
                      SIMS Group of Institutions
                    </p>
                  </div>
                  <div className="space-y-4 text-[15px] leading-relaxed text-[#2A3D31] sm:col-span-8">
                    {LEADERSHIP_MESSAGE.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              )}

              {/* 9. RESEARCH */}
              {activeModal === "research" && (
                <div className="space-y-5">
                  <img
                    src={RESEARCH_HIGHLIGHTS.image}
                    alt="SIMS Research & Laboratories"
                    referrerPolicy="no-referrer"
                    className="h-56 w-full rounded-xl border border-[#D2AC58]/40 object-cover"
                  />
                  <p className="text-sm leading-relaxed text-[#2A3D31]">
                    SIMS fosters a supportive academic environment for pharmaceutical
                    formulation studies, analytical instrumentation, clinical rehabilitation
                    inquiry, national seminars, publications, and community health outreach.
                  </p>
                  <div className="grid gap-4 md:grid-cols-3">
                    {RESEARCH_HIGHLIGHTS.pillars.map((pillar) => (
                      <div
                        key={pillar.title}
                        className="rounded-xl border border-[#D2AC58]/30 bg-[#F6F1E5] p-4"
                      >
                        <h4 className="font-editorial text-base font-bold text-[#0F3D24]">
                          {pillar.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[#45281A]">
                          {pillar.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
