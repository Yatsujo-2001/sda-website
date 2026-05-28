import { getNewsItem, getNews } from "@/lib/microcms";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";

export const revalidate = 60;

export async function generateStaticParams() {
  const news = await getNews().catch(() => []);
  return news.map((n) => ({ id: n.id }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await getNewsItem(id).catch(() => null);
  if (!item) notFound();

  return (
    <>
      <Header />
      <main style={{ paddingTop: 80 }}>
        <div className="max-w-3xl mx-auto px-6 py-20">
          <Link
            href="/news"
            style={{ color: "var(--sub)", fontSize: "0.72rem", letterSpacing: "0.12em" }}
            className="uppercase hover:opacity-60 transition-opacity"
          >
            ← News
          </Link>

          <div className="mt-10 mb-12">
            <div className="flex items-center gap-4 mb-6">
              <time style={{ color: "var(--sub)", fontSize: "0.75rem" }}>
                {new Date(item.publishedAt).toLocaleDateString("ja-JP")}
              </time>
              {item.category && (
                <span
                  style={{
                    color: "var(--accent)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.1em",
                    border: "1px solid var(--accent)",
                    padding: "2px 8px",
                  }}
                  className="uppercase"
                >
                  {item.category}
                </span>
              )}
            </div>
            <h1
              style={{
                fontFamily: "Cormorant, serif",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 300,
                color: "var(--text)",
                lineHeight: 1.4,
              }}
            >
              {item.title}
            </h1>
          </div>

          <div
            style={{ borderTop: "1px solid var(--border)", paddingTop: "3rem" }}
          >
            {item.body && (
              <div
                className="rich-text"
                style={{ color: "var(--sub)", lineHeight: 2.1, fontSize: "0.92rem" }}
                dangerouslySetInnerHTML={{ __html: item.body }}
              />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
