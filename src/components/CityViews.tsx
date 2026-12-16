import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Expand, MapPin } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@/components/ui/dialog";
import regions from "@/data/territori.json";
import "./CityViews.css";

import { photoPath, type City, type Region } from "@/data/cityImages";
const cities = regions.flatMap((r) => r.cities);
function Credit({ city }: { city: City }) {
  const p = city.photo;
  return (
    <p className="text-xs leading-relaxed [overflow-wrap:anywhere]">
      {city.name} ·{" "}
      <a className="underline" href={p.source}>
        {p.title}
      </a>{" "}
      · {p.by} ·{" "}
      <a className="underline" href={p.url || p.source}>
        {p.license}
      </a>
    </p>
  );
}

export function CityHero({ place, children }: { place?: City; children: ReactNode }) {
  return (
    <div className="bg-navy text-white city-stage">
      <div className={"max-w-6xl mx-auto px-5 py-9 md:py-14 " + (place ? "city-layout" : "")}>
        <div className="min-w-0">{children}</div>
        {place && (
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="city-frame"
                aria-label={"Ingrandisci la foto di " + place.name}
              >
                <img
                  src={photoPath(place)}
                  srcSet={photoPath(place, true) + " 600w, " + photoPath(place) + " 1280w"}
                  sizes="(max-width: 899px) 100vw, 550px"
                  alt={"Veduta di " + place.name}
                  {...{ fetchpriority: "high" }}
                />
                <span className="absolute inset-x-0 bottom-0 flex gap-2 items-center px-5 pb-4 pt-12 bg-gradient-to-t from-black/85 to-transparent font-semibold">
                  <MapPin size={17} className="text-gold" />
                  {place.name}
                  <Expand className="ml-auto" size={19} />
                </span>
              </button>
            </DialogTrigger>
            <DialogContent
              aria-describedby={undefined}
              className="w-[96vw] max-w-6xl max-h-[92dvh] overflow-y-auto p-4 bg-navy text-white border-white/20"
            >
              <DialogTitle>{place.name}</DialogTitle>
              <img
                className="w-full max-h-[66dvh] object-contain"
                src={photoPath(place)}
                alt={"Veduta di " + place.name}
              />
              <div>
                <Credit city={place} />
                <p className="text-xs mt-1">Wikimedia Commons · Foto ridimensionata e convertita in WebP</p>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}

export function CityCards({ entries, compact = false }: { entries: (Region | City)[]; compact?: boolean }) {
  const photos = entries.map((e) => ("photo" in e ? e : e.cities[0]));
  return (
    <>
      <div className={"grid gap-4 sm:grid-cols-2 " + (compact ? "" : "lg:grid-cols-3")}>
        {entries.map((e, i) => (
          <Link
            className="city-tile rounded-xl border overflow-hidden bg-white text-navy"
            key={e.path}
            to={e.path}
          >
            <div className="overflow-hidden relative">
              <img
                src={photoPath(photos[i], true)}
                alt=""
                className="w-full object-cover aspect-[2.4]"
                loading="lazy"
                decoding="async"
              />
              {"cities" in e && (
                <span className="absolute left-3 bottom-3 text-white bg-navy/90 rounded-full text-xs px-3 py-1">
                  {photos[i].name}
                </span>
              )}
            </div>
            <div className="p-4">
              <span className="flex items-center justify-between font-bold text-xl gap-2">
                {e.name}
                <ArrowUpRight aria-hidden size={19} />
              </span>
              <span className="block text-sm mt-1">{e.title}</span>
            </div>
          </Link>
        ))}
      </div>
      <details className="my-4 text-navy">
        <summary className="cursor-pointer text-sm py-2">Crediti fotografici</summary>
        <p className="text-xs mb-2">Wikimedia Commons · Foto ridimensionate e convertite in WebP</p>
        {photos.map((c) => (
          <Credit key={c.path} city={c} />
        ))}
      </details>
    </>
  );
}
export function Nearby({ city }: { city: City }) {
  const entries = city.nearby.flatMap((path) => cities.filter((c) => c.path === path));
  return (
    <section className="mt-10 border-t pt-8">
      <h2 className="text-2xl font-bold text-navy mb-5">Altre città vicino a {city.name}</h2>
      <CityCards entries={entries} />
    </section>
  );
}
