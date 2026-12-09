import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/features/inventory/workspace";
export const Route = createFileRoute("/departments")({
 head: () => ({ meta: [
  { title: "Stockroom | Departments" },
  { name: "description", content: "Departments in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:title", content: "Stockroom | Departments" },
  { property: "og:description", content: "Departments in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: () => <Workspace section="Departments" />,
});
