import { getWorks } from "@/lib/microcms";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WorkCard from "@/components/WorkCard";

export const revalidate = 60;

export default async function WorksPage() {
  const works = await getWorks().catch(() => []);

  return (
    <>
      <Header />
      <main style={{ paddingTop: 80 }}>
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="mb-16">
            <p
              style={{ color: "var(--accent)", fontSize: "0.7rem", letterSpacing: "0.18em" }}
              className="uppercase tracking-widest mb-5"
            >
              Works
            </p>
            <h1
              style={{
                fontFamily: "Cormorant, serif",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 300,
                color: "var(--text)",
              }}
            >
              All Works
            </h1>
          </div>

          {works.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {works.map((work) => (
                <WorkCard key={work.id} work={work} />
              ))}
            </div>
          ) : (
            <p style={{ color: "var(--sub)", fontSize: "0.9rem" }}>作品情報はまもなく公開されます。</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
