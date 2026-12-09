import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/features/inventory/workspace";
export const Route = createFileRoute("/stock-in")({
 head: () => ({ meta: [
  { title: "Stockroom | Stock In" },
  { name: "description", content: "Stock In in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:title", content: "Stockroom | Stock In" },
  { property: "og:description", content: "Stock In in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: () => <Workspace section="Stock In" />,
});
