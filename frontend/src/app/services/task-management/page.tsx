import type { Metadata } from "next";
import Client from "./Client";
import JsonLd from "../../components/JsonLd";
import { getService } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Task Management Solutions",
  description:
    "Streamline operations with custom task and workflow management systems from SMAT Concept.",
  alternates: { canonical: "/services/task-management/" },
  openGraph: {
    title: "Task Management Solutions | SMAT Concept",
    description:
      "Streamline operations with custom task and workflow management systems from SMAT Concept.",
    url: "/services/task-management/",
  },
};

const service = getService("task-management")!;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: service.name, path: `/services/task-management/` },
          ]),
        ]}
      />
      <Client />
    </>
  );
}
