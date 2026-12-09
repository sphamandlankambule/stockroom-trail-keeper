import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/features/inventory/workspace";
export const Route = createFileRoute("/settings")({
 head: () => ({ meta: [
  { title: "Stockroom | Settings" },
  { name: "description", content: "Settings in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:title", content: "Stockroom | Settings" },
  { property: "og:description", content: "Settings in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: () => <Workspace section="Settings" />,
});
