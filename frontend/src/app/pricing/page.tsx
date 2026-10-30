import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for SMAT Concept's technology services. Find a plan that fits your business and budget.",
  alternates: { canonical: "/pricing/" },
  openGraph: {
    title: "Pricing | SMAT Concept",
    description:
      "Transparent pricing for SMAT Concept's technology services. Find a plan that fits your business and budget.",
    url: "/pricing/",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing/" },
        ])}
      />
      <Client />
    </>
  );
}
