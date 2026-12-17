import React, { useState } from "react";
import { Briefcase, ChevronDown } from "lucide-react";
import { CAREER_OPENINGS, SIMS_CONTACT } from "../data/simsData";
import type { ModalKind } from "../components/Navbar";
import { PageShell } from "./PageShell";

interface CareersPageProps {
  onNavigate: (path: string) => void;
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

export function CareersPage({ onNavigate, onOpenModal }: CareersPageProps) {
  const [openId, setOpenId] = useState<number>(CAREER_OPENINGS[0]?.id ?? 1);

  return (
    <PageShell
      title="Careers at SIMS"
      subtitle="Join our faculty and academic leadership dedicated to healthcare education and research in Guntur."
      breadcrumbs={[{ label: "Careers" }]}
      onNavigate={onNavigate}
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 rounded-3xl border border-[#0F3D24]/10 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3 text-[#0F3D24]">
            <Briefcase className="h-6 w-6 text-[#C9A452]" />
            <h2 className="font-serif text-2xl font-semibold">
              Current Academic & Clinical Openings
            </h2>
          </div>
          <p className="mt-2 text-sm text-[#4A5D50]">
            Interested candidates may apply below or email their CV to{" "}
            <a
              href={`mailto:${SIMS_CONTACT.email}`}
              className="font-semibold text-[#0F3D24] underline"
            >
              {SIMS_CONTACT.email}
            </a>
            .
          </p>
        </div>

        <div className="space-y-4">
          {CAREER_OPENINGS.map((job) => {
            const isOpen = openId === job.id;
            return (
              <div
                key={job.id}
                className="overflow-hidden rounded-2xl border border-[#0F3D24]/15 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? -1 : job.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                >
                  <div>
                    <h3 className="font-semibold text-[#0F3D24]">{job.title}</h3>
                    <p className="text-xs text-[#4A5D50]">{job.department}</p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#0F3D24] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#0F3D24]/10 bg-[#FAF8F3] px-6 py-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0F3D24]">
                      Eligibility & Qualifications
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#2C3E32]">
                      {job.qualifications.map((q, idx) => (
                        <li key={idx}>{q}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => onOpenModal("careers", job.title)}
                      className="mt-4 rounded-full bg-[#0F3D24] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#155131] cursor-pointer"
                    >
                      Apply for this Role
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
