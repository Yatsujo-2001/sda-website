import { getWork, getWorks } from "@/lib/microcms";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";

export const revalidate = 60;

export async function generateStaticParams() {
  const works = await getWorks().catch(() => []);
  return works.map((w) => ({ id: w.id }));
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const work = await getWork(id).catch(() => null);
  if (!work) notFound();

  const meta: { label: string; value: string | undefined }[] = [
    { label: "Category", value: work.category },
    { label: "Location", value: work.location },
    { label: "Area", value: work.area },
    { label: "Duration", value: work.duration },
    { label: "Year", value: work.year },
  ];

  return (
    <>
      <Header />
      <main style={{ paddingTop: 80 }}>
        {/* Hero image */}
        {work.thumbnail && (
          <div style={{ width: "100%", maxHeight: "70vh", overflow: "hidden" }}>
            <img
              src={work.thumbnail.url}
              alt={work.title}
              style={{ width: "100%", height: "70vh", objectFit: "cover" }}
            />
          </div>
        )}

        <div className="max-w-4xl mx-auto px-6 py-20">
          {/* Back */}
          <Link
            href="/works"
            style={{ color: "var(--sub)", fontSize: "0.72rem", letterSpacing: "0.12em" }}
            className="uppercase hover:opacity-60 transition-opacity"
          >
            ← Works
          </Link>

          <div className="mt-10 mb-14">
            {work.category && (
              <p
                style={{ color: "var(--accent)", fontSize: "0.7rem", letterSpacing: "0.16em" }}
                className="uppercase mb-4"
              >
                {work.category}
              </p>
            )}
            <h1
              style={{
                fontFamily: "Cormorant, serif",
                fontSize: "clamp(2rem, 5vw, 3.2rem)",
                fontWeight: 300,
                color: "var(--text)",
              }}
            >
              {work.title}
            </h1>
          </div>

          {/* Meta */}
          <div
            style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
            className="py-8 mb-14"
          >
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-8">
              {meta.filter((m) => m.value).map((m) => (
                <div key={m.label}>
                  <dt style={{ color: "var(--sub)", fontSize: "0.65rem", letterSpacing: "0.12em" }} className="uppercase mb-1">
                    {m.label}
                  </dt>
                  <dd style={{ color: "var(--text)", fontSize: "0.88rem" }}>{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Description */}
          {work.description && (
            <p style={{ color: "var(--sub)", lineHeight: 2.2, fontSize: "0.92rem", whiteSpace: "pre-wrap" }}>
              {work.description}
            </p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
