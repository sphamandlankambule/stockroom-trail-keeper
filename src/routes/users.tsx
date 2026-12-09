import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/features/inventory/workspace";
export const Route = createFileRoute("/users")({
 head: () => ({ meta: [
  { title: "Stockroom | Users & Roles" },
  { name: "description", content: "Users & Roles in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:title", content: "Stockroom | Users & Roles" },
  { property: "og:description", content: "Users & Roles in Stockroom: accountable inventory management by financial year and department." },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: () => <Workspace section="Users & Roles" />,
});
