import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "What SMAT Concept clients say — TheRecord Consults on the custom verification platform we built for their operations team.",
  alternates: { canonical: "/testimonials/" },
  openGraph: {
    title: "Testimonials | SMAT Concept",
    description:
      "What SMAT Concept clients say about the platforms we delivered.",
    url: "/testimonials/",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Testimonials", path: "/testimonials/" },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
