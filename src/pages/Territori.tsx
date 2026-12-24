import { cityImage } from "@/data/cityImages";
import { CityHero, CityCards, Nearby } from "@/components/CityViews";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import SEO from "@/components/SEO";
import Header from "@/components/TDHeader";
import Footer from "@/components/TDFooter";
import Contact from "@/components/TDContactModal";
import { articlesMeta } from "@/data/articlesMeta";
import regions from "@/data/territori.json";
import cittaIndicizzabili from "@/data/cittaIndicizzabili.json";
import NotFound from "./NotFound";

const site = "https://www.tuteladebito.it";
const root = "/territori";
const label = "Tutela Debito";
const service = "Assistenza per debiti ed esdebitazione";
const guideBase = "/risorse/";
const guideTitle = (slug: string) =>
  articlesMeta.find((article) => article.slug === slug)?.title ?? "Leggi la guida";
const card =
  "flex justify-between items-center gap-3 p-4 border border-border rounded-xl bg-white hover:border-navy text-navy font-semibold";

type Region = (typeof regions)[number];
type City = Omit<Region["cities"][number], "office"> & { office?: string };

function Documents({ city, region }: { city: City; region: Region }) {
  const [ready, setReady] = useState<string[]>([]);
  const total = city.documents.length;
  function saveList() {
    const lines = [
      label + " · " + city.name,
      city.title,
      city.scenario,
      "",
      ...city.documents.map((item) => (ready.includes(item) ? "[x] " : "[ ] ") + item),
      "",
      city.body,
      "",
      "Comune di " + city.name + " · ISTAT " + city.istat + " · Codice catastale " + city.cadastre,
      ...(city.office ? ["Voce da cercare nel portale comunale · " + city.office] : []),
      region.municipalities.find((m) => m.name === city.name)?.url,
      "Guida · " + site + guideBase + city.guide,
      site + city.path,
    ];
    const a = document.createElement("a");
    a.download = "documenti-" + city.photo.slug + ".txt";
    a.href = "data:text/plain;charset=utf-8," + encodeURIComponent(lines.join("\n"));
    a.click();
  }
  return (
    <div className="rounded-xl border bg-muted/40 p-5 text-navy">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-bold text-lg">Documenti per questo esempio</h3>
        <span role="status" className="text-sm font-bold whitespace-nowrap">
          {ready.length} di {total}
        </span>
      </div>
      <div aria-hidden className="my-3 h-1 bg-navy/10 rounded-full">
        <div
          className="bg-gold h-full rounded-full origin-left motion-safe:transition-transform"
          style={{ transform: "scaleX(" + ready.length / total + ")" }}
        />
      </div>
      <div className="divide-y">
        {city.documents.map((item) => (
          <label key={item} className="cursor-pointer flex items-center gap-3 min-h-12 py-3">
            <input
              type="checkbox"
              className="size-5 shrink-0 accent-navy"
              checked={ready.includes(item)}
              onChange={(e) =>
                setReady(e.target.checked ? [...ready, item] : ready.filter((x) => x !== item))
              }
            />
            {item}
          </label>
        ))}
      </div>
      <button
        type="button"
        className="mt-3 flex items-center gap-2 font-semibold underline underline-offset-4 py-2"
        onClick={saveList}
      >
        <Download size={18} aria-hidden />
        Scarica la lista (.txt)
      </button>
      <p className="text-xs">Le spunte restano su questa pagina. Scarica la lista per conservarle.</p>
    </div>
  );
}

export function CityCase({ region, city }: { region: Region; city: City }) {
  return (
    <section className="space-y-4">
      <p className="text-sm font-bold text-navy uppercase tracking-widest">Esempio pratico · {city.name}</p>
      <h2 className="text-2xl md:text-3xl font-bold text-navy">{city.title}</h2>
      <p className="leading-relaxed text-lg">{city.body}</p>
      <Documents key={city.path} city={city} region={region} />
      {["Torino", "Napoli"].includes(city.province) && city.name !== city.province && (
        <Link to={"/studio-legale-" + city.province.toLowerCase()} className={card}>
          Sede di {city.province} · Indirizzo e contatti
          <ArrowRight size={18} aria-hidden />
        </Link>
      )}
      <Link to={guideBase + city.guide} className={card}>
        {guideTitle(city.guide)} <ArrowRight aria-hidden className="shrink-0 size-5" />
      </Link>
      <Link to={region.path} className="inline-block py-2 font-semibold underline underline-offset-4">
        Tutti i percorsi in {region.name}
      </Link>
    </section>
  );
}

const services: Record<string, [string, string]> = {
  Torino: [
    "Sportelli tributi · Appuntamenti",
    "https://www.comune.torino.it/schede-informative/appuntamento-sportelli-tributi",
  ],
  Napoli: ["Servizi tributari online", "https://servizionline.comune.napoli.it/web/napoli/servizi-tributari"],
  Milano: [
    "TARI · Verifica i pagamenti",
    "https://servizicrm.comune.milano.it/centro-supporto/KA-01967/Verifica-stato-pagamenti-Tari",
  ],
};
export function Municipalities({ region, city }: { region: Region; city?: City }) {
  const [query, setQuery] = useState("");
  const entries = region.municipalities.filter((item) =>
    city ? item.name === city.name : item.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section className="bg-muted/50 border rounded-xl p-5 space-y-4 self-start">
      <h2 className="text-xl font-bold text-navy">{city ? "Comune di " + city.name : "Portali comunali"}</h2>
      {city && (
        <>
          <dl className="flex flex-wrap gap-5 text-sm">
            {[
              ["Codice catastale", city.cadastre],
              ["Codice ISTAT", city.istat],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd className="font-bold text-lg text-navy">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm">
            Se un avviso riporta il codice catastale, puoi confrontarlo con quello del Comune. Per sapere chi
            chiede il pagamento controlla il mittente.
          </p>
        </>
      )}
      <p className="text-sm leading-relaxed">
        Se la richiesta riguarda un tributo comunale, cerca il Comune indicato sull’atto e la sezione tributi
        del suo sito. Per un prestito bancario parti invece dal contratto e dalle comunicazioni della banca.
      </p>
      {city?.office && (
        <div className="bg-white border-l-4 border-gold p-4 text-sm">
          <p className="font-semibold text-navy">Tributi comunali</p>
          <p className="my-1">Sul sito del Comune cerca la voce</p>
          <p className="text-base font-bold text-navy [overflow-wrap:anywhere]">{city.office}</p>
          <a
            href="https://indicepa.gov.it/ipa-dati/dataset/unita-organizzative"
            className="inline-block text-xs mt-2 underline"
          >
            AgID · Unità organizzative (CC BY 4.0)
          </a>
        </div>
      )}
      {city && services[city.name] && (
        <a href={services[city.name][1]} className={card}>
          {services[city.name][0]}
          <ArrowUpRight aria-hidden className="shrink-0 size-4" />
        </a>
      )}
      {!city && region.municipalities.length > 4 && (
        <label className="block text-sm font-semibold">
          Cerca il Comune
          <input
            type="search"
            className="block mt-2 border rounded-lg w-full px-3 py-3 bg-white"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      )}
      <ul className="divide-y">
        {entries.map((item) => (
          <li key={item.name}>
            <a
              className="flex items-center justify-between py-3 font-semibold text-navy hover:underline"
              href={item.url}
            >
              {item.name} <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </li>
        ))}
      </ul>
      {!entries.length && <p role="status">Comune non in elenco. Puoi comunque contattare lo studio.</p>}
      <p className="text-xs leading-relaxed">
        Codici territoriali da{" "}
        <a
          href="https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/"
          className="underline"
        >
          ISTAT
        </a>
        . Portali comunali da{" "}
        <a className="underline" href="https://indicepa.gov.it/ipa-dati/dataset/enti">
          AgID · Indice PA, Enti
        </a>{" "}
        (CC BY 4.0). Selezione di dicembre 2026.
      </p>
    </section>
  );
}

export function MetroIndex({
  province,
  includeCapital = true,
}: {
  province: string;
  includeCapital?: boolean;
}) {
  const towns = regions
    .flatMap((r) => r.cities)
    .filter((c) => c.province === province && (includeCapital || c.name !== province))
    .sort((a, b) => a.name.localeCompare(b.name, "it"));
  return (
    <details className="rounded-xl border bg-white text-navy">
      <summary className="p-5 font-bold cursor-pointer">
        {includeCapital
          ? province + " e città metropolitana"
          : "Altri comuni della città metropolitana di " + province}{" "}
        ({towns.length})
      </summary>
      <div className="px-5 pb-5 grid gap-x-5 sm:grid-cols-2">
        {towns.map((c) => (
          <Link key={c.path} to={c.path} className="border-t py-3 hover:underline">
            <span className="block font-bold">{c.name}</span>
            <span className="text-sm">{c.title}</span>
          </Link>
        ))}
      </div>
    </details>
  );
}
export default function Territori() {
  const path = useLocation().pathname.replace(/\/$/, "");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const region = regions.find((r) => path === r.path || path.startsWith(r.path + "/"));
  const city = region?.cities.find((c) => c.path === path);
  if (path !== root && (!region || (!city && region.path !== path))) return <NotFound />;

  const normalize = (text: string) =>
    text
      .normalize("NFD")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  const term = normalize(search);
  const words = search.split(/\s+/).map(normalize).filter(Boolean);
  const matches = term
    ? regions
        .flatMap((r) =>
          r.municipalities.flatMap((m) => {
            const c = r.cities.find((c) => c.name === m.name);
            const location = [m.name, r.name, c?.province, c?.cadastre, c?.istat].map((v) =>
              normalize(v ?? ""),
            );
            const topic = [
              c?.title,
              c?.scenario,
              c?.body,
              c && "office" in c ? c.office : "",
              ...(c?.documents ?? []),
            ]
              .join(" ")
              .split(/\s+/)
              .map(normalize);
            return words.every((w) => {
              if (location.some((v) => v.includes(w))) return true;
              // Cerca anche le forme singolari e plurali regolari, per esempio trattenuta e trattenute.
              const stem = w.length >= 6 ? w.replace(/[aeio]$/, "") : w;
              return topic.some((v) => v.startsWith(stem));
            })
              ? [{ name: m.name, region: r.name, path: c?.path ?? r.path, title: c?.title }]
              : [];
          }),
        )
        .sort((a, b) => Number(normalize(b.name) === term) - Number(normalize(a.name) === term))
    : [];
  const area = city ?? region;
  const place = city ?? region?.cities[0];
  const image = place ? cityImage(site, place) : undefined;
  const heading = city
    ? `${service} ${/^a/i.test(city.name) ? "ad" : "a"} ${city.name}`
    : region
      ? `${service} in ${region.name}`
      : "Assistenza per debiti in Piemonte, Campania e Lombardia";
  const description = city
    ? `${city.scenario} Documenti per il colloquio e riferimenti del Comune di ${city.name}.`
    : area
      ? `${heading}. ${area.title}. Documenti per il primo colloquio, guide e riferimenti comunali.`
      : "Parti dalla tua città per preparare il primo colloquio. Seguiamo anche a distanza privati e imprese in tutta Italia.";
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Territori", path: root },
  ];
  if (region) crumbs.push(region);
  if (city) crumbs.push(city);
  const canonical = site + path;
  // Le schede città hanno poche righe proprie e Google non le mostrava: restano
  // online e collegate, ma si indicizzano solo quelle in cittaIndicizzabili.json
  // (lo stesso elenco decide la sitemap). Per riaprirne una, prima un testo locale.
  const soloConsultazione = !!city && !(cittaIndicizzabili as string[]).includes(city.path);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: site + c.path,
    })),
  };
  return (
    <>
      <SEO
        title={heading + " | " + label}
        description={description}
        canonical={canonical}
        robots={soloConsultazione ? "noindex, follow" : undefined}
        image={image?.contentUrl}
        jsonLd={[
          schema,
          {
            "@context": "https://schema.org",
            "@type": area ? "Service" : "CollectionPage",
            name: heading,
            url: canonical,
            description,
            ...(area && {
              image,
              provider: { "@id": site + "/#organization" },
              areaServed: {
                "@type": city ? "City" : "AdministrativeArea",
                name: area.name,
                ...(city && {
                  identifier: { "@type": "PropertyValue", propertyID: "ISTAT", value: city.istat },
                }),
                containedInPlace: city
                  ? {
                      "@type": "AdministrativeArea",
                      name: city.province,
                      containedInPlace: {
                        "@type": "AdministrativeArea",
                        name: region?.name,
                        containedInPlace: { "@type": "Country", name: "Italia" },
                      },
                    }
                  : { "@type": "Country", name: "Italia" },
              },
            }),
          },
        ]}
      />
      <Header onOpenContact={() => setOpen(true)} />
      <main id="contenuto">
        <CityHero key={path} place={place}>
          <nav aria-label="Percorso" className="flex flex-wrap gap-2 text-sm mb-6">
            {crumbs.map((c, i) =>
              i === crumbs.length - 1 ? (
                <span key={c.path} aria-current="page">
                  {c.name}
                </span>
              ) : (
                <span key={c.path}>
                  <Link className="underline underline-offset-4" to={c.path}>
                    {c.name}
                  </Link>{" "}
                  /
                </span>
              ),
            )}
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight max-w-3xl">{heading}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/90">
            {city ? (
              <>
                {city.scenario}{" "}
                <span className="block text-base mt-2 text-white/85">
                  Puoi richiedere un colloquio a distanza.
                </span>
              </>
            ) : area ? (
              "Puoi richiedere un colloquio a distanza. Indica il tipo di debito e la scadenza riportata sull’ultimo atto ricevuto."
            ) : (
              description
            )}
          </p>
          <button
            onClick={() => setOpen(true)}
            className="mt-6 px-5 py-3 bg-gold text-navy rounded-lg font-bold hover:bg-gold-light"
          >
            Richiedi la diagnosi gratuita
          </button>
        </CityHero>
        <div className="max-w-6xl mx-auto px-5 py-10 md:py-14">
          {!region ? (
            <section>
              <label className="block text-lg font-bold text-navy mb-6">
                Cerca per città, provincia, codice o problema
                <input
                  type="search"
                  className="block rounded-lg px-4 py-3 border border-navy/40 mt-2 w-full max-w-xl text-base font-normal"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Es. Torino, L219, trattenute"
                />
              </label>
              {term && (
                <div className="mb-8">
                  <p role="status" className="mb-3">
                    {matches.length
                      ? `Località trovate · ${matches.length}`
                      : "Nessun risultato. Prova con il nome del Comune o una sola parola."}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {matches.map((m) => (
                      <Link key={m.name} to={m.path} className={card}>
                        <span>
                          {m.name} · {m.region}
                          <span className="block text-sm mt-1 font-normal">
                            {m.title ?? "Portali comunali della regione"}
                          </span>
                        </span>
                        <ArrowRight aria-hidden className="size-4 shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              <div className="space-y-3 mb-8">
                {regions.map((r) => (
                  <MetroIndex key={r.path} province={r.cities[0].name} />
                ))}
              </div>
              <h2 className="text-2xl font-bold text-navy mb-6">Scegli una regione</h2>
              <CityCards entries={regions} />
            </section>
          ) : (
            <div className="grid lg:grid-cols-[1.7fr_1fr] gap-10">
              <div className="min-w-0 space-y-8">
                {city ? (
                  <CityCase region={region} city={city} />
                ) : (
                  <section className="space-y-4">
                    <h2 className="text-3xl font-bold text-navy">{region.title}</h2>
                    <p className="text-lg leading-relaxed">{region.body}</p>
                    <p className="border-l-4 border-gold pl-4 font-semibold text-navy">{region.question}</p>
                    <Link className={card} to={guideBase + region.guide}>
                      {guideTitle(region.guide)} <ArrowRight aria-hidden className="shrink-0 size-5" />
                    </Link>
                    <Link className={card} to={guideBase + region.second}>
                      {guideTitle(region.second)} <ArrowRight aria-hidden className="shrink-0 size-5" />
                    </Link>
                  </section>
                )}
                {!city && (
                  <section>
                    <h2 className="text-2xl font-bold text-navy mb-4">Percorsi in {region.name}</h2>
                    <MetroIndex province={region.cities[0].name} />
                    <CityCards compact entries={region.cities} />
                  </section>
                )}
                <Link to={root} className="inline-block underline font-semibold text-navy">
                  Tutte le regioni in elenco
                </Link>
              </div>
              <div className="space-y-5">
                <Link to={guideBase + area.guide} className="block rounded-xl overflow-hidden border group">
                  <div className="overflow-hidden">
                    <img
                      key={area.guide}
                      className="scene-change w-full aspect-[1200/630] object-contain motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
                      loading="lazy"
                      src={"/covers/" + area.guide + "-600.webp"}
                      alt=""
                    />
                  </div>
                  <span className="flex items-center justify-between p-4 gap-3 text-navy font-semibold">
                    {guideTitle(area.guide)} <ArrowRight className="size-5 shrink-0" aria-hidden />
                  </span>
                </Link>
                <Municipalities key={path} region={region} city={city} />
              </div>
            </div>
          )}
          {city && <Nearby city={city} />}
        </div>
      </main>
      <Footer />
      <Contact isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
