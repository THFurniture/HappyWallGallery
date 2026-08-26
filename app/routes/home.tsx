import { HomePage } from "../features/home/HomePage";
import { pageMeta } from "../shared/seo/meta";

export function meta() {
  return pageMeta({
    title: "Happy Wall Gallery - Custom Art that inspires",
    description:
      "Happy Wall Gallery is a contemporary art gallery showcasing unique works that connect, provoke, and inspire.",
    image: "/og/home.jpg",
  });
}

export default function Home() {
  return <HomePage />;
}
