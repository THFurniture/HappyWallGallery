export const siteName = "Happy Wall Gallery";
export const siteDescription = "A Vancouver contemporary art gallery featuring original works and custom artwork.";
export const siteOrigin = "https://www.happywallgallery.ca";

export const publicPages = [
  { path: "/", file: "routes/home.tsx", title: "Home" },
  { path: "/artists", file: "routes/artists.tsx", title: "Artists" },
  { path: "/get-inspired", file: "routes/inspired.tsx", title: "Get inspired" },
  { path: "/contact", file: "routes/contact.tsx", title: "Contact" },
] as const;
