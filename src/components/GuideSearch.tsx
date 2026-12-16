import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { articlesMeta } from "@/data/articlesMeta";
import { findGuides } from "@/lib/findGuides";

const topics = ["Cartelle", "Mutuo", "Pignoramento"];
const base = "/risorse";

export default function GuideSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      if (!open && document.querySelector('[role="dialog"]')) return;
      event.preventDefault();
      setOpen(!open);
    };
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, [open]);

  function search(value: string) {
    setQuery(value);
    list.current?.scrollTo(0, 0);
  }
  const matches = open ? findGuides(articlesMeta, query) : [];
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="shrink-0 size-11 grid place-items-center text-navy rounded-full bg-muted hover:bg-gold/25 ml-auto xl:ml-0"
          aria-label="Cerca nelle guide"
          aria-keyshortcuts="Control+k Meta+k"
          title="Cerca nelle guide (Ctrl o ⌘ + K)"
        >
          <Search className="size-5" aria-hidden />
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="guide-finder flex flex-col max-w-2xl p-0 gap-0 overflow-hidden rounded-xl w-[94vw] max-h-[86dvh]"
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          input.current?.focus();
        }}
      >
        <div className="p-5 pb-4 border-b">
          <DialogTitle className="text-xl text-navy font-bold mb-4">Cerca nelle guide</DialogTitle>
          <div className="relative">
            <Search className="absolute left-4 top-4 size-5 text-navy" aria-hidden />
            <input
              ref={input}
              type="search"
              autoComplete="off"
              aria-label="Argomento da cercare"
              placeholder="Es. pignoramento stipendio"
              value={query}
              onChange={(e) => search(e.target.value)}
              className="w-full rounded-lg pl-12 pr-4 h-[52px] bg-muted/70 border text-base focus-visible:outline-navy"
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                const first = list.current?.querySelector("a");
                if (e.key === "ArrowDown" && first) {
                  e.preventDefault();
                  first.focus();
                }
                if (e.key === "Enter") first?.click();
              }}
            />
          </div>
          <div className="guide-topics flex flex-wrap gap-2 mt-3">
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                aria-pressed={query === topic}
                className="text-sm font-medium rounded-full bg-muted px-3 py-2 hover:bg-gold/20 aria-pressed:bg-navy aria-pressed:text-white"
                onClick={() => {
                  search(topic === query ? "" : topic);
                  input.current?.focus();
                }}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
        <p role="status" className="pt-3 px-5 pb-1 text-xs uppercase tracking-widest font-semibold text-navy">
          {query.trim()
            ? matches.length === 1
              ? "Una guida trovata"
              : matches.length + " guide trovate"
            : "Ultime guide"}
        </p>
        <div
          ref={list}
          className="min-h-0 overflow-y-auto overscroll-contain px-3 pb-3"
          onKeyDown={(e) => {
            if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
            const link = (e.target as HTMLElement).closest("a");
            if (!link) return;
            e.preventDefault();
            const next = e.key === "ArrowDown" ? link.nextElementSibling : link.previousElementSibling;
            if (next instanceof HTMLElement) next.focus();
            else if (e.key === "ArrowUp") input.current?.focus();
          }}
        >
          {(query.trim() ? matches : matches.slice(0, 5)).map((a) => (
            <Link
              key={a.slug}
              to={base + "/" + a.slug}
              onClick={() => setOpen(false)}
              className="group flex gap-3 p-3 items-center rounded-lg hover:bg-muted focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-navy"
            >
              <img
                src={"/covers/" + a.slug + "-600.webp"}
                className="w-14 sm:w-24 aspect-square sm:aspect-[40/21] rounded-md object-cover shrink-0"
                loading="lazy"
                alt=""
              />
              <span className="grow">
                <span className="text-xs font-medium text-foreground/70">
                  {a.category} · {a.readTime}
                </span>
                <span className="block leading-snug font-semibold text-navy">{a.title}</span>
              </span>
              <ArrowRight
                className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          ))}
          {!matches.length && (
            <div className="p-3 text-navy">
              <p>Prova con una sola parola o scegli un argomento qui sopra.</p>
              <button
                type="button"
                className="underline py-3"
                onClick={() => {
                  search("");
                  input.current?.focus();
                }}
              >
                Cancella la ricerca
              </button>
            </div>
          )}
        </div>
        <Link
          to={base}
          className="shrink-0 flex items-center justify-between bg-navy text-white px-5 py-4 font-semibold"
          onClick={() => setOpen(false)}
        >
          Tutte le guide ({articlesMeta.length}) <ArrowRight className="size-5 text-gold" aria-hidden />
        </Link>
      </DialogContent>
    </Dialog>
  );
}
