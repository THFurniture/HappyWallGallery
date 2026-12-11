import { InspiredPage } from "../features/inspired/InspiredPage";
import { pageMeta } from "../shared/seo/meta";

export function meta() {
  return pageMeta({
    path: "/get-inspired",
    title: "Get Inspired - Happy Wall Gallery",
    description:
      "See Happy Wall Gallery pieces in real interiors - living rooms, entryways, and workspaces - for inspiration on how art can transform your space.",
    image: "/og/inspired.jpg",
  });
}

export default function Inspired() {
  return <InspiredPage />;
}
