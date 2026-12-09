import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/features/inventory/workspace";
export const Route = createFileRoute("/categories")({
 head: () => ({ meta: [
  { title: "Stockroom | Categories" },
  { name: "description", content: "Categories in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:title", content: "Stockroom | Categories" },
  { property: "og:description", content: "Categories in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: () => <Workspace section="Categories" />,
});
