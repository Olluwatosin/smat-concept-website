"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCw, Home } from "lucide-react";
import { COMPANY, whatsappLink } from "@/lib/company";

/**
 * App-level error boundary. Without this, a runtime error in any client
 * component showed Next's unstyled default error screen.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#080B16] flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
          style={{
            background: "rgba(248,113,113,0.1)",
            border: "1px solid rgba(248,113,113,0.3)",
          }}
        >
          <AlertTriangle className="w-7 h-7" style={{ color: "#FCA5A5" }} aria-hidden="true" />
        </div>

        <h1 className="font-display text-2xl font-black text-white mb-3">
          Something went wrong
        </h1>

        <p className="text-gray-400 text-sm leading-relaxed mb-8">
          This is on our side, not yours. Try again — and if it keeps happening,
          reach us on WhatsApp or at{" "}
          <a
            href={`mailto:${COMPANY.email}`}
            className="underline"
            style={{ color: "#D4AF37" }}
          >
            {COMPANY.email}
          </a>
          .
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="btn-gold px-6 py-3 rounded-full font-bold inline-flex items-center justify-center gap-2"
          >
            <RotateCw className="w-4 h-4" aria-hidden="true" /> Try again
          </button>
          <Link
            href="/"
            className="btn-gold-outline px-6 py-3 rounded-full font-bold inline-flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" aria-hidden="true" /> Home
          </Link>
        </div>

        <p className="mt-8 text-xs text-gray-500">
          <a
            href={whatsappLink("Hi — I hit an error on the SMAT Concept website.")}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Report this on WhatsApp
          </a>
          {error.digest ? ` · reference ${error.digest}` : ""}
        </p>
      </div>
    </div>
  );
}
