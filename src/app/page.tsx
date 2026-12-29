import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import {
  accountingServices,
  clientProfiles,
  onboardingSteps,
} from "@/lib/data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AccountingService",
          name: SITE_NAME,
          description: SITE_DESCRIPTION,
          url: SITE_URL,
        }}
      />

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Editorial Bookkeeping &amp; Reporting</span>
            <h1 className="serif-xl">
              Quiet clarity for your monthly numbers.
            </h1>
            <p className="lede">
              Ledger &amp; Loom brings disciplined bookkeeping, readable financial reporting, and
              calm month-end rhythms to independent teams and founders.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-navy">
                Prepare a Consultation Brief
              </Link>
              <Link href="/services" className="btn btn-outline">
                Explore Services
              </Link>
            </div>
          </div>

          <aside className="ledger-card" aria-label="Illustrative monthly close checklist">
            <div className="ledger-card-head">
              <span className="mono" style={{ fontSize: "0.74rem", textTransform: "uppercase" }}>
                Sample Close Rhythm
              </span>
              <span className="mono" style={{ fontSize: "0.74rem" }}>
                Illustrative
              </span>
            </div>
            <div className="ledger-row">
              <span>Bank &amp; Card Reconciliation</span>
              <span className="mono">Day 03</span>
            </div>
            <div className="ledger-row">
              <span>Receipt &amp; Vendor Review</span>
              <span className="mono">Day 05</span>
            </div>
            <div className="ledger-row">
              <span>Executive P&amp;L Summary</span>
              <span className="mono">Day 08</span>
            </div>
            <div className="bar-group">
              <div className="bar-item">
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: "86%" }} />
                </div>
              </div>
              <div className="bar-item">
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: "68%" }} />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Practice Areas</span>
            <h2 className="serif-lg">Structured financial care without clutter.</h2>
          </div>

          <div className="grid-2">
            {accountingServices.map((service) => (
              <article key={service.slug} className="card">
                <span className="mono" style={{ fontSize: "0.76rem" }}>
                  {service.code} · {service.cadence}
                </span>
                <h3 className="serif-md">{service.title}</h3>
                <p>{service.summary}</p>
                <ul className="check-list">
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Who We Serve</span>
            <h2 className="serif-lg">Built for lean, thoughtful businesses.</h2>
          </div>

          <div className="grid-3">
            {clientProfiles.map((client) => (
              <article key={client.slug} className="card">
                <span className="mono" style={{ fontSize: "0.75rem" }}>
                  {client.fit}
                </span>
                <h3 className="serif-md">{client.title}</h3>
                <p>{client.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-navy">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Process</span>
            <h2 className="serif-lg">From first brief to a dependable monthly close.</h2>
          </div>

          <div className="grid-4">
            {onboardingSteps.map((step) => (
              <article key={step.step} className="card">
                <span className="mono" style={{ fontSize: "0.82rem" }}>
                  {step.step}
                </span>
                <h3 className="serif-md">{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
