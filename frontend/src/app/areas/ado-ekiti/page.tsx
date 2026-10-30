import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, MapPin, Phone, Clock, CheckCircle, MessageCircle,
} from "lucide-react";
import TechHeader from "../../components/TechHeader";
import WhatsAppWidget from "../../components/WhatsAppWidget";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import { SERVICES, serviceHref } from "@/lib/services";
import { COMPANY, SITE_URL, whatsappLink } from "@/lib/company";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "CCTV, Solar & IT Installation in Ado Ekiti",
  description:
    "SMAT Concept installs CCTV, solar power, network cabling and smart home systems across Ado Ekiti and Ekiti State. Based on Uta Eku Street, Odo Ado — same-state response, no travel surcharge.",
  alternates: { canonical: "/areas/ado-ekiti/" },
  openGraph: {
    title: "CCTV, Solar & IT Installation in Ado Ekiti | SMAT Concept",
    description:
      "On-site CCTV, solar, networking and smart home installation across Ado Ekiti and Ekiti State, from a team based in Odo Ado.",
    url: "/areas/ado-ekiti/",
  },
};

const onSite = SERVICES.filter((s) => s.onSite);

const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export default function AdoEkitiPage() {
  return (
    <div className="min-h-screen bg-[#080B16] overflow-x-hidden">
      <TechHeader />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service Areas", path: "/areas/ado-ekiti/" },
            { name: "Ado Ekiti", path: "/areas/ado-ekiti/" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "CCTV, Solar & IT Installation in Ado Ekiti",
            url: `${SITE_URL}/areas/ado-ekiti/`,
            about: { "@id": `${SITE_URL}/#organization` },
            mainEntity: {
              "@id": `${SITE_URL}/#organization`,
            },
          },
        ]}
      />

      <main id="main">
        {/* ── HERO ──────────────────────────────────────── */}
        <section className="relative pt-32 pb-14 px-6 overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
          <div
            className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[320px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse, rgba(212,175,55,0.08) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />

          <div className="relative max-w-3xl mx-auto">
            <div className="mb-5">
              <span className="section-badge">
                <MapPin className="w-3 h-3" aria-hidden="true" />
                Ado Ekiti · Ekiti State
              </span>
            </div>

            <h1 className="font-display text-[2.2rem] sm:text-5xl md:text-6xl font-black text-white leading-[1.05] tracking-tight mb-6">
              CCTV, Solar and IT Installation in{" "}
              <span className="text-gold-gradient">Ado Ekiti</span>
            </h1>

            <p className="text-lg text-gray-400 leading-relaxed mb-8">
              We are based on Uta Eku Street in Odo Ado, which means the team
              that quotes your job is the team that turns up to do it — and
              comes back if something needs adjusting. No travel surcharge
              anywhere in Ekiti State.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact/"
                className="btn-gold px-8 py-3.5 rounded-full font-bold inline-flex items-center justify-center gap-2"
              >
                Request a site visit{" "}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink(
                  "Hi — I'm in Ado Ekiti and would like a quote for an installation."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-outline px-8 py-3.5 rounded-full font-bold inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp us
              </a>
            </div>
          </div>
        </section>

        {/* ── WHAT WE INSTALL ───────────────────────────── */}
        <section className="px-6 py-14 section-divider">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-black text-white mb-4">
              What we install locally
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              Six of our eleven divisions involve someone physically on site —
              a ladder, a cable run, a panel on a roof. Those are the ones where
              being in the same town actually matters. Our software divisions
              are delivered remotely and serve clients nationwide.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {onSite.map((service) => {
                const Icon = service.icon;
                return (
                  <Link
                    key={service.slug}
                    href={serviceHref(service.slug)}
                    className="group rounded-2xl p-5 transition-all hover:border-[rgba(212,175,55,0.4)]"
                    style={{
                      background: "rgba(15,22,41,0.55)",
                      border: "1px solid rgba(212,175,55,0.1)",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                      style={{
                        background: "rgba(212,175,55,0.08)",
                        border: "1px solid rgba(212,175,55,0.18)",
                      }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{ color: "#D4AF37" }}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-3">
                      {service.tagline}
                    </p>
                    <p className="text-xs text-gray-500">
                      From {naira(service.basePrice)}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── WHY LOCAL MATTERS ─────────────────────────── */}
        <section
          className="px-6 py-14 section-divider"
          style={{ background: "rgba(10,13,29,0.6)" }}
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-black text-white mb-6">
              Why the installer being local matters
            </h2>

            <div className="space-y-5 text-gray-300 leading-[1.8]">
              <p>
                Most of what separates a CCTV installation that still works in
                year three from one that fails by month four is not the camera.
                It is the workmanship: cable inside conduit rather than flex
                stapled along a wall, weatherproofed entry points, the recorder
                somewhere unobvious and locked, and every run labelled so the
                next person can trace it.
              </p>
              <p>
                That work is invisible on the day and decisive later. It is also
                the part that gets rushed when the team has driven three hours
                and wants to get home.
              </p>
              <p>
                The same applies to solar. Sizing a system properly means
                knowing what your actual load looks like across a week, not
                reading a number off an appliance label — and it means someone
                coming back to check the batteries are cycling the way the
                design assumed.
              </p>
              <p>
                When something does need adjusting, being twenty minutes away
                rather than a day away changes whether it gets done.
              </p>
            </div>

            <ul className="space-y-3 mt-8">
              {[
                "Site survey before quoting — no fixed-price guesses over the phone",
                "Power backup sized so cameras keep recording through an outage",
                "Every run labelled and documented at handover",
                "We show you how to retrieve footage yourself before we leave",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-gray-300 leading-relaxed"
                >
                  <CheckCircle
                    className="w-4 h-4 mt-1 flex-shrink-0"
                    style={{ color: "#D4AF37" }}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── RECENT WORK ───────────────────────────────── */}
        <section className="px-6 py-14 section-divider">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-black text-white mb-3">
              Recent local work
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              A surveillance installation for Damzz Beauty Lounge — tidy
              cabling, clean mounting, and live phone viewing working before we
              left the premises.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden"
                  style={{ border: "1px solid rgba(212,175,55,0.12)" }}
                >
                  <Image
                    src={`/cctv-install-${n}.webp`}
                    alt={`CCTV installation work by SMAT Concept, photograph ${n} of 4`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, 320px"
                  />
                </div>
              ))}
            </div>

            <p className="mt-6">
              <Link
                href="/testimonials/"
                className="text-sm font-semibold inline-flex items-center gap-1.5"
                style={{ color: "#D4AF37" }}
              >
                Read what local clients say{" "}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>

        {/* ── VISIT / CONTACT ───────────────────────────── */}
        <section
          className="px-6 py-14 section-divider"
          style={{ background: "rgba(10,13,29,0.6)" }}
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-black text-white mb-6">
              Find us
            </h2>

            <div className="grid sm:grid-cols-3 gap-5">
              <div className="flex gap-3">
                <MapPin
                  className="w-5 h-5 mt-0.5 flex-shrink-0"
                  style={{ color: "#D4AF37" }}
                  aria-hidden="true"
                />
                <address className="not-italic text-sm text-gray-300 leading-relaxed">
                  <span className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                    Office
                  </span>
                  {COMPANY.address.streetAddress}
                  <br />
                  {COMPANY.address.addressLocality}
                  <br />
                  {COMPANY.address.addressRegion}
                </address>
              </div>

              <div className="flex gap-3">
                <Phone
                  className="w-5 h-5 mt-0.5 flex-shrink-0"
                  style={{ color: "#D4AF37" }}
                  aria-hidden="true"
                />
                <p className="text-sm text-gray-300 leading-relaxed">
                  <span className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                    Phone
                  </span>
                  <a
                    href={`tel:${COMPANY.phone}`}
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </p>
              </div>

              <div className="flex gap-3">
                <Clock
                  className="w-5 h-5 mt-0.5 flex-shrink-0"
                  style={{ color: "#D4AF37" }}
                  aria-hidden="true"
                />
                <p className="text-sm text-gray-300 leading-relaxed">
                  <span className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                    Hours
                  </span>
                  {COMPANY.openingHours}
                </p>
              </div>
            </div>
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
                Get a quote for your site
              </h2>
              <p className="text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">
                Tell us what you need covered and we will arrange a survey. The
                visit and the quote cost nothing.
              </p>
              <Link
                href="/contact/"
                className="btn-gold px-8 py-3.5 rounded-full font-bold inline-flex items-center justify-center gap-2"
              >
                Book a site visit{" "}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
