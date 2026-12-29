import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <strong style={{ fontFamily: "var(--font-serif), serif", fontSize: "1.4rem", display: "block", marginBottom: 8, color: "#fff" }}>
              Ledger &amp; Loom
            </strong>
            <p style={{ fontSize: "0.9rem", color: "#cbd5e1", maxWidth: "34ch" }}>
              Calm, structured bookkeeping and monthly owner reporting concept by HK Labs.
            </p>
          </div>
          <div className="footer-col">
            <h3>Services</h3>
            <ul>
              <li><Link href="/services#bookkeeping">Bookkeeping</Link></li>
              <li><Link href="/services#financial-reporting">Financial Reporting</Link></li>
              <li><Link href="/services#tax-preparation">Tax-Prep Coordination</Link></li>
              <li><Link href="/services#payroll-support">Payroll Support</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Firm</h3>
            <ul>
              <li><Link href="/clients">Clients</Link></li>
              <li><Link href="/process">Process</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Disclosure</h3>
            <ul>
              <li style={{ fontSize: "0.86rem", color: "#94a3b8" }}>Fictional concept site</li>
              <li style={{ fontSize: "0.86rem", color: "#94a3b8" }}>No licensed tax/CPA claim</li>
              <li style={{ fontSize: "0.86rem", color: "#94a3b8" }}>Local-only enquiry form</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{SITE_NAME} — Concept website by HK Labs</span>
          <a href="https://hk-labs.vercel.app">hk-labs.vercel.app</a>
        </div>
      </div>
    </footer>
  );
}
