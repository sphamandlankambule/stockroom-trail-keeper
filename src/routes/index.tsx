import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/features/inventory/workspace";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Stockroom | Inventory Overview" },
    { name: "description", content: "Monitor stock value, inventory movement, and low-stock alerts in Stockroom." },
    { property: "og:title", content: "Stockroom | Inventory Overview" },
    { property: "og:description", content: "Monitor stock value, inventory movement, and low-stock alerts in Stockroom." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return <Workspace section="Dashboard" />;
}
