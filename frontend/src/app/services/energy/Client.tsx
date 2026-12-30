"use client";

import { motion } from "framer-motion";
import MotionProvider from "../../components/MotionProvider";
import { Zap, Check, ArrowRight, MessageCircle, DollarSign, Leaf, ShieldCheck } from "lucide-react";
import TechHeader from "../../components/TechHeader";
import WhatsAppWidget from "../../components/WhatsAppWidget";
import Footer from "../../components/Footer";
import Link from "next/link";
import { COMPANY } from "@/lib/company";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55 },
};

const features = [
  "Solar panel installation & commissioning",
  "Lithium & deep-cycle battery storage systems",
  "Smart inverter selection, setup & optimisation",
  "Real-time energy monitoring & analytics",
  "Automatic Transfer Switch (ATS) for generators",
  "Intelligent load management & prioritisation",
  "Quarterly maintenance plans & remote diagnostics",
  "ROI analysis & payback period projections",
];

const steps = [
  { num: "01", title: "Energy Assessment", desc: "We audit your current consumption, analyse your load profile, and identify the optimal renewable energy configuration for your site." },
  { num: "02", title: "System Design", desc: "Engineered solar array layouts, battery sizing, inverter specifications, and ATS wiring diagrams — all signed off before installation begins." },
  { num: "03", title: "Installation", desc: "Our engineers install panels, cabling, battery banks, and inverters safely and neatly." },
  { num: "04", title: "Commission & Monitor", desc: "System is tested under full load, your monitoring dashboard is activated, and we schedule the first quarterly maintenance visit." },
];

const benefits = [
  { icon: DollarSign, title: "Lower Energy Costs", desc: "Use less generator fuel and grid power. We estimate your savings and payback period from your actual load before you commit." },
  { icon: ShieldCheck, title: "Power Reliability", desc: "Automatic switching and battery backup help your operations continue during grid outages." },
  { icon: Leaf, title: "Sustainable & Clean", desc: "Reduce your carbon footprint significantly." },
];

export default function EnergyPage() {
  return (
    <MotionProvider>
      <div className="min-h-screen" style={{ backgroundColor: "#080B16", color: "#F9FAFB" }}>
        <TechHeader />


        <main id="main">
        {/* HERO */}
        <section className="relative pt-20 lg:pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-60" />
          <div className="absolute inset-0 section-ambient" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(8,11,22,0.7) 0%, rgba(8,11,22,0.95) 100%)" }} />
          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-20">
            <motion.div {...fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 glass-card" style={{ border: "1px solid rgba(212,175,55,0.3)" }}>
              <Zap size={16} style={{ color: "#D4AF37" }} />
              <span className="text-sm font-medium" style={{ color: "#D4AF37" }}>Energy Solutions</span>
            </motion.div>
            <motion.h1 {...fadeUp} transition={{ delay: 0.1, duration: 0.55 }} className="text-2xl sm:text-4xl md:text-6xl font-bold mb-4 leading-tight">
              <span className="text-gold-gradient">Reliable, Sustainable</span>
              {" "}<br /><span className="text-white">Power for Africa</span>
            </motion.h1>
            <motion.p {...fadeUp} transition={{ delay: 0.2, duration: 0.55 }} className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              We engineer and install solar, battery, and smart inverter systems that keep your home or business powered — independent of an unreliable grid.
            </motion.p>
            <motion.div {...fadeUp} transition={{ delay: 0.3, duration: 0.55 }} className="flex flex-wrap justify-center gap-4">
              <Link href="/contact/?service=energy" className="btn-gold px-7 py-3 rounded-lg font-semibold flex items-center gap-2">
                Get a Quote <ArrowRight size={16} />
              </Link>
              <a href="https://wa.me/2348101235007" target="_blank" rel="noopener noreferrer" className="btn-gold-outline px-7 py-3 rounded-lg font-semibold flex items-center gap-2">
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </motion.div>
          </div>
        </section>

        {/* OVERVIEW */}
        <section className="section-divider py-16 max-w-5xl mx-auto px-6">
          <motion.h2 {...fadeUp} className="text-3xl font-bold mb-6 text-gold-gradient">What Is This Service?</motion.h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-300 leading-relaxed">
            <motion.p {...fadeUp} transition={{ delay: 0.1 }}>
              SMAT Concept's Energy Solutions team delivers complete renewable energy systems tailored to the Nigerian power reality. From rooftop solar arrays and lithium battery banks to smart inverters and ATS generator handover systems, we engineer every installation for maximum uptime, minimum cost, and long-term reliability. We don't just sell hardware — we design and own the outcome.
            </motion.p>
            <motion.p {...fadeUp} transition={{ delay: 0.2 }}>
              Our solutions serve residential homes, commercial offices, factory floors, hospitals, schools, and off-grid communities. Whether you want to eliminate diesel generator dependency, reduce DISCO electricity bills, or go fully off-grid, we have the technical expertise to deliver it at competitive prices with a clear ROI timeline.
            </motion.p>
          </div>
        </section>

        {/* WHAT'S INCLUDED */}
        <section className="section-divider py-16" style={{ backgroundColor: "#0C0F1E" }}>
          <div className="max-w-5xl mx-auto px-6">
            <motion.h2 {...fadeUp} className="text-3xl font-bold mb-10 text-gold-gradient">What's Included</motion.h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.06 }} className="flex items-start gap-3 glass-card glass-card-hover rounded-xl p-4">
                  <Check size={18} className="mt-0.5 shrink-0" style={{ color: "#D4AF37" }} />
                  <span className="text-gray-200">{f}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section-divider py-16 max-w-5xl mx-auto px-6">
          <motion.h2 {...fadeUp} className="text-3xl font-bold mb-10 text-gold-gradient">How It Works</motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl p-6">
                <div className="text-3xl font-black mb-3" style={{ color: "#D4AF37" }}>{s.num}</div>
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* KEY BENEFITS */}
        <section className="section-divider py-16" style={{ backgroundColor: "#0C0F1E" }}>
          <div className="max-w-5xl mx-auto px-6">
            <motion.h2 {...fadeUp} className="text-3xl font-bold mb-10 text-gold-gradient">Key Benefits</motion.h2>
            <div className="grid md:grid-cols-3 gap-6">
              {benefits.map((b, i) => (
                <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="glass-card glass-card-hover rounded-2xl p-6 text-center">
                  <b.icon size={36} className="mx-auto mb-4" style={{ color: "#D4AF37" }} />
                  <h3 className="font-bold text-white text-lg mb-2">{b.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{b.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA STRIP */}
        <section className="section-divider py-16 max-w-5xl mx-auto px-6 text-center">
          <motion.h2 {...fadeUp} className="text-3xl font-bold mb-4 text-white">Ready to Power Up?</motion.h2>
          <motion.p {...fadeUp} transition={{ delay: 0.1 }} className="text-gray-400 mb-8 max-w-xl mx-auto">
            Get a free energy assessment. We'll calculate your exact system requirements and show you your projected savings and payback timeline.
          </motion.p>
          <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="flex flex-wrap justify-center gap-4">
            <Link href="/contact/?service=energy" className="btn-gold px-8 py-3 rounded-lg font-semibold flex items-center gap-2">
              Get a Quote <ArrowRight size={16} />
            </Link>
            <a href="https://wa.me/2348101235007" target="_blank" rel="noopener noreferrer" className="btn-gold-outline px-8 py-3 rounded-lg font-semibold flex items-center gap-2">
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </motion.div>
          <motion.p {...fadeUp} transition={{ delay: 0.3 }} className="mt-6 text-sm text-gray-500">
            Or email us at <a href={`mailto:${COMPANY.email}`} className="underline" style={{ color: "#D4AF37" }}>{COMPANY.email}</a>
          </motion.p>
        </section>
        </main>


        <Footer />
        <WhatsAppWidget />
      </div>
    </MotionProvider>
  );
}
