import type { Metadata } from "next";
import Link from "next/link";
import { clientProfiles } from "@/lib/data";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Bookkeeping and financial reporting profiles for consultancies, small operating teams, and digital founders.",
  alternates: { canonical: buildCanonicalUrl("/clients") },
};

export default function ClientsPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Client Profiles</span>
          <h1 className="serif-xl">Financial structure tailored to how you operate.</h1>
          <p className="lede">
            A design consultancy tracks retainers differently than an operating team or a digital
            product company.
          </p>
        </div>

        <div className="grid-3">
          {clientProfiles.map((client) => (
            <article key={client.slug} className="card">
              <span className="mono" style={{ fontSize: "0.76rem" }}>
                {client.fit}
              </span>
              <h2 className="serif-md">{client.title}</h2>
              <p>{client.description}</p>
              <ul className="check-list">
                {client.needs.map((need) => (
                  <li key={need}>{need}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link href="/contact" className="btn btn-navy">
            Discuss Your Business Profile
          </Link>
        </div>
      </div>
    </section>
  );
}
