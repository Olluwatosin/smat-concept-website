import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with SMAT Concept. Tell us about your project and our team responds within 24 hours via email, phone, or WhatsApp.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact | SMAT Concept",
    description:
      "Get in touch with SMAT Concept. Tell us about your project and our team responds within 24 hours via email, phone, or WhatsApp.",
    url: "/contact/",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ])}
      />
      <Client />
    </>
  );
}
