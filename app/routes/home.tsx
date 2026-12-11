import { siteDescription, siteName, siteOrigin } from "../site";
﻿import { HomePage } from "../features/home/HomePage";
import { pageMeta } from "../shared/seo/meta";

export function meta() {
  return [...pageMeta({
    path: "/",
    title: "Happy Wall Gallery - Custom Art that inspires",
    description:
      "Happy Wall Gallery is a contemporary art gallery showcasing unique works that connect, provoke, and inspire.",
    image: "/og/home.jpg",
  }), {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@type": "ArtGallery",
      "@id": siteOrigin + "/#gallery",
      name: siteName,
      url: siteOrigin + "/",
      description: siteDescription,
      telephone: "+1-778-580-6609",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vancouver",
        addressRegion: "BC",
        addressCountry: "CA",
      },
    },
  }];
}

export default function Home() {
  return <HomePage />;
}
