import Link from "next/link";

const navLinks = [
  { label: "Concept", href: "/#concept" },
  { label: "Works", href: "/works" },
  { label: "News", href: "/news" },
  { label: "About", href: "/#about" },
  { label: "Recruit", href: "/#recruit" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer
      style={{ borderTop: "1px solid var(--border)", backgroundColor: "var(--bg-warm)" }}
      className="mt-auto"
    >
      <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center justify-between gap-8">
        <Link href="/">
          <img src="/logo.png" alt="sDA" style={{ height: 64 }} />
        </Link>
        <nav className="flex flex-wrap justify-center gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              style={{ color: "var(--sub)", fontSize: "0.75rem", letterSpacing: "0.1em" }}
              className="hover:opacity-60 transition-opacity uppercase tracking-widest"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <p style={{ color: "var(--sub)", fontSize: "0.7rem" }}>
          © {new Date().getFullYear()} State Design Associates
        </p>
      </div>
    </footer>
  );
}
