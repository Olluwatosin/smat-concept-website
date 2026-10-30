import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../../components/JsonLd";
import { getService } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Home Automation & CCTV",
  description:
    "Smart home automation, CCTV, and security systems designed and installed by SMAT Concept.",
  alternates: { canonical: "/services/home-automation/" },
  openGraph: {
    title: "Home Automation & CCTV | SMAT Concept",
    description:
      "Smart home automation, CCTV, and security systems designed and installed by SMAT Concept.",
    url: "/services/home-automation/",
  },
};

const service = getService("home-automation")!;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: service.name, path: `/services/home-automation/` },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
