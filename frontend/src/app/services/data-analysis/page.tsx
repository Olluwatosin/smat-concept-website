import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../../components/JsonLd";
import { getService } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Data Analysis & Insights",
  description:
    "Turn raw business data into strategic, actionable intelligence with SMAT Concept's data analysis, dashboards, and predictive modelling.",
  alternates: { canonical: "/services/data-analysis/" },
  openGraph: {
    title: "Data Analysis & Insights | SMAT Concept",
    description:
      "Turn raw business data into strategic, actionable intelligence with SMAT Concept's data analysis, dashboards, and predictive modelling.",
    url: "/services/data-analysis/",
  },
};

const service = getService("data-analysis")!;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: service.name, path: `/services/data-analysis/` },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
