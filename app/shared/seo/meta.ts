import { siteName, siteOrigin } from "../../site";

type PageMeta = {
  path: string;
  title: string;
  description: string;
  image: string;
};

export function pageMeta({ path, title, description, image }: PageMeta) {
  const imageUrl = new URL(image, siteOrigin).href;
  return [
    { tagName: "link" as const, rel: "canonical", href: new URL(path, siteOrigin).href },
    { property: "og:url", content: new URL(path, siteOrigin).href },
    { property: "og:site_name", content: siteName },
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:image", content: imageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:type", content: "image/jpeg" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
  ];
}
