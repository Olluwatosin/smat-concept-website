import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, User, Tag } from "lucide-react";
import TechHeader from "../../components/TechHeader";
import WhatsAppWidget from "../../components/WhatsAppWidget";
import Footer from "../../components/Footer";
import Prose from "../../components/Prose";
import JsonLd from "../../components/JsonLd";
import { ARTICLES, getArticle, articleHref } from "@/lib/blog";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

/** Every article is known at build time, so all routes prerender as static. */
export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: articleHref(article.slug) },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: articleHref(article.slug),
      type: "article",
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      authors: [article.author],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
    },
  };
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#080B16] overflow-x-hidden">
      <TechHeader />

      <JsonLd
        data={[
          articleSchema(article),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog/" },
            { name: article.title, path: articleHref(article.slug) },
          ]),
        ]}
      />

      <main id="main">
        <article>
          {/* ── Header ─────────────────────────────────── */}
          <header className="relative pt-32 pb-12 px-6 overflow-hidden">
            <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
            <div
              className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[280px] rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(212,175,55,0.07) 0%, transparent 70%)",
              }}
            />

            <div className="relative max-w-3xl mx-auto">
              {/* Both children are inline-flex, so each needs its own row. */}
              <div className="mb-8">
                <Link
                  href="/blog/"
                  className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#D4AF37] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All articles
                </Link>
              </div>

              <div className="mb-5">
                <span className="section-badge">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  {article.category}
                </span>
              </div>

              {/* Full opacity on first paint — this is the LCP element. */}
              <h1 className="font-display text-[2.1rem] sm:text-5xl font-black text-white leading-[1.1] tracking-tight mb-6">
                {article.title}
              </h1>

              <p className="text-lg text-gray-400 leading-relaxed mb-8">
                {article.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-500 pb-8 section-divider">
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4" style={{ color: "#D4AF37" }} aria-hidden="true" />
                  {article.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" style={{ color: "#D4AF37" }} aria-hidden="true" />
                  <time dateTime={article.datePublished}>
                    {formatDate(article.datePublished)}
                  </time>
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" style={{ color: "#D4AF37" }} aria-hidden="true" />
                  {article.readTime} read
                </span>
              </div>
            </div>
          </header>

          {/* ── Body ───────────────────────────────────── */}
          <div className="px-6 pb-16">
            <div className="max-w-3xl mx-auto">
              <Prose content={article.body} />

              {article.dateModified !== article.datePublished && (
                <p className="text-xs text-gray-500 mt-12 pt-6 section-divider">
                  Last updated{" "}
                  <time dateTime={article.dateModified}>
                    {formatDate(article.dateModified)}
                  </time>
                  .
                </p>
              )}
            </div>
          </div>
        </article>

        {/* ── CTA ──────────────────────────────────────── */}
        <section className="px-6 pb-16">
          <div
            className="max-w-3xl mx-auto rounded-2xl p-8 text-center relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(212,175,55,0.12) 0%, rgba(212,175,55,0.03) 100%)",
              border: "1px solid rgba(212,175,55,0.25)",
            }}
          >
            <h2 className="font-display text-2xl font-black text-white mb-3">
              Working on something like this?
            </h2>
            <p className="text-gray-400 mb-6 max-w-md mx-auto text-sm leading-relaxed">
              We scope these projects for Nigerian businesses every week. The
              first conversation is free and there is no obligation.
            </p>
            <Link
              href="/contact/"
              className="btn-gold inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm"
            >
              Talk to us
            </Link>
          </div>
        </section>

        {/* ── Related ──────────────────────────────────── */}
        {related.length > 0 && (
          <section className="px-6 pb-24">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display text-xl font-black text-white mb-5">
                Keep reading
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={articleHref(item.slug)}
                    className="group rounded-2xl p-5 transition-all hover:border-[rgba(212,175,55,0.35)]"
                    style={{
                      background: "rgba(15,22,41,0.55)",
                      border: "1px solid rgba(212,175,55,0.1)",
                    }}
                  >
                    <p
                      className="text-[10px] font-bold uppercase tracking-widest mb-2"
                      style={{ color: "rgba(212,175,55,0.9)" }}
                    >
                      {item.category}
                    </p>
                    <p className="font-bold text-white leading-snug group-hover:text-[#D4AF37] transition-colors">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">{item.readTime} read</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
