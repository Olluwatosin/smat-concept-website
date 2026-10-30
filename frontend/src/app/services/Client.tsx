"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import MotionProvider from "../components/MotionProvider";
import { ArrowRight, CheckCircle, MessageCircle, Sparkles } from "lucide-react";
import TechHeader from "../components/TechHeader";
import WhatsAppWidget from "../components/WhatsAppWidget";
import Footer from "../components/Footer";
import { SERVICES, serviceHref } from "@/lib/services";
import { whatsappLink } from "@/lib/company";
import { track } from "@/lib/analytics";

const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function ServicesHub() {
  const featured = SERVICES.filter((s) => s.featured);
  const rest = SERVICES.filter((s) => !s.featured);

  return (
    <MotionProvider>
      <div className="min-h-screen bg-[#080B16] overflow-x-hidden">
        <TechHeader />

        <main id="main">
          {/* ── HERO ──────────────────────────────────────── */}
          <section className="relative pt-32 pb-16 px-6 overflow-hidden">
            <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
            <div
              className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[320px] rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(212,175,55,0.08) 0%, transparent 70%)",
              }}
            />

            <div className="relative max-w-4xl mx-auto text-center">
              <div className="section-badge mx-auto mb-6">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Eleven Specialist Divisions
              </div>

              {/* Rendered at full opacity — this is the LCP element. */}
              <h1 className="font-display text-[2.4rem] sm:text-6xl md:text-7xl font-black text-white leading-[1.02] tracking-tight mb-6">
                Everything We Build,{" "}
                <span className="text-gold-gradient">In One Place</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
                Software, hardware and the people to run both. Each division works
                on its own or as part of a larger system — most of our clients
                start with one and grow into two or three.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
                <Link
                  href="/contact/"
                  className="btn-gold px-8 py-3.5 rounded-full font-bold inline-flex items-center justify-center gap-2 transition-transform hover:scale-105"
                >
                  Start a Project <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/pricing/"
                  className="btn-gold-outline px-8 py-3.5 rounded-full font-bold inline-flex items-center justify-center gap-2 transition-transform hover:scale-105"
                >
                  See Pricing
                </Link>
              </div>
            </div>
          </section>

          {/* ── FLAGSHIP DIVISIONS ────────────────────────── */}
          <section className="py-16 px-6 section-divider">
            <div className="max-w-7xl mx-auto">
              <motion.div {...fadeUp} className="mb-10 max-w-2xl">
                <div className="section-badge mb-4">Flagship Divisions</div>
                <h2 className="font-display text-3xl md:text-4xl font-black text-white leading-tight">
                  Where most of our work{" "}
                  <span className="text-gold-gradient">starts</span>
                </h2>
              </motion.div>

              <div className="grid lg:grid-cols-2 gap-5">
                {featured.map((service, i) => {
                  const Icon = service.icon;
                  return (
                    <motion.article
                      key={service.slug}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.08 }}
                      className="card-border-light relative group overflow-hidden"
                    >
                      <Link href={serviceHref(service.slug)} className="absolute inset-0 z-10">
                        <span className="sr-only">{service.name}</span>
                      </Link>

                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                        style={{
                          background: "rgba(212,175,55,0.1)",
                          border: "1px solid rgba(212,175,55,0.25)",
                        }}
                      >
                        <Icon className="w-6 h-6" style={{ color: "#D4AF37" }} aria-hidden="true" />
                      </div>

                      <h3 className="font-display text-2xl font-black text-white mb-2">
                        {service.name}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-5">
                        {service.description}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {service.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                            <CheckCircle
                              className="w-3.5 h-3.5 flex-shrink-0"
                              style={{ color: "#D4AF37" }}
                              aria-hidden="true"
                            />
                            {f}
                          </li>
                        ))}
                      </ul>

                      <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                        <span className="text-xs text-gray-500">
                          From {naira(service.basePrice)}
                        </span>
                        <span
                          className="inline-flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all"
                          style={{ color: "#D4AF37" }}
                        >
                          Explore <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ── ALL DIVISIONS ─────────────────────────────── */}
          <section className="py-16 px-6 section-divider" style={{ background: "rgba(10,13,29,0.6)" }}>
            <div className="max-w-7xl mx-auto">
              <motion.div {...fadeUp} className="mb-10 max-w-2xl">
                <div className="section-badge mb-4">The Full Range</div>
                <h2 className="font-display text-3xl md:text-4xl font-black text-white leading-tight">
                  Nine more divisions,{" "}
                  <span className="text-gold-gradient">one integrated team</span>
                </h2>
                <p className="text-gray-400 mt-3">
                  Prices shown are starting points for the smallest engagement in
                  each division. Every project is quoted on its actual scope.
                </p>
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {rest.map((service, i) => {
                  const Icon = service.icon;
                  return (
                    <motion.article
                      key={service.slug}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                      className="relative group rounded-2xl p-6 flex flex-col transition-all duration-300 hover:border-[rgba(212,175,55,0.35)]"
                      style={{
                        background: "rgba(15,22,41,0.55)",
                        border: "1px solid rgba(212,175,55,0.1)",
                      }}
                    >
                      <Link href={serviceHref(service.slug)} className="absolute inset-0 z-10">
                        <span className="sr-only">{service.name}</span>
                      </Link>

                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                        style={{
                          background: "rgba(212,175,55,0.08)",
                          border: "1px solid rgba(212,175,55,0.18)",
                        }}
                      >
                        <Icon className="w-5 h-5" style={{ color: "#D4AF37" }} aria-hidden="true" />
                      </div>

                      <h3 className="font-display text-lg font-black text-white mb-1 leading-tight">
                        {service.name}
                      </h3>
                      <p className="text-xs font-medium text-gray-500 mb-3">
                        {service.tagline}
                      </p>
                      <p className="text-sm text-gray-400 leading-relaxed flex-1 mb-5">
                        {service.description}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                        <span className="text-xs text-gray-500">
                          From {naira(service.basePrice)}
                        </span>
                        <span
                          className="inline-flex items-center gap-1.5 text-xs font-bold group-hover:gap-2.5 transition-all"
                          style={{ color: "#D4AF37" }}
                        >
                          Explore <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ── CTA ───────────────────────────────────────── */}
          <section className="py-20 px-6">
            <motion.div
              {...fadeUp}
              className="max-w-3xl mx-auto relative rounded-3xl overflow-hidden text-center"
              style={{
                background:
                  "linear-gradient(135deg, rgba(212,175,55,0.14) 0%, rgba(212,175,55,0.04) 100%)",
                border: "1px solid rgba(212,175,55,0.28)",
              }}
            >
              <div className="absolute inset-0 dot-grid opacity-25" aria-hidden="true" />
              <div className="relative z-10 p-8 sm:p-12">
                <h2 className="font-display text-3xl sm:text-4xl font-black text-white mb-4">
                  Not sure which one you need?
                </h2>
                <p className="text-gray-400 mb-8 max-w-lg mx-auto leading-relaxed">
                  Most projects touch more than one division. Tell us the problem
                  and we will tell you what it actually takes — the first
                  consultation costs nothing.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/contact/"
                    className="btn-gold px-8 py-3.5 rounded-full font-bold inline-flex items-center justify-center gap-2"
                  >
                    Talk to an Engineer <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("WhatsApp Clicked", { location: "services hub" })}
                    className="btn-gold-outline px-8 py-3.5 rounded-full font-bold inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Us
                  </a>
                </div>
              </div>
            </motion.div>
          </section>
        </main>

        <Footer />
        <WhatsAppWidget />
      </div>
    </MotionProvider>
  );
}
