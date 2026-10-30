import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Our Products & Work",
  description:
    "Real products built in-house by SMAT Concept — Veriflow, EduTracker360, CivicDesk, SchoolPro Elite, EasyServe, ShopSight, DealerOS, and RentInDex — plus hands-on CCTV field installations.",
  alternates: { canonical: "/portfolio/" },
  openGraph: {
    title: "Our Products & Work | SMAT Concept",
    description:
      "Real products built in-house by SMAT Concept — Veriflow, EduTracker360, CivicDesk, SchoolPro Elite, EasyServe, ShopSight, DealerOS, and RentInDex — plus hands-on CCTV field installations.",
    url: "/portfolio/",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio/" },
        ])}
      />
      <Client />
    </>
  );
}
