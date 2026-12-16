import type regions from "./territori.json";
export type Region = (typeof regions)[number];
export type City = Region["cities"][number];

export const photoPath = (c: City, small = false) => "/citta/" + c.photo.slug + (small ? "-600" : "") + ".webp";
export function cityImage(base: string, c: City) {
  const p = c.photo;
  return {
    "@type": "ImageObject",
    contentUrl: base + photoPath(c),
    caption: c.name,
    creditText: p.by + " · Wikimedia Commons",
    creator: { "@type": "Person", name: p.by },
    license: p.url || undefined,
    acquireLicensePage: p.source,
  };
}
