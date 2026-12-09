import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/features/inventory/workspace";
export const Route = createFileRoute("/stock-out")({
 head: () => ({ meta: [
  { title: "Stockroom | Stock Out" },
  { name: "description", content: "Stock Out in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:title", content: "Stockroom | Stock Out" },
  { property: "og:description", content: "Stock Out in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: () => <Workspace section="Stock Out" />,
});
