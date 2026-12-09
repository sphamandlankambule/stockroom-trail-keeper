import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/features/inventory/workspace";
export const Route = createFileRoute("/activity")({
 head: () => ({ meta: [
  { title: "Stockroom | Activity Log" },
  { name: "description", content: "Activity Log in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:title", content: "Stockroom | Activity Log" },
  { property: "og:description", content: "Activity Log in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: () => <Workspace section="Activity Log" />,
});
