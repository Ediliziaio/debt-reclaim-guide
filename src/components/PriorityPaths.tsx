import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import data from "./priority-paths.json";

export function PriorityPaths() {
  const [checked, setChecked] = useState<string[]>([]);
  return (
    <section
      id="percorsi-prioritari"
      aria-labelledby="percorsi-prioritari-titolo"
      className="bg-white text-navy"
    >
      <div className="container mx-auto px-5 py-10 md:py-16 grid lg:grid-cols-[2fr_3fr] gap-6 lg:gap-16">
        <div>
          <p className="text-xs font-bold tracking-[.15em] uppercase mb-3">Prima del colloquio</p>
          <h2 id="percorsi-prioritari-titolo" className="font-bold text-3xl md:text-4xl tracking-tight">
            {data.title}
          </h2>
          <p className="mt-4 leading-relaxed text-navy/85 max-w-md">{data.intro}</p>
        </div>
        <div className="border-t border-border">
          {data.links.map(({ href, title, description, items, action }) => {
            const count = checked.filter((id) => id.startsWith(href + "#")).length;
            return (
              <details key={href} className="group border-b border-border open:pb-5">
                <summary className="flex items-center justify-between gap-3 cursor-pointer list-none py-4 font-semibold text-lg hover:underline underline-offset-4 [&::-webkit-details-marker]:hidden">
                  <span>
                    {title}
                    {count > 0 && (
                      <span className="block text-xs mt-1 text-navy/75">
                        {count} di {items.length} pronti
                      </span>
                    )}
                  </span>
                  <Plus
                    aria-hidden
                    className="shrink-0 size-6 group-open:rotate-45 motion-safe:transition-transform"
                  />
                </summary>
                <div className="mb-4">
                  <p role="status" className="text-sm mb-2 font-semibold">
                    {count === items.length
                      ? "Hai spuntato tutti i documenti"
                      : `Documenti pronti · ${count} di ${items.length}`}
                  </p>
                  <div className="bg-muted h-1 rounded-full overflow-hidden">
                    <div
                      className="bg-gold-dark h-full origin-left motion-safe:transition-transform duration-300"
                      style={{ transform: `scaleX(${count / items.length})` }}
                    />
                  </div>
                </div>
                <p className="mb-3">{description}</p>
                <ul className="space-y-2 mb-4">
                  {items.map((item) => (
                    <li key={item}>
                      <label className="flex items-center gap-3 min-h-11 cursor-pointer bg-muted/60 rounded-lg px-3 py-2">
                        <input
                          type="checkbox"
                          className="size-5 shrink-0 accent-navy"
                          checked={checked.includes(href + "#" + item)}
                          onChange={() => {
                            const id = href + "#" + item;
                            setChecked((prev) =>
                              prev.includes(id) ? prev.filter((key) => key !== id) : [...prev, id],
                            );
                          }}
                        />{" "}
                        {item}
                      </label>
                    </li>
                  ))}
                </ul>
                <Link
                  to={href}
                  className="inline-flex items-center gap-2 min-h-11 font-bold underline underline-offset-4"
                >
                  {action} <ArrowRight className="size-4" aria-hidden />
                </Link>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
