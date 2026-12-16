import type { ArticleMeta } from "@/data/articles";

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

export function findGuides(guides: ArticleMeta[], query: string) {
  const phrase = normalize(query);
  if (!phrase) return guides;
  const terms = phrase.split(" ");
  return guides
    .flatMap((guide) => {
      const title = normalize(guide.title);
      const keywords = normalize((guide.keywords ?? []).join(" "));
      const context = normalize([guide.intro, guide.excerpt, guide.category].join(" "));
      let score = title.includes(phrase) ? 10 : 0;
      for (const term of terms) {
        if (title.includes(term)) score += 4;
        else if (keywords.includes(term)) score += 2;
        else if (!context.includes(term)) return [];
      }
      return [{ guide, score }];
    })
    .sort((a, b) => b.score - a.score)
    .map((item) => item.guide);
}
