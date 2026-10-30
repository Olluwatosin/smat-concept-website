"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import MotionProvider from "../components/MotionProvider";
import {
  BookOpen, Clock, ArrowRight, Search, Calendar, User,
  Leaf, CheckSquare, Home, Briefcase,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import TechHeader from "../components/TechHeader";
import WhatsAppWidget from "../components/WhatsAppWidget";
import Footer from "../components/Footer";
import BrandCover from "../components/BrandCover";
import { sortedArticles, articleHref } from "@/lib/blog";

const BLOG_ICON: Record<string, LucideIcon> = {
  "Smart Farming": Leaf,
  "Task Management": CheckSquare,
  "Home Automation": Home,
  Business: Briefcase,
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" });

/**
 * Article listing.
 *
 * Articles used to open in a modal on this page, so their body text never
 * appeared in any HTML document and Google could index only the headlines.
 * Each card now links to /blog/<slug>/, which is prerendered with full text
 * and BlogPosting structured data.
 */
export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const articles = useMemo(() => sortedArticles(), []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [articles, searchQuery]);

  const [featured, ...rest] = filtered;

  return (
    <MotionProvider>
      <div className="min-h-screen" style={{ background: "#080B16", color: "#F9FAFB" }}>
        <TechHeader />

        <main id="main">
          {/* ── HERO ──────────────────────────────────────── */}
          <section className="relative pt-32 pb-12 px-6 overflow-hidden">
            <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

            <div className="relative max-w-3xl mx-auto text-center">
              <div className="section-badge mx-auto mb-5">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                SMAT Insights
              </div>

              <h1 className="font-display text-[2.2rem] sm:text-5xl md:text-6xl font-black text-white leading-[1.05] tracking-tight mb-5">
                Practical notes from{" "}
                <span className="text-gold-gradient">the field</span>
              </h1>

              <p className="text-lg text-gray-400 leading-relaxed">
                What we have learned building and installing technology for
                Nigerian businesses — written for the people making the decision,
                not for other engineers.
              </p>

              <div className="relative mt-10 max-w-lg mx-auto">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="blog-search" className="sr-only">
                  Search articles
                </label>
                <input
                  id="blog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles…"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl text-white placeholder-gray-500 outline-none transition-all bg-[#0F1629] border border-[rgba(212,175,55,0.2)] focus:border-[rgba(212,175,55,0.6)]"
                />
              </div>
            </div>
          </section>

          {/* ── ARTICLES ──────────────────────────────────── */}
          <section className="px-6 pb-24">
            <div className="max-w-6xl mx-auto">
              {filtered.length === 0 ? (
                <p className="text-center text-gray-400 py-20">
                  No articles match “{searchQuery}”.{" "}
                  <button
                    onClick={() => setSearchQuery("")}
                    className="underline font-semibold"
                    style={{ color: "#D4AF37" }}
                  >
                    Clear search
                  </button>
                </p>
              ) : (
                <>
                  {/* Featured */}
                  {featured && (
                    <motion.article
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="mb-10"
                    >
                      <Link
                        href={articleHref(featured.slug)}
                        className="group grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden transition-all hover:border-[rgba(212,175,55,0.4)]"
                        style={{
                          background: "rgba(15,22,41,0.6)",
                          border: "1px solid rgba(212,175,55,0.15)",
                        }}
                      >
                        <div className="relative min-h-[240px] md:min-h-[320px]">
                          <BrandCover
                            title={featured.title}
                            icon={BLOG_ICON[featured.category]}
                            label={featured.category}
                            seed={featured.title.length}
                            className="absolute inset-0"
                          />
                        </div>

                        <div className="p-8 md:p-10 flex flex-col justify-center">
                          <p
                            className="text-[10px] font-bold uppercase tracking-widest mb-3"
                            style={{ color: "rgba(212,175,55,0.9)" }}
                          >
                            Featured · {featured.category}
                          </p>
                          <h2 className="font-display text-2xl md:text-3xl font-black text-white leading-tight mb-4 group-hover:text-[#D4AF37] transition-colors">
                            {featured.title}
                          </h2>
                          <p className="text-gray-400 leading-relaxed mb-6 text-sm">
                            {featured.excerpt}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-500 mb-6">
                            <span className="flex items-center gap-1.5">
                              <User className="w-3.5 h-3.5" aria-hidden="true" />
                              {featured.author}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                              <time dateTime={featured.datePublished}>
                                {formatDate(featured.datePublished)}
                              </time>
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                              {featured.readTime}
                            </span>
                          </div>
                          <span
                            className="inline-flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all"
                            style={{ color: "#D4AF37" }}
                          >
                            Read article <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    </motion.article>
                  )}

                  {/* Rest */}
                  <div className="grid md:grid-cols-3 gap-5">
                    {rest.map((article, i) => (
                      <motion.article
                        key={article.slug}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: i * 0.08 }}
                      >
                        <Link
                          href={articleHref(article.slug)}
                          className="group flex flex-col h-full rounded-2xl overflow-hidden transition-all hover:border-[rgba(212,175,55,0.4)]"
                          style={{
                            background: "rgba(15,22,41,0.55)",
                            border: "1px solid rgba(212,175,55,0.1)",
                          }}
                        >
                          <div className="relative h-40">
                            <BrandCover
                              title={article.title}
                              icon={BLOG_ICON[article.category]}
                              label={article.category}
                              seed={article.title.length}
                              className="absolute inset-0"
                            />
                          </div>

                          <div className="p-6 flex flex-col flex-1">
                            <p
                              className="text-[10px] font-bold uppercase tracking-widest mb-2"
                              style={{ color: "rgba(212,175,55,0.9)" }}
                            >
                              {article.category}
                            </p>
                            <h2 className="font-bold text-white leading-snug mb-3 group-hover:text-[#D4AF37] transition-colors">
                              {article.title}
                            </h2>
                            <p className="text-sm text-gray-400 leading-relaxed flex-1 mb-5">
                              {article.excerpt}
                            </p>
                            <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-white/[0.06]">
                              <time dateTime={article.datePublished}>
                                {formatDate(article.datePublished)}
                              </time>
                              <span className="flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                                {article.readTime}
                              </span>
                            </div>
                          </div>
                        </Link>
                      </motion.article>
                    ))}
                  </div>
                </>
              )}
            </div>
          </section>
        </main>

        <Footer />
        <WhatsAppWidget />
      </div>
    </MotionProvider>
  );
}
