import React, { useState } from "react";
import { Search } from "lucide-react";
import { PageShell } from "./PageShell";

interface ResultsPageProps {
  onNavigate: (path: string) => void;
}

export function ResultsPage({ onNavigate }: ResultsPageProps) {
  const [hallTicket, setHallTicket] = useState("");
  const [checked, setChecked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hallTicket.trim()) {
      setChecked(true);
    }
  };

  return (
    <PageShell
      title="Examination Results"
      subtitle="Check semester and university examination result announcements for SIMS Group of Institutions."
      breadcrumbs={[{ label: "Results" }]}
      onNavigate={onNavigate}
    >
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#0F3D24]/10 bg-white p-8 shadow-sm">
        <h2 className="font-serif text-2xl font-semibold text-[#0F3D24]">
          Student Result Lookup
        </h2>
        <p className="mt-2 text-sm text-[#4A5D50]">
          Enter your University Hall Ticket / Roll Number to check published examination results.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={hallTicket}
            onChange={(e) => {
              setHallTicket(e.target.value);
              setChecked(false);
            }}
            placeholder="Enter Hall Ticket Number (e.g., SIMS2026001)"
            className="flex-1 rounded-xl border border-[#0F3D24]/20 px-4 py-2.5 text-sm outline-none focus:border-[#0F3D24]"
            required
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F3D24] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#155131] cursor-pointer"
          >
            <Search className="h-4 w-4" />
            Check Result
          </button>
        </form>

        {checked ? (
          <div className="mt-6 rounded-2xl border border-[#C9A452]/40 bg-[#FAF8F3] p-5 text-sm text-[#2C3E32]">
            <p className="font-semibold text-[#0F3D24]">
              Results will be updated soon for Hall Ticket: {hallTicket.trim()}
            </p>
            <p className="mt-1">
              For official university mark sheets or provisional results, please contact the Examination Cell at +91 863 229 1234.
            </p>
          </div>
        ) : (
          <p className="mt-8 text-center text-sm text-[#5A6D60]">
            Results will be updated soon on the portal.
          </p>
        )}
      </div>
    </PageShell>
  );
}
