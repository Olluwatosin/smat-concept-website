import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, CheckCircle, Quote, AlertTriangle,
  Workflow, LineChart, ShieldCheck,
} from "lucide-react";
import TechHeader from "../../components/TechHeader";
import WhatsAppWidget from "../../components/WhatsAppWidget";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/company";

export const metadata: Metadata = {
  title: "Veriflow for TheRecord Consults — Case Study",
  description:
    "How a manual, spreadsheet-based verification workflow became a centralised digital workspace with real-time case tracking, SLA monitoring and operational analytics.",
  alternates: { canonical: "/portfolio/veriflow/" },
  openGraph: {
    title: "Veriflow for TheRecord Consults — Case Study | SMAT Concept",
    description:
      "A manual verification workflow rebuilt as a centralised digital workspace with real-time case tracking and operational analytics.",
    url: "/portfolio/veriflow/",
    type: "article",
  },
};

const before = [
  "Case records lived in spreadsheets and email threads",
  "No single view of which cases were open, stalled or overdue",
  "Status came from asking people, not from the system",
  "Management reviewed cases by assembling the picture manually",
];

const built = [
  {
    icon: Workflow,
    title: "Real-time case tracking",
    body: "Every case has one record, one owner and a status anyone authorised can read without asking. Updates are visible the moment they are made.",
  },
  {
    icon: LineChart,
    title: "Operational analytics",
    body: "Throughput, ageing and bottlenecks by stage — the numbers leadership previously had to assemble by hand, available continuously.",
  },
  {
    icon: ShieldCheck,
    title: "SLA monitoring",
    body: "Cases approaching their deadline surface before they breach rather than after, so intervention happens while it is still cheap.",
  },
];

export default function VeriflowCaseStudy() {
  return (
    <div className="min-h-screen bg-[#080B16] overflow-x-hidden">
      <TechHeader />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio/" },
            { name: "Veriflow", path: "/portfolio/veriflow/" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Veriflow for TheRecord Consults — Case Study",
            description:
              "How a manual verification workflow became a centralised digital workspace with real-time case tracking and operational analytics.",
            publisher: { "@id": `${SITE_URL}/#organization` },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `${SITE_URL}/portfolio/veriflow/`,
            },
          },
        ]}
      />

      <main id="main">
        {/* ── HERO ──────────────────────────────────────── */}
        <section className="relative pt-32 pb-14 px-6 overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

          <div className="relative max-w-3xl mx-auto">
            {/* `.section-badge` is inline-flex, so the back link needs its own
                row or the two sit side by side and overlap. */}
            <div className="mb-8">
              <Link
                href="/portfolio/"
                className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#D4AF37] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to portfolio
              </Link>
            </div>

            <div className="mb-5">
              <span className="section-badge">Case Study · Task Management</span>
            </div>

            <h1 className="font-display text-[2.2rem] sm:text-5xl font-black text-white leading-[1.08] tracking-tight mb-6">
              A verification workflow that{" "}
              <span className="text-gold-gradient">stopped living in spreadsheets</span>
            </h1>

            <p className="text-lg text-gray-400 leading-relaxed">
              TheRecord Consults runs case verification work where the status of
              every file matters. The process was entirely manual. We built
              Veriflow — a centralised digital workspace sized to how they
              actually operate.
            </p>

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 section-divider">
              {[
                ["Client", "TheRecord Consults"],
                ["Division", "Task Management"],
                ["Status", "Live"],
                ["Stack", "Next.js · FastAPI"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[10px] uppercase tracking-widest text-gray-500 mb-1.5">
                    {label}
                  </dt>
                  <dd className="text-sm font-semibold text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── BEFORE ────────────────────────────────────── */}
        <section className="px-6 py-14 section-divider">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle
                className="w-5 h-5 flex-shrink-0"
                style={{ color: "#D4AF37" }}
                aria-hidden="true"
              />
              <h2 className="font-display text-2xl font-black text-white">
                Where it started
              </h2>
            </div>

            <p className="text-gray-300 leading-[1.8] mb-6">
              Documentation and case management ran on spreadsheets. That works
              until the number of open cases exceeds what one person can hold in
              their head — past that point, the cost is not the spreadsheet, it
              is the time spent reconstructing what state everything is in.
            </p>

            <ul className="space-y-3">
              {before.map((item) => (
                <li key={item} className="flex gap-3 text-gray-400 leading-relaxed">
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0"
                    style={{ background: "rgba(212,175,55,0.6)" }}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── WHAT WE BUILT ─────────────────────────────── */}
        <section
          className="px-6 py-14 section-divider"
          style={{ background: "rgba(10,13,29,0.6)" }}
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl font-black text-white mb-8">
              What we built
            </h2>

            <div className="space-y-4">
              {built.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-5 p-6 rounded-2xl"
                    style={{
                      background: "rgba(15,22,41,0.6)",
                      border: "1px solid rgba(212,175,55,0.12)",
                    }}
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: "rgba(212,175,55,0.1)",
                        border: "1px solid rgba(212,175,55,0.22)",
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: "#D4AF37" }} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white mb-1.5">{item.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── OUTCOME ───────────────────────────────────── */}
        <section className="px-6 py-14 section-divider">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl font-black text-white mb-6">
              The outcome
            </h2>

            <p className="text-gray-300 leading-[1.8] mb-8">
              The change management describes is one of visibility. Case reviews
              that previously required assembling information by hand became a
              matter of opening the dashboard, and decisions that waited on that
              assembly stopped waiting.
            </p>

            <figure
              className="rounded-2xl p-8"
              style={{
                background:
                  "linear-gradient(135deg, rgba(212,175,55,0.1) 0%, rgba(212,175,55,0.03) 100%)",
                border: "1px solid rgba(212,175,55,0.25)",
              }}
            >
              <Quote
                className="w-7 h-7 mb-4"
                style={{ color: "rgba(212,175,55,0.5)" }}
                aria-hidden="true"
              />
              <blockquote className="text-gray-200 leading-[1.8] mb-6">
                SMAT Concept &amp; Innovative Solutions helped transform our
                workflow from a manual documentation and spreadsheet-based
                process into a centralized digital workspace tailored to our
                operations. The custom dashboard introduced real-time case
                tracking, operational analytics, SLA monitoring, and improved
                workflow visibility, allowing management to make faster and more
                informed decisions.
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0"
                  style={{ background: "rgba(212,175,55,0.15)", color: "#D4AF37" }}
                  aria-hidden="true"
                >
                  TC
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Management Team</p>
                  <p className="text-xs text-gray-400">
                    Operations Division · TheRecord Consults
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────── */}
        <section className="px-6 py-16">
          <div
            className="max-w-3xl mx-auto rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(212,175,55,0.14) 0%, rgba(212,175,55,0.04) 100%)",
              border: "1px solid rgba(212,175,55,0.28)",
            }}
          >
            <div className="absolute inset-0 dot-grid opacity-25" aria-hidden="true" />
            <div className="relative z-10">
              <h2 className="font-display text-3xl font-black text-white mb-4">
                Running operations on spreadsheets?
              </h2>
              <p className="text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">
                If finding out where something stands means asking someone, the
                same approach applies. The first conversation is free.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact/"
                  className="btn-gold px-8 py-3.5 rounded-full font-bold inline-flex items-center justify-center gap-2"
                >
                  Start a conversation <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services/task-management/"
                  className="btn-gold-outline px-8 py-3.5 rounded-full font-bold inline-flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" aria-hidden="true" /> Task Management
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
