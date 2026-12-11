"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/faq/", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="header">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <img src="/logo.png" alt="" width={56} height={56} />
          <span>Bark n&rsquo; Roll KC</span>
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? "✕" : "☰"}
        </button>
        <nav id="nav" className={`nav${open ? " open" : ""}`} aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <a className="btn btn-primary" href={site.bookingUrl}>Book now</a>
        </nav>
      </div>
    </header>
  );
}
