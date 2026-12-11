import { ArtistsPage } from "../features/artists/ArtistsPage";
import { pageMeta } from "../shared/seo/meta";

export function meta() {
  return pageMeta({
    path: "/artists",
    title: "Artists - Happy Wall Gallery",
    description:
      "Meet the artists of Happy Wall Gallery: Marzi, Naser, Noemi, and Ronan - painting, sculpture, landscape, and mixed media.",
    image: "/og/artists.jpg",
  });
}

export default function Artists() {
  return <ArtistsPage />;
}
