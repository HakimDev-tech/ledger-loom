import type { Metadata } from "next";
import Link from "next/link";
import { onboardingSteps } from "@/lib/data";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Process",
  description:
    "Four-step bookkeeping onboarding from discovery brief to dependable monthly financial reporting.",
  alternates: { canonical: buildCanonicalUrl("/process") },
};

export default function ProcessPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Process</span>
          <h1 className="serif-xl">A calm, repeatable rhythm every single month.</h1>
          <p className="lede">
            Good accounting reduces decision fatigue through predictable close windows and clean
            documentation.
          </p>
        </div>

        <div className="grid-2">
          {onboardingSteps.map((step) => (
            <article key={step.step} className="card">
              <span className="mono" style={{ fontSize: "0.84rem" }}>
                STEP {step.step}
              </span>
              <h2 className="serif-md">{step.title}</h2>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link href="/contact" className="btn btn-navy">
            Start With a Discovery Brief
          </Link>
        </div>
      </div>
    </section>
  );
}
