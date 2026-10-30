import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../../components/JsonLd";
import { getService } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "IoT Solutions",
  description:
    "Custom IoT device design, sensor networks, and real-time monitoring platforms built by SMAT Concept.",
  alternates: { canonical: "/services/iot/" },
  openGraph: {
    title: "IoT Solutions | SMAT Concept",
    description:
      "Custom IoT device design, sensor networks, and real-time monitoring platforms built by SMAT Concept.",
    url: "/services/iot/",
  },
};

const service = getService("iot")!;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: service.name, path: `/services/iot/` },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
