import React from "react";
import { ShieldCheck } from "lucide-react";
import { APPROVALS } from "../data/simsData";
import { PageShell } from "./PageShell";

interface ApprovalsAffiliationsPageProps {
  onNavigate: (path: string) => void;
}

export function ApprovalsAffiliationsPage({
  onNavigate,
}: ApprovalsAffiliationsPageProps) {
  return (
    <PageShell
      title="Approvals & Affiliations"
      subtitle="Recognized by national statutory councils and affiliated with premier universities in Andhra Pradesh."
      breadcrumbs={[
        { label: "About Us", path: "/about-us" },
        { label: "Approvals & Affiliations" },
      ]}
      onNavigate={onNavigate}
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {APPROVALS.map((body) => (
          <div
            key={body.name}
            className="flex flex-col items-center rounded-2xl border border-[#0F3D24]/10 bg-white p-6 text-center shadow-sm transition hover:shadow-md"
          >
            <img
              src={body.image}
              alt={body.name}
              className="h-20 w-auto object-contain"
            />
            <div className="mt-4 flex items-center gap-2 text-[#0F3D24]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#C9A452]" />
              <h3 className="font-semibold">{body.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
