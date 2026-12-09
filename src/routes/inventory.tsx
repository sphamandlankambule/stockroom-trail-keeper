import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/features/inventory/workspace";
export const Route = createFileRoute("/inventory")({
 head: () => ({ meta: [
  { title: "Stockroom | Inventory" },
  { name: "description", content: "Inventory in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:title", content: "Stockroom | Inventory" },
  { property: "og:description", content: "Inventory in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: () => <Workspace section="Inventory" />,
});
