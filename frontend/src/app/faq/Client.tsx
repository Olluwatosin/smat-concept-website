"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MotionProvider from "../components/MotionProvider";
import { ChevronDown, MessageCircle, ArrowRight } from "lucide-react";
import TechHeader from "../components/TechHeader";
import WhatsAppWidget from "../components/WhatsAppWidget";
import Footer from "../components/Footer";
import Link from "next/link";
import { faqs } from "@/lib/faq";

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/[0.06] last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
      >
        <span className={`font-semibold text-sm leading-relaxed transition-colors ${open ? "text-white" : "text-gray-300 group-hover:text-white"}`}>
          {q}
        </span>
        <ChevronDown
          className={`w-4 h-4 flex-shrink-0 mt-0.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          style={{ color: open ? "#D4AF37" : "#6B7280" }}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-gray-400 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  return (
    <MotionProvider>
      <div className="min-h-screen bg-[#080B16]">
        <TechHeader />


        <main id="main">
        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-25" />
          <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="section-badge mx-auto mb-6"
            >
              Frequently Asked Questions
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl font-black text-white mb-6 leading-tight"
            >
              Everything You Need
              {" "}<span className="block text-gold-gradient mt-1">to Know</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-gray-400 text-lg max-w-2xl mx-auto"
            >
              Answers to the most common questions about working with SMAT Concept.
              Can&apos;t find what you&apos;re looking for? Just ask us directly.
            </motion.p>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="pb-24">
          <div className="max-w-3xl mx-auto px-6">
            <div className="space-y-12">
              {faqs.map((section, i) => (
                <motion.div
                  key={section.category}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                >
                  <h2 className="font-display text-lg font-bold mb-4" style={{ color: "#D4AF37" }}>
                    {section.category}
                  </h2>
                  <div className="glass-card rounded-2xl px-6 overflow-hidden">
                    {section.items.map((item) => (
                      <FAQItem key={item.q} q={item.q} a={item.a} />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 text-center glass-card rounded-2xl p-10"
              style={{ border: "1px solid rgba(212,175,55,0.2)" }}
            >
              <h3 className="font-display text-2xl font-black text-white mb-3">Still have questions?</h3>
              <p className="text-gray-400 mb-7 text-sm">Our team typically responds within a few hours.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-gold px-7 py-3 rounded-full font-bold inline-flex items-center gap-2">
                  Send a Message <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="https://wa.me/2348101235007" target="_blank" rel="noopener noreferrer" className="btn-gold-outline px-7 py-3 rounded-full font-bold inline-flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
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
