import React, { useState } from "react";
import { Navbar, type ModalKind } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { UniversityIntro } from "./components/UniversityIntro";
import { AcademicPathSection } from "./components/AcademicPathSection";
import { LearningLabsSection } from "./components/LearningLabsSection";
import { SchoolsAdvantageResearch } from "./components/SchoolsAdvantageResearch";
import { LeadershipAndCampus } from "./components/LeadershipAndCampus";
import { ScholarshipsAdmissions } from "./components/ScholarshipsAdmissions";
import { TestimonialsNewsFaq } from "./components/TestimonialsNewsFaq";
import { ContactAndFooter } from "./components/ContactAndFooter";
import { UniversityModals } from "./components/UniversityModals";
import { SimsChatbot } from "./components/SimsChatbot";

export default function App() {
  const [activeModal, setActiveModal] = useState<ModalKind | null>(null);
  const [modalContext, setModalContext] = useState<string | undefined>(undefined);

  const handleOpenModal = (kind: ModalKind, context?: string) => {
    setModalContext(context);
    setActiveModal(kind);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
    setModalContext(undefined);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF8F3] text-[#18291E]">
      {/* 1. Top Utility Navigation & Premium University Navbar */}
      <Navbar onOpenModal={handleOpenModal} />

      <main>
        {/* 2. Hero Section with Translucent Full-Bleed SIMS Entrance, 4s Rotation & Admission Enquiry */}
        <HeroSection onOpenModal={handleOpenModal} />

        {/* 3. About SIMS Introduction & Campus Showcase */}
        <UniversityIntro onOpenModal={handleOpenModal} />

        {/* 4. Academic Program Discovery with Frosted Glass Cards */}
        <AcademicPathSection onOpenModal={handleOpenModal} />

        {/* 6 & 7. Industry-Oriented Education, Modern Laboratories & Clinical Training */}
        <LearningLabsSection onOpenModal={handleOpenModal} />

        {/* 5, 8 & 10. Schools & Departments, The SIMS Advantage, Approvals & Research */}
        <SchoolsAdvantageResearch onOpenModal={handleOpenModal} />

        {/* 9 & 11. Leadership Message (Dark Espresso Panel) & Campus Life Gallery */}
        <LeadershipAndCampus onOpenModal={handleOpenModal} />

        {/* 12. Scholarships & 5-Step Admissions Process */}
        <ScholarshipsAdmissions onOpenModal={handleOpenModal} />

        {/* 13, 14 & 15. Student Testimonials, Latest News & Events, and FAQs */}
        <TestimonialsNewsFaq onOpenModal={handleOpenModal} />

        {/* 16 & 17. Contact Us (Map + Enquiry Form) & Complete University Footer */}
        <ContactAndFooter onOpenModal={handleOpenModal} />
      </main>

      {/* Chalapathi-Style Persistent Right-Edge Admission Enquiry Tab */}
      <button
        type="button"
        onClick={() => handleOpenModal("admissions")}
        aria-label="Open Admission Enquiry 2026-27"
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-2 rounded-l-xl border border-r-0 border-[#E8CA80] bg-gradient-to-b from-[#124529] via-[#0D3520] to-[#082415] px-2.5 py-4 text-[11px] font-bold tracking-[0.16em] text-[#F4E1AC] uppercase shadow-[0_10px_28px_rgba(8,36,21,0.35)] transition-all hover:bg-[#165231] hover:pr-3.5 md:flex cursor-pointer [writing-mode:vertical-rl] rotate-180"
      >
        <span>Admission Enquiry</span>
      </button>

      {/* Working Interactive Institutional Modals (Admissions, Programs, Gallery, Tour, Results, Careers, etc.) */}
      <UniversityModals
        activeModal={activeModal}
        modalContext={modalContext}
        onClose={handleCloseModal}
        onSwitchModal={handleOpenModal}
      />

      {/* Floating SIMS AI Assistant */}
      <SimsChatbot onOpenModal={handleOpenModal} />
    </div>
  );
}
