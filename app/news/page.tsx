import { getNews } from "@/lib/microcms";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const revalidate = 60;

export default async function NewsPage() {
  const news = await getNews().catch(() => []);

  return (
    <>
      <Header />
      <main style={{ paddingTop: 80 }}>
        <div className="max-w-3xl mx-auto px-6 py-20">
          <div className="mb-16">
            <p
              style={{ color: "var(--accent)", fontSize: "0.7rem", letterSpacing: "0.18em" }}
              className="uppercase tracking-widest mb-5"
            >
              News
            </p>
            <h1
              style={{
                fontFamily: "Cormorant, serif",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 300,
                color: "var(--text)",
              }}
            >
              News & Topics
            </h1>
          </div>

          {news.length > 0 ? (
            <ul>
              {news.map((item, i) => (
                <li
                  key={item.id}
                  style={{
                    borderTop: i === 0 ? "1px solid var(--border)" : undefined,
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <Link
                    href={`/news/${item.id}`}
                    className="group flex flex-col sm:flex-row sm:items-baseline gap-3 py-7 hover:opacity-70 transition-opacity"
                  >
                    <time
                      style={{ color: "var(--sub)", fontSize: "0.72rem", letterSpacing: "0.06em", minWidth: 100 }}
                    >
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
                    <span style={{ color: "var(--text)", fontSize: "0.9rem" }}>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: "var(--sub)", fontSize: "0.9rem" }}>ニュースはまもなく公開されます。</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
