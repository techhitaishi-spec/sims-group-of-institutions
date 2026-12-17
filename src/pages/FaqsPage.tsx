import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "../data/simsData";
import { PageShell } from "./PageShell";

interface FaqsPageProps {
  onNavigate: (path: string) => void;
}

export function FaqsPage({ onNavigate }: FaqsPageProps) {
  const [openId, setOpenId] = useState<number>(FAQS[0]?.id ?? 1);

  return (
    <PageShell
      title="Frequently Asked Questions"
      subtitle="Answers to common questions on admissions, eligibility, scholarships, clinical rotations, and campus facilities."
      breadcrumbs={[{ label: "FAQs" }]}
      onNavigate={onNavigate}
    >
      <div className="mx-auto max-w-3xl space-y-3">
        {FAQS.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="overflow-hidden rounded-2xl border border-[#0F3D24]/15 bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? -1 : faq.id)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-[#0F3D24] cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#0F3D24]/10 bg-[#FAF8F3] px-6 py-4 text-sm leading-relaxed text-[#2C3E32]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
