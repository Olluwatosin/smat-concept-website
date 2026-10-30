import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Goodwill & Impact",
  description:
    "How SMAT Concept gives back — community initiatives, training, and technology-for-good projects across Africa.",
  alternates: { canonical: "/goodwill/" },
  openGraph: {
    title: "Goodwill & Impact | SMAT Concept",
    description:
      "How SMAT Concept gives back — community initiatives, training, and technology-for-good projects across Africa.",
    url: "/goodwill/",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Goodwill", path: "/goodwill/" },
        ])}
      />
      <Client />
    </>
  );
}
