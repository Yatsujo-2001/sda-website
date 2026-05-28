import Link from "next/link";
import type { Work } from "@/lib/microcms";

export default function WorkCard({ work }: { work: Work }) {
  return (
    <Link href={`/works/${work.id}`} className="group block">
      <div
        style={{ backgroundColor: "var(--bg-warm)", aspectRatio: "4/3", overflow: "hidden" }}
        className="w-full"
      >
        {work.thumbnail ? (
          <img
            src={work.thumbnail.url}
            alt={work.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full" style={{ backgroundColor: "var(--bg-warm)" }} />
        )}
      </div>
      <div className="pt-4 pb-1">
        {work.category && (
          <p style={{ color: "var(--sub)", fontSize: "0.7rem", letterSpacing: "0.12em" }} className="mb-1 uppercase tracking-widest">
            {work.category}
          </p>
        )}
        <h3
          style={{ fontFamily: "Cormorant, serif", fontSize: "1.15rem", color: "var(--text)" }}
          className="leading-snug"
        >
          {work.title}
        </h3>
      </div>
    </Link>
  );
}
