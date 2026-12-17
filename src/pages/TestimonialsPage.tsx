import React from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/simsData";
import { PageShell } from "./PageShell";

interface TestimonialsPageProps {
  onNavigate: (path: string) => void;
}

export function TestimonialsPage({ onNavigate }: TestimonialsPageProps) {
  return (
    <PageShell
      title="Student & Alumni Testimonials"
      subtitle="Hear from SIMS students and graduates serving in leading hospitals and pharmaceutical organizations."
      breadcrumbs={[{ label: "Testimonials" }]}
      onNavigate={onNavigate}
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-3xl border border-[#0F3D24]/10 bg-white p-7 shadow-sm"
          >
            <div>
              <Quote className="h-7 w-7 text-[#C9A452]" />
              <p className="mt-4 text-sm leading-relaxed text-[#2C3E32]">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3 border-t border-[#0F3D24]/10 pt-4">
              <img
                src={item.image}
                alt={item.name}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-[#0F3D24]">{item.name}</p>
                <p className="text-xs text-[#4A5D50]">{item.credential}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
