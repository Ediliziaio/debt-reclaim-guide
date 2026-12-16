import { useEffect, useRef } from "react";
import { ArrowUp, ChevronDown, List } from "lucide-react";
import type { Block } from "@/data/articles";

export default function ReadingBar({ content }: { content: Block[] }) {
  const meter = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const percent = useRef<HTMLSpanElement>(null);
  const headings = content.flatMap((block) =>
    block.type === "h2" && block.id
      ? [{ id: block.id, text: block.text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") }]
      : [],
  );

  useEffect(() => {
    const body = document.querySelector<HTMLElement>("[data-editorial-body]");
    const details = menu.current;
    if (!body) return;
    let frame = 0;
    function update() {
      frame = 0;
      const rect = body.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight + 150);
      const ratio = Math.min(1, Math.max(0, (120 - rect.top) / distance));
      if (meter.current) meter.current.style.transform = "scaleX(" + ratio + ")";
      if (percent.current) percent.current.textContent = Math.round(ratio * 100) + "%";
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function dismiss(event: Event) {
      if (details?.open && !details.contains(event.target as Node)) details.open = false;
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="sticky top-16 xl:top-20 z-30 bg-white border-b border-border" data-reading-bar>
      <div className="relative max-w-7xl mx-auto px-4 flex items-center justify-between gap-2 text-navy h-12">
        {headings.length > 0 ? (
          <details
            ref={menu}
            className="group"
            onKeyDown={(e) => {
              if (e.key === "Escape" && menu.current?.open) {
                menu.current.open = false;
                menu.current.querySelector("summary")?.focus();
              }
            }}
          >
            <summary className="flex items-center gap-2 font-semibold cursor-pointer h-11 text-sm list-none [&::-webkit-details-marker]:hidden">
              <List className="size-4" aria-hidden /> Indice{" "}
              <ChevronDown className="size-4 group-open:rotate-180" aria-hidden />
            </summary>
            <nav
              aria-label="Sezioni della guida"
              className="absolute top-full left-0 w-full max-w-xl max-h-[50dvh] overflow-y-auto overscroll-contain bg-white shadow-xl border rounded-b-xl px-4 py-2"
            >
              {headings.map((h, i) => (
                <a
                  key={h.id}
                  href={"#" + h.id}
                  className="flex gap-3 p-3 text-sm hover:bg-muted focus-visible:bg-muted rounded-md"
                  onClick={(e) => {
                    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                    menu.current.open = false;
                    document.getElementById(h.id)?.focus({ preventScroll: true });
                  }}
                >
                  <span className="font-semibold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  {h.text}
                </a>
              ))}
            </nav>
          </details>
        ) : (
          <span className="text-sm">Lettura</span>
        )}
        <span ref={percent} className="ml-auto tabular-nums text-sm font-bold" aria-hidden>
          0%
        </span>
        <a
          href="#inizio-guida"
          className="inline-flex items-center gap-1 min-h-11 px-2 font-medium text-sm hover:underline"
        >
          Inizio <ArrowUp className="size-4" aria-hidden />
        </a>
      </div>
      <div className="h-[3px] bg-muted" aria-hidden>
        <div ref={meter} className="h-full bg-gold-dark origin-left scale-x-0" />
      </div>
    </div>
  );
}
