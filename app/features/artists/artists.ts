export type Artwork = {
  src: string;
  alt: string;
};

export type Artist = {
  slug: string;
  name: string;
  discipline: string;
  tagline: string;
  statement: string;
  bio: string[];
  profileIllustration: string;
  cover: string;
  works: Artwork[];
};

function collection(folder: string, artistName: string, files: string[]): Artwork[] {
  return files.map((file, i) => ({
    src: encodeURI(`/ART/${folder}/${toWebp(file)}`),
    alt: `Work by ${artistName}, installed view ${i + 1}`,
  }));
}

function toWebp(file: string): string {
  return file.replace(/\.(jpe?g|png)$/i, ".webp");
}

const artistRecords: Artist[] = [
  {
    slug: "marzi",
    name: "Marzi Fakhr",
    discipline: "Visual Art — Vancouver",
    tagline:
      "Contemporary textured and abstract paintings that bring depth, movement, and character to interior spaces.",
    statement:
      "Art should not only complement an interior but also create a lasting emotional connection and a sense of atmosphere.",
    bio: [
      "Marzi Fakhr is an Iranian-Canadian visual artist based in Vancouver, BC. She holds a Bachelor's degree in Painting from Alzahra University in Tehran and has over twenty years of experience as a professional artist.",
      "Marzi specializes in contemporary textured and abstract paintings, creating artworks that bring depth, movement, and character to interior spaces. Her process is driven by experimentation with layered textures, rich surfaces, and balanced compositions, resulting in pieces that feel both modern and timeless. Working primarily with acrylics and mixed media, she enjoys exploring different materials and techniques to create unique visual experiences. Every painting is thoughtfully handcrafted, with careful attention to texture, color harmony, and fine details.",
      "In addition to her personal collections, Marzi creates custom artwork tailored to each client's vision and space. She believes that art should not only complement an interior but also create a lasting emotional connection and a sense of atmosphere.",
    ],
    profileIllustration: encodeURI("/ART/MARZI ART/MARZI-Photoroom.webp"),
    cover: encodeURI("/ART/MARZI ART/marzi-gold-floral-study.webp"),
    works: collection("MARZI ART", "Marzi Fakhr", [
      "marzi-gold-botanical-canopy.png",
      "marzi-gold-burst.png",
      "marzi-muted-skyline-texture.png",
      "marzi-textured-coastal-waves.png",
      "marzi-minimal-texture-arc.png",
      "marzi-layered-earth-fracture.png",
      "marzi-gold-orbit-relief.png",
      "marzi-soft-mountain-relief.png",
      "marzi-silver-gold-current.png",
      "marzi-diptych-terraced-horizon.png",
      "marzi-gold-silver-textured-field.png",
      "marzi-gold-floral-study.png",
    ]),
  },
  {
    slug: "naser",
    name: "Naser Niki",
    discipline: "Custom Glass-Work",
    tagline:
      "Architectural glass that blends traditional craftsmanship with innovative fabrication techniques.",
    statement:
      "For more than three decades, Naser Niki has dedicated his career to advancing the art and technology of architectural glass.",
    bio: [
      "Naser Niki is a Canadian architectural glass artist, entrepreneur, and innovator best known as the Founder and Artistic Director of Studio G3 Glass, a British Columbia–based company specializing in custom architectural and decorative glass. He co-founded the company in 1996 with Johnny Tse, combining their expertise in art glass and graphic design to create one of North America's leading specialty glass manufacturers.",
      "For more than three decades, Naser Niki has dedicated his career to advancing the art and technology of architectural glass. His work blends traditional craftsmanship with innovative fabrication techniques, producing large-scale textured, kiln-formed, sand-carved, etched, and decorative glass installations for luxury residential, commercial, hospitality, and institutional projects worldwide.",
      "One of Niki's most recognized achievements was leading the creation of the custom textured glass cladding for the 2010 Vancouver Olympic Cauldron.",
    ],
    profileIllustration: encodeURI("/ART/NASER ART/NASER-Photoroom.webp"),
    cover: encodeURI("/ART/NASER ART/naser-etched-glass-screen.webp"),
    works: collection("NASER ART", "Naser Niki", [
      "naser-etched-glass-screen.png",
      "naser-neutral-red-diptych.png",
      "naser-gold-blue-hanging-panels.png",
      "naser-blue-gold-panel-suite.png",
      "naser-blue-glass-panel-suite.png",
      "naser-blue-smoke-vertical.png",
      "naser-blue-relief-sculpture.png",
      "mirror-01-centered-1x1.png",
      "mirror-02-centered-1x1.png",
      "mirror-03-centered-1x1.png",
      "mirror-04-centered-1x1.png",
      "mirror-05-centered-1x1.png",
      "mirror-06-centered-1x1.png",
      "mirror-07-centered-1x1.png",
      "mirror-08-centered-1x1.png",
      "mirror-09-centered-1x1.png",
      "mirror-10-centered-1x1.png",
      "mirror-11-centered-1x1.png",
      "mirror-12-centered-1x1.png",
      "mirror-13-centered-1x1.png",
      "naser-photoroom-art.png",
    ]),
  },
  {
    slug: "noemi",
    name: "Noemi Kozikowska",
    discipline: "Visual Art — Vancouver",
    tagline:
      "Exploring colour and texture through the lens of the psychic undertows that influence everyday existence.",
    statement:
      "Exploring colour and texture through the lens of the psychic undertows that underlie and influence everyday existence.",
    bio: [
      "Noemi Kozikowska is an artist working and living in the Lower Mainland of B.C. Born in Poland, since early childhood she has focused her time and energy on art creation, and on developing various skills pertaining to this practice. She earned her Bachelor of Fine Arts degree at Simon Fraser University, majoring in both Fine Arts and Humanities.",
      "For the past decade she has engaged her personal art practice alongside various professional decorative art practices. During this time, she has had the privilege of learning and mastering various art practices — some of which are now almost obsolete — from some of the best in the field.",
      "Kozikowska's personal artistic practice revolves around exploring colour and texture through the lens of the psychic undertows that underlie and influence everyday existence. As a professional fine and decorative artist, she has trained herself to work in a large variety of styles and mediums.",
    ],
    profileIllustration: encodeURI("/ART/NOEMI ART/NOEMI-Photoroom.webp"),
    cover: encodeURI("/ART/NOEMI ART/noemi-coastal-posts-full.webp"),
    works: collection("NOEMI ART", "Noemi Kozikowska", [
      "noemi-aqua-wave-texture.png",
      "noemi-coastal-posts.png",
      "noemi-gold-mineral-bloom.png",
      "noemi-monochrome-gold-passage.png",
      "noemi-dunes-at-dusk.png",
      "noemi-coastal-triptych.png",
      "noemi-blue-gold-drift.png",
      "noemi-panoramic-gold-horizon.png",
      "noemi-aqua-gold-panel-suite.png",
      "noemi-neutral-diptych-strata.png",
      "noemi-blue-gold-patina.png",
      "noemi-black-gold-contour.png",
      "noemi-pale-modular-panels.png",
      "noemi-blue-ochre-mist.png",
      "noemi-minimal-horizon.png",
      "noemi-marble-gold-vertical.png",
      "noemi-gold-grey-wave-field.png",
      "noemi-gold-botanical-drift.png",
      "noemi-gold-blossom-branches.png",
      "noemi-pale-textured-landscape.png",
      "noemi-quiet-shore-horizon.png",
      "noemi-aqua-gold-diptych.png",
      "noemi-gold-vertical-plume.png",
      "noemi-soft-beach-horizon.png",
      "noemi-gold-line-triptych.png",
      "noemi-smoky-gold-vertical.png",
      "noemi-muted-coastal-expanse.png",
      "noemi-gold-circle-drift.png",
      "noemi-grey-coastal-horizon.png",
      "noemi-pale-textured-horizon.png",
      "noemi-black-branch-study.png",
      "noemi-pale-gold-triptych.png",
    ]),
  },
  {
    slug: "ronan",
    name: "Ronan Boyle",
    discipline: "Visual Art — Vancouver",
    tagline:
      "An edgy street aesthetic with a clear sophistication, rooted in '60s Pop and New York punk DIY.",
    statement:
      "His main inspirations stem from the Pop movement of the '60s and the Do-It-Yourself movement of New York's punk scene.",
    bio: [
      "Ronan Boyle was born in Derry, Northern Ireland and came to Canada as a child in 1974. Drawing, painting, and scouting since childhood, he is a self-taught artist.",
      "His main inspirations stem from the Pop movement of the '60s and the Do-It-Yourself movement of New York's punk scene in the late '70s and early '80s. His work has an edgy street aesthetic with a clear sophistication.",
    ],
    profileIllustration: encodeURI("/ART/RONAN ART/RONAN-Photoroom.webp"),
    cover: encodeURI("/ART/RONAN ART/ronan-aqua-storm-break-full.webp"),
    works: collection("RONAN ART", "Ronan Boyle", [
      "ronan-gold-horizon-field.png",
      "ronan-ochre-mist-vertical.png",
      "ronan-gold-black-thicket.png",
      "ronan-aqua-storm-break.png",
      "ronan-gold-diptych-surge.png",
      "ronan-yellow-grey-gradient.png",
      "ronan-green-black-current.png",
      "ronan-warm-grey-horizon.png",
      "ronan-soft-mountain-haze.png",
      "ronan-turquoise-gold-strata.png",
      "ronan-blue-gold-wave.png",
      "ronan-green-foam-field.png",
      "ronan-black-gold-vertical.png",
      "ronan-charcoal-gold-vertical.png",
      "ronan-blue-black-gold-horizon.png",
      "ronan-gold-silver-horizon.png",
      "ronan-white-gold-vertical-field.png",
      "ronan-teal-black-field.png",
      "ronan-pale-gold-relief-field.png",
      "ronan-silver-blue-gold-field.png",
      "ronan-teal-black-horizontal-field.png",
    ]),
  },
];

const artistDisplayOrder = ["noemi", "ronan", "marzi", "naser"];

export const artists: Artist[] = artistDisplayOrder.map((slug) => {
  const artist = artistRecords.find((record) => record.slug === slug);

  if (!artist) {
    throw new Error(`Missing artist record for ${slug}`);
  }

  return artist;
});

export function getArtist(slug: string | undefined): Artist | undefined {
  return artists.find((artist) => artist.slug === slug);
}
