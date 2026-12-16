import { Link } from "react-router-dom";
import { MapPin, ArrowUpRight } from "lucide-react";
import index from "@/data/casesByGuide.json";

type Example = { name: string; path: string; title: string };
const cases: Record<string, Example[]> = index;

export default function GuideCities({ slug }: { slug: string }) {
  const entries = cases[slug];
  if (!entries?.length) return null;
  const links = entries.map((c) => (
    <Link
      className="block rounded-xl bg-white border border-border p-4 hover:border-navy motion-safe:transition-colors"
      key={c.path}
      to={c.path}
    >
      <span className="flex items-center justify-between gap-2 font-bold">
        {c.name}
        <ArrowUpRight className="size-4 shrink-0" aria-hidden />
      </span>
      <span className="block mt-1 text-sm leading-relaxed">{c.title}</span>
    </Link>
  ));
  return (
    <section className="mt-10 p-5 sm:p-6 bg-muted/50 border rounded-2xl text-navy">
      <h2 className="flex gap-2 items-center text-xl font-bold">
        <MapPin aria-hidden className="size-5 shrink-0" />
        Esempi sul territorio
      </h2>
      <p className="mt-2 mb-4 text-sm">
        Per ogni esempio trovi una lista di documenti da preparare per il colloquio.
      </p>
      <div className="grid sm:grid-cols-2 gap-3">{links.slice(0, 4)}</div>
      {links.length > 4 && (
        <details key={slug} className="mt-3">
          <summary className="font-semibold cursor-pointer py-3">Altri esempi ({links.length - 4})</summary>
          <div className="grid sm:grid-cols-2 gap-3">{links.slice(4)}</div>
        </details>
      )}
      <Link to="/territori" className="inline-block mt-4 py-1 underline font-semibold underline-offset-4">
        Cerca per città o provincia
      </Link>
    </section>
  );
}
