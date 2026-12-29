"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

const navItems = [
  { href: "/services", label: "Services" },
  { href: "/clients", label: "Clients" },
  { href: "/process", label: "Process" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} home`}>
          <span className="brand-mark" aria-hidden="true">L</span>
          <span className="brand-text">
            <strong>Ledger &amp; Loom</strong>
            <span>Bookkeeping &amp; Advisory</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="btn btn-navy btn-sm header-cta">
          Book Discovery Call
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-nav ${open ? "is-open" : ""}`}>
        <div className="container mobile-nav-links">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-navy btn-sm" onClick={() => setOpen(false)}>
            Book Discovery Call
          </Link>
        </div>
      </div>
    </header>
  );
}
