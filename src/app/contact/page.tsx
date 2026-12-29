import type { Metadata } from "next";
import { ConsultationForm } from "@/components/consultation-form";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Brief",
  description:
    "Generate a local consultation brief for Ledger & Loom without transmitting financial records online.",
  alternates: { canonical: buildCanonicalUrl("/contact") },
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Consultation Brief</span>
          <h1 className="serif-xl">Outline your monthly bookkeeping needs.</h1>
          <p className="lede">
            Create a concise, copyable summary of your business profile, volume, and priorities.
          </p>
        </div>

        <div className="grid-2" style={{ alignItems: "start" }}>
          <ConsultationForm />

          <aside className="card">
            <h2 className="serif-md">Helpful context to note</h2>
            <ul className="check-list">
              <li>Approximate number of bank and card accounts</li>
              <li>Current bookkeeping tool (if any)</li>
              <li>Whether historical catch-up months are needed</li>
              <li>Desired monthly close review cadence</li>
            </ul>
            <div className="notice-box" style={{ marginTop: "1rem" }}>
              <strong>Placeholder contact:</strong> hello@ledgerloom.example — No live inbox or
              backend API is configured on this demo repository.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
