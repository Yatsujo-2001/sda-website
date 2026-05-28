"use client";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Concept", href: "/#concept" },
  { label: "Works", href: "/works" },
  { label: "News", href: "/news" },
  { label: "About", href: "/#about" },
  { label: "Recruit", href: "/#recruit" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--bg)" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <img src="/logo.png" alt="sDA" style={{ height: 64 }} />
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              style={{ color: "var(--sub)", fontSize: "0.8rem", letterSpacing: "0.1em" }}
              className="hover:opacity-60 transition-opacity tracking-widest uppercase"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          <span style={{ color: "var(--sub)", fontSize: "0.8rem", letterSpacing: "0.1em" }}>
            {open ? "CLOSE" : "MENU"}
          </span>
        </button>
      </div>
      {open && (
        <div
          style={{ backgroundColor: "var(--bg)", borderTop: "1px solid var(--border)" }}
          className="md:hidden px-6 py-6 flex flex-col gap-5"
        >
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ color: "var(--sub)", fontSize: "0.8rem", letterSpacing: "0.12em" }}
              className="uppercase tracking-widest"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
