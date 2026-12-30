"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import MotionProvider from "../components/MotionProvider";
import { Star, Quote, ArrowRight, CheckCircle } from "lucide-react";
import { TESTIMONIALS } from "@/lib/testimonials";
import TechHeader from "../components/TechHeader";
import WhatsAppWidget from "../components/WhatsAppWidget";
import Footer from "../components/Footer";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function TestimonialsPage() {
  return (
    <MotionProvider>
      <div
        className="min-h-screen"
        style={{ background: "#080B16", color: "#F9FAFB" }}
      >
        <TechHeader />


        <main id="main">
        {/* ─── HERO ─────────────────────────────────────────────────── */}
        <section
          className="relative pt-24 pb-16 md:pt-32 md:pb-24 px-4 overflow-hidden"
          style={{ background: "linear-gradient(180deg, #080B16 0%, #0C0F1E 100%)" }}
        >
          <div className="dot-grid absolute inset-0 opacity-30 pointer-events-none" />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(ellipse, rgba(212,175,55,0.1) 0%, transparent 70%)",
            }}
          />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-semibold"
              style={{
                background: "rgba(212,175,55,0.08)",
                border: "1px solid rgba(212,175,55,0.2)",
                color: "#D4AF37",
              }}
            >
              <Star className="w-4 h-4" fill="#D4AF37" />
              Client Feedback
            </motion.div>

            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-7xl font-black mb-6 leading-tight"
            >
              What Our{" "}
              <span className="text-gold-gradient">Clients Say</span>
            </motion.h1>

            <motion.p
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
            >
              In their own words — published only with the client's approval.
            </motion.p>

          </div>
        </section>

        {/* ─── TESTIMONIALS ─────────────────────────────────────────── */}
        <section className="section-divider px-4 py-16">
          <div className="max-w-4xl mx-auto space-y-8">
            {TESTIMONIALS.map((t) => (
              <motion.figure
                key={t.company}
                {...fadeUp}
                transition={{ duration: 0.6 }}
                className="glass-card rounded-3xl p-6 sm:p-10 lg:p-14"
              >
                <Quote
                  className="w-14 h-14 mb-8 opacity-30"
                  style={{ color: "#D4AF37" }}
                  aria-hidden="true"
                />
                <blockquote className="text-xl lg:text-2xl text-gray-200 leading-relaxed mb-10 font-light italic">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="flex flex-wrap items-center justify-between gap-6">
                  <div>
                    <p className="font-bold text-white text-lg">{t.company}</p>
                    <p className="text-gray-400 text-sm">
                      {t.author} · {t.role}
                    </p>
                    <p className="text-sm mt-1" style={{ color: "#D4AF37" }}>
                      {t.service}
                    </p>
                  </div>
                  <Link
                    href="/portfolio/veriflow/"
                    className="btn-gold-outline px-6 py-3 rounded-full font-bold text-sm inline-flex items-center gap-2"
                  >
                    Read the case study <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </section>

        {/* ─── CTA ──────────────────────────────────────────────────── */}
        <section className="section-divider px-4 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-3xl p-12 lg:p-16 relative overflow-hidden"
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(212,175,55,0.06) 0%, transparent 70%)",
                }}
              />

              <div className="relative z-10">
                <h2 className="text-4xl lg:text-5xl font-black text-white mb-5 leading-tight">
                  Ready to become our next{" "}
                  <span className="text-gold-gradient">success story?</span>
                </h2>

                <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                  Tell us what is slowing your business down and we'll show you what we would build.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    href="/contact/"
                    className="btn-gold px-10 py-4 rounded-2xl font-bold text-lg flex items-center gap-2 transition-transform hover:scale-105"
                  >
                    Start Your Project <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/portfolio/"
                    className="btn-gold-outline px-10 py-4 rounded-2xl font-bold text-lg flex items-center gap-2 transition-transform hover:scale-105"
                  >
                    <CheckCircle className="w-5 h-5" /> View Our Work
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        </main>


        <Footer />
        <WhatsAppWidget />
      </div>
    </MotionProvider>
  );
}
