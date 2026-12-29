import type { Metadata } from "next";
import Link from "next/link";
import { faqItems } from "@/lib/data";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Questions about Ledger & Loom scope, local brief previews, and demonstration transparency.",
  alternates: { canonical: buildCanonicalUrl("/faq") },
};

export default function FaqPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">FAQ</span>
          <h1 className="serif-xl">Straightforward answers, zero fine print.</h1>
        </div>

        <div className="grid-2">
          {faqItems.map((item) => (
            <article key={item.question} className="card">
              <h2 className="serif-md">{item.question}</h2>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link href="/contact" className="btn btn-navy">
            Open Consultation Brief
          </Link>
        </div>
      </div>
    </section>
  );
}
