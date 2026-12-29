import type { Metadata } from "next";
import Link from "next/link";
import { accountingServices } from "@/lib/data";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Monthly bookkeeping, readable financial reporting, tax-ready year-end books, and payroll ledger support.",
  alternates: { canonical: buildCanonicalUrl("/services") },
};

export default function ServicesPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Services</span>
          <h1 className="serif-xl">Disciplined bookkeeping designed to stay readable.</h1>
          <p className="lede">
            Every engagement runs on clear documentation, predictable close dates, and plain
            explanations.
          </p>
        </div>

        <div className="grid-2">
          {accountingServices.map((service) => (
            <article key={service.slug} className="card">
              <span className="mono" style={{ fontSize: "0.76rem" }}>
                {service.code} · {service.cadence}
              </span>
              <h2 className="serif-md">{service.title}</h2>
              <p>{service.summary}</p>
              <ul className="check-list">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link href="/contact" className="btn btn-navy">
            Prepare a Consultation Brief
          </Link>
        </div>
      </div>
    </section>
  );
}
