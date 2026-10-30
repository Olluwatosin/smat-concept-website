import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home, Search } from "lucide-react";
import TechHeader from "./components/TechHeader";
import Footer from "./components/Footer";
import { SERVICES, serviceHref } from "@/lib/services";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

const destinations = [
  { label: "Services", href: "/services/", hint: "All eleven divisions" },
  { label: "Portfolio", href: "/portfolio/", hint: "What we have built" },
  { label: "Pricing", href: "/pricing/", hint: "What projects cost" },
  { label: "Contact", href: "/contact/", hint: "Start a conversation" },
];

/**
 * Branded 404. Previously this fell through to Next's default page, which has
 * no navigation — a visitor arriving on a dead link had no way back in.
 */
export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#080B16] flex flex-col">
      <TechHeader />

      <main id="main" className="flex-1 flex items-center px-6 pt-32 pb-24">
        <div className="max-w-3xl mx-auto w-full text-center">
          <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" aria-hidden="true" />

          <p
            className="font-display text-[5rem] sm:text-[7rem] font-black leading-none text-gold-gradient mb-2"
            aria-hidden="true"
          >
            404
          </p>

          <h1 className="font-display text-3xl sm:text-4xl font-black text-white mb-4">
            This page moved, or never existed
          </h1>

          <p className="text-gray-400 leading-relaxed max-w-md mx-auto mb-10">
            The link you followed does not point anywhere on the site. Here is
            where most people are heading.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 max-w-xl mx-auto mb-10">
            {destinations.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                className="group flex items-center justify-between gap-3 p-4 rounded-xl text-left transition-all hover:border-[rgba(212,175,55,0.4)]"
                style={{
                  background: "rgba(15,22,41,0.6)",
                  border: "1px solid rgba(212,175,55,0.12)",
                }}
              >
                <span>
                  <span className="block text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                    {d.label}
                  </span>
                  <span className="block text-xs text-gray-500">{d.hint}</span>
                </span>
                <ArrowRight
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: "#D4AF37" }}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>

          <div className="mb-10">
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-4 flex items-center justify-center gap-2">
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              Or jump straight to a service
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={serviceHref(service.slug)}
                  className="text-xs px-3 py-1.5 rounded-full text-gray-300 transition-colors hover:text-[#D4AF37]"
                  style={{
                    background: "rgba(212,175,55,0.06)",
                    border: "1px solid rgba(212,175,55,0.15)",
                  }}
                >
                  {service.shortName ?? service.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/"
            className="btn-gold inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold"
          >
            <Home className="w-4 h-4" aria-hidden="true" /> Back to home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
