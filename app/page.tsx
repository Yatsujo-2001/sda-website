import { getWorks, getNews } from "@/lib/microcms";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WorkCard from "@/components/WorkCard";
import ContactForm from "@/components/ContactForm";
import Link from "next/link";

export const revalidate = 60;

export default async function Home() {
  const [works, news] = await Promise.all([
    getWorks(6).catch(() => []),
    getNews(4).catch(() => []),
  ]);

  return (
    <>
      <Header />
      <main style={{ paddingTop: 80 }}>
        {/* Hero */}
        <section
          style={{ backgroundColor: "var(--bg-warm)", minHeight: "92vh" }}
          className="flex items-center justify-center px-6"
        >
          <div className="text-center">
            <p
              style={{ color: "var(--sub)", fontSize: "0.72rem", letterSpacing: "0.2em" }}
              className="uppercase tracking-widest mb-8"
            >
              Tokyo interior design studio.
            </p>
            <h1
              style={{
                fontFamily: "Cormorant, serif",
                fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
                fontWeight: 300,
                color: "var(--text)",
                lineHeight: 1.35,
                letterSpacing: "0.02em",
              }}
            >
              空間の状態を、<br />
              やわらかく設計する。
            </h1>
            <div
              style={{ width: 40, height: 1, backgroundColor: "var(--accent)", margin: "3rem auto" }}
            />
            <Link
              href="/works"
              style={{
                color: "var(--sub)",
                fontSize: "0.72rem",
                letterSpacing: "0.18em",
                borderBottom: "1px solid var(--border)",
                paddingBottom: 2,
              }}
              className="hover:opacity-60 transition-opacity uppercase"
            >
              View Works
            </Link>
          </div>
        </section>

        {/* Concept */}
        <section id="concept" className="px-6 py-28 max-w-3xl mx-auto">
          <p
            style={{ color: "var(--accent)", fontSize: "0.7rem", letterSpacing: "0.18em" }}
            className="uppercase tracking-widest mb-6"
          >
            Concept
          </p>
          <h2
            style={{
              fontFamily: "Cormorant, serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 300,
              color: "var(--text)",
              marginBottom: "2rem",
            }}
          >
            わたしたちが大切にしていること
          </h2>
          <div
            style={{ width: 36, height: 1, backgroundColor: "var(--border)", marginBottom: "2.5rem" }}
          />
          <p style={{ color: "var(--sub)", lineHeight: 2.1, fontSize: "0.92rem" }} className="mb-6">
            sDAは、東京を拠点とするインテリアデザインスタジオです。住宅、商業施設、オフィスなど、あらゆる空間に対して「状態」という視点でデザインを行います。
          </p>
          <p style={{ color: "var(--sub)", lineHeight: 2.1, fontSize: "0.92rem" }} className="mb-6">
            空間には、温度や光、素材の手触り、静けさ、流れ——見えないけれど確かに感じられるものがあります。わたしたちはそれらを丁寧に拾い上げ、使う人の日常に溶け込む場所をつくります。
          </p>
          <p style={{ color: "var(--sub)", lineHeight: 2.1, fontSize: "0.92rem" }}>
            余白を大切に。細部に誠実に。
          </p>
        </section>

        {/* Works */}
        <section
          id="works"
          style={{ backgroundColor: "var(--bg-warm)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
          className="px-6 py-28"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-14">
              <div>
                <p
                  style={{ color: "var(--accent)", fontSize: "0.7rem", letterSpacing: "0.18em" }}
                  className="uppercase tracking-widest mb-4"
                >
                  Works
                </p>
                <h2
                  style={{
                    fontFamily: "Cormorant, serif",
                    fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                    fontWeight: 300,
                    color: "var(--text)",
                  }}
                >
                  Selected Works
                </h2>
              </div>
              <Link
                href="/works"
                style={{
                  color: "var(--sub)",
                  fontSize: "0.7rem",
                  letterSpacing: "0.14em",
                  borderBottom: "1px solid var(--border)",
                  paddingBottom: 2,
                }}
                className="hover:opacity-60 transition-opacity uppercase hidden md:block"
              >
                View All
              </Link>
            </div>
            {works.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
                {works.map((work) => (
                  <WorkCard key={work.id} work={work} />
                ))}
              </div>
            ) : (
              <p style={{ color: "var(--sub)", fontSize: "0.9rem" }}>作品情報はまもなく公開されます。</p>
            )}
            <div className="mt-14 text-center md:hidden">
              <Link
                href="/works"
                style={{
                  color: "var(--sub)",
                  fontSize: "0.7rem",
                  letterSpacing: "0.14em",
                  borderBottom: "1px solid var(--border)",
                  paddingBottom: 2,
                }}
                className="uppercase"
              >
                View All Works
              </Link>
            </div>
          </div>
        </section>

        {/* News */}
        <section id="news" className="px-6 py-28 max-w-3xl mx-auto">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p
                style={{ color: "var(--accent)", fontSize: "0.7rem", letterSpacing: "0.18em" }}
                className="uppercase tracking-widest mb-5"
              >
                News
              </p>
              <h2
                style={{
                  fontFamily: "Cormorant, serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                  fontWeight: 300,
                  color: "var(--text)",
                }}
              >
                News & Topics
              </h2>
            </div>
            <Link
              href="/news"
              style={{
                color: "var(--sub)",
                fontSize: "0.7rem",
                letterSpacing: "0.14em",
                borderBottom: "1px solid var(--border)",
                paddingBottom: 2,
              }}
              className="hover:opacity-60 transition-opacity uppercase hidden sm:block"
            >
              View All
            </Link>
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
                    className="flex flex-col sm:flex-row sm:items-baseline gap-3 py-6 hover:opacity-70 transition-opacity"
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
                          whiteSpace: "nowrap",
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

          <div className="mt-10 sm:hidden">
            <Link
              href="/news"
              style={{
                color: "var(--sub)",
                fontSize: "0.7rem",
                letterSpacing: "0.14em",
                borderBottom: "1px solid var(--border)",
                paddingBottom: 2,
              }}
              className="uppercase"
            >
              View All News
            </Link>
          </div>
        </section>

        {/* About */}
        <section id="about" className="px-6 py-28 max-w-3xl mx-auto">
          <p
            style={{ color: "var(--accent)", fontSize: "0.7rem", letterSpacing: "0.18em" }}
            className="uppercase tracking-widest mb-6"
          >
            About
          </p>
          <h2
            style={{
              fontFamily: "Cormorant, serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 300,
              color: "var(--text)",
              marginBottom: "2rem",
            }}
          >
            State Design Associates
          </h2>
          <div
            style={{ width: 36, height: 1, backgroundColor: "var(--border)", marginBottom: "2.5rem" }}
          />
          <p style={{ color: "var(--sub)", lineHeight: 2.1, fontSize: "0.92rem" }} className="mb-6">
            State Design Associates（sDA）は、2018年に東京で設立されたインテリアデザインスタジオです。住宅・商業・ホスピタリティなど幅広い領域において、空間の「状態」をデザインします。
          </p>
          <p style={{ color: "var(--sub)", lineHeight: 2.1, fontSize: "0.92rem" }} className="mb-6">
            プロジェクトごとにクライアントと深く対話し、その場所が持つ固有の文脈や記憶を丁寧に読み解きながら、長く使われる空間をつくることを信条としています。
          </p>
          <p style={{ color: "var(--sub)", lineHeight: 2.1, fontSize: "0.92rem" }}>
            東京都港区に拠点を置き、国内外のプロジェクトに取り組んでいます。
          </p>
        </section>

        {/* Recruit */}
        <section
          id="recruit"
          style={{ backgroundColor: "var(--bg-warm)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
          className="px-6 py-28"
        >
          <div className="max-w-3xl mx-auto">
            <p
              style={{ color: "var(--accent)", fontSize: "0.7rem", letterSpacing: "0.18em" }}
              className="uppercase tracking-widest mb-6"
            >
              Recruit
            </p>
            <h2
              style={{
                fontFamily: "Cormorant, serif",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 300,
                color: "var(--text)",
                marginBottom: "2rem",
              }}
            >
              採用情報
            </h2>
            <div
              style={{ width: 36, height: 1, backgroundColor: "var(--border)", marginBottom: "2.5rem" }}
            />
            <p style={{ color: "var(--sub)", lineHeight: 2.1, fontSize: "0.92rem" }} className="mb-8">
              sDAでは、空間に真摯に向き合えるデザイナーを随時募集しています。
              経験・未経験問わず、熱意のある方のご応募をお待ちしています。
            </p>
            <div
              style={{ borderTop: "1px solid var(--border)", paddingTop: "2rem" }}
            >
              <dl className="space-y-4">
                {[
                  ["募集職種", "インテリアデザイナー（正社員・アルバイト）"],
                  ["勤務地", "東京都港区（リモート相談可）"],
                  ["応募方法", "下記Contactフォームよりポートフォリオをお送りください"],
                ].map(([dt, dd]) => (
                  <div key={dt} className="flex flex-col sm:flex-row sm:gap-8">
                    <dt style={{ color: "var(--sub)", fontSize: "0.75rem", letterSpacing: "0.08em", minWidth: 120 }} className="font-medium">
                      {dt}
                    </dt>
                    <dd style={{ color: "var(--text)", fontSize: "0.88rem" }}>{dd}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-6 py-28 max-w-2xl mx-auto">
          <p
            style={{ color: "var(--accent)", fontSize: "0.7rem", letterSpacing: "0.18em" }}
            className="uppercase tracking-widest mb-6"
          >
            Contact
          </p>
          <h2
            style={{
              fontFamily: "Cormorant, serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 300,
              color: "var(--text)",
              marginBottom: "2rem",
            }}
          >
            お問い合わせ
          </h2>
          <div
            style={{ width: 36, height: 1, backgroundColor: "var(--border)", marginBottom: "2.5rem" }}
          />
          <ContactForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
