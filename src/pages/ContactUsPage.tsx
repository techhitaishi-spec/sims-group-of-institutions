import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { SIMS_CONTACT } from "../data/simsData";
import { PageShell } from "./PageShell";

interface ContactUsPageProps {
  onNavigate: (path: string) => void;
}

export function ContactUsPage({ onNavigate }: ContactUsPageProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          program: "Contact Us Page Enquiry",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit message.");
      }
      setRefId(data.referenceId);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to submit message.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageShell
      title="Contact Us"
      subtitle="Reach out to SIMS Group of Institutions, Mangaldas Nagar, Guntur for admissions, campus visits, or general enquiries."
      breadcrumbs={[
        { label: "About Us", path: "/about-us" },
        { label: "Contact Us" },
      ]}
      onNavigate={onNavigate}
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#0F3D24]/10 bg-white p-8 shadow-sm">
          <h2 className="font-serif text-2xl font-semibold text-[#0F3D24]">
            Send us a Message
          </h2>

          {refId ? (
            <div className="mt-6 rounded-2xl border border-[#0F3D24]/20 bg-[#FAF8F3] p-6">
              <div className="flex items-center gap-2 text-[#0F3D24]">
                <CheckCircle2 className="h-5 w-5" />
                <span className="font-semibold">Enquiry Received</span>
              </div>
              <p className="mt-2 text-sm text-[#2C3E32]">
                Thank you for contacting SIMS Group of Institutions. Reference ID:{" "}
                <span className="font-mono font-semibold">{refId}</span>
              </p>
              <button
                type="button"
                onClick={() => setRefId(null)}
                className="mt-4 text-xs font-semibold text-[#0F3D24] underline cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F3D24]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[#0F3D24]/20 px-4 py-2.5 text-sm outline-none focus:border-[#0F3D24]"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F3D24]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#0F3D24]/20 px-4 py-2.5 text-sm outline-none focus:border-[#0F3D24]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F3D24]">
                    Phone
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-[#0F3D24]/20 px-4 py-2.5 text-sm outline-none focus:border-[#0F3D24]"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F3D24]">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help you?"
                  className="w-full rounded-xl border border-[#0F3D24]/20 px-4 py-2.5 text-sm outline-none focus:border-[#0F3D24]"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-600">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-[#0F3D24] px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-[#155131] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? "Sending..." : "Submit Message"}
              </button>
            </form>
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl bg-[#0F3D24] p-8 text-white shadow-sm">
            <h3 className="font-serif text-2xl font-semibold text-[#F4E1AC]">
              {SIMS_CONTACT.institutionName}
            </h3>
            <div className="mt-5 space-y-4 text-sm text-white/90">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E8CA80]" />
                <span>{SIMS_CONTACT.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#E8CA80]" />
                <a href={`tel:${SIMS_CONTACT.phone}`} className="hover:underline">
                  {SIMS_CONTACT.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#E8CA80]" />
                <a
                  href={`mailto:${SIMS_CONTACT.email}`}
                  className="hover:underline"
                >
                  {SIMS_CONTACT.email}
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#0F3D24]/10 bg-white shadow-sm">
            <iframe
              title="SIMS Group of Institutions Location Map"
              src={SIMS_CONTACT.mapEmbedUrl}
              className="h-72 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
