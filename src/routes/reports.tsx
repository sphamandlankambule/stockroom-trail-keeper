import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/features/inventory/workspace";
export const Route = createFileRoute("/reports")({
 head: () => ({ meta: [
  { title: "Stockroom | Reports" },
  { name: "description", content: "Reports in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:title", content: "Stockroom | Reports" },
  { property: "og:description", content: "Reports in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: () => <Workspace section="Reports" />,
});
