import type { Metadata } from "next";
import Link from "next/link";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Ledger & Loom — an editorial minimalist accounting and bookkeeping demonstration site by HK Labs.",
  alternates: { canonical: buildCanonicalUrl("/about") },
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">About</span>
          <h1 className="serif-xl">Quiet rigor over noisy financial dashboards.</h1>
          <p className="lede">
            Ledger &amp; Loom is an independent concept website created by HK Labs to demonstrate
            an editorial, high-trust digital presence for bookkeeping and advisory practices.
          </p>
        </div>

        <div className="grid-2">
          <article className="card">
            <h2 className="serif-md">Editorial Principles</h2>
            <ul className="check-list">
              <li>Clarity over dense accounting jargon</li>
              <li>Structured documentation prepared before deadlines</li>
              <li>Calm typography designed for long-form readability</li>
            </ul>
          </article>

          <article className="card">
            <h2 className="serif-md">Demonstration Transparency</h2>
            <ul className="check-list">
              <li>No real CPA licenses or regulatory certifications claimed</li>
              <li>No fabricated client testimonials or street addresses</li>
              <li>Consultation brief builder runs purely in your browser</li>
            </ul>
          </article>
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link href="/contact" className="btn btn-navy">
            Build a Consultation Brief
          </Link>
        </div>
      </div>
    </section>
  );
}
