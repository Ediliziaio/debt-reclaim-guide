import { Link } from "react-router-dom";
import { ArrowRight, LockKeyhole, Landmark, BriefcaseBusiness, Users, FileText } from "lucide-react";
import heroImage from "@/assets/hero-lawyer.jpg";

const areas = [
  { icon: Users, name: "Privati", issue: "Rate e finanziamenti", id: "privati" },
  { icon: BriefcaseBusiness, name: "Imprese", issue: "Debiti e liquidità", id: "imprese" },
  { icon: Landmark, name: "Fisco", issue: "Cartelle e accertamenti", id: "tributario" },
  { icon: FileText, name: "Pignoramenti", issue: "Stipendio e conto", id: "pignoramenti" },
];

export default function TDHero({ onOpenContact }: { onOpenContact: () => void }) {
  return (
    <section className="justice-scene text-navy">
      <div className="container mx-auto px-5 py-8 md:py-14">
        <div className="grid items-center lg:grid-cols-[1.3fr_1fr] lg:gap-10">
          <div>
            <p className="flex gap-3 items-center text-xs uppercase tracking-[.14em] font-bold">
              <span className="gold-stroke h-0.5 w-9 bg-gold-dark" /> Assistenza in tutta Italia
            </p>
            <h1 className="mt-5 text-[clamp(2.2rem,4.6vw,4.5rem)] font-bold leading-[1.05] tracking-tight">
              Una via legale per
              <br /> gestire i tuoi{" "}
              <span className="relative whitespace-nowrap">
                debiti.
                <svg aria-hidden className="ink-line" viewBox="0 0 200 18" preserveAspectRatio="none">
                  <path
                    pathLength="1"
                    d="M3 14Q76 -2 197 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-xl leading-relaxed">
              Avvocati e commercialisti esaminano con te gli importi, le scadenze e gli atti ricevuti per
              capire quali soluzioni puoi valutare.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                onClick={onOpenContact}
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-navy hover:bg-navy-light text-white font-semibold px-5 min-h-14 w-full sm:w-auto"
              >
                Richiedi la diagnosi gratuita <ArrowRight className="size-5 text-gold" aria-hidden />
              </button>
              <Link to="/metodo" className="underline underline-offset-4 font-semibold py-2">
                Come funziona
              </Link>
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm">
              <LockKeyhole className="size-4" aria-hidden /> Colloquio riservato e senza impegno
            </p>
          </div>
          <div className="justice-photo" aria-hidden>
            <picture>
              <source
                media="(max-width: 1023px)"
                srcSet="/covers/elenco-debiti-documenti-colloquio-600.webp"
              />
              <img src={heroImage} alt="" {...{ fetchpriority: "high" }} />
            </picture>
            <svg viewBox="0 0 500 420" preserveAspectRatio="none" fill="none" stroke="currentColor">
              <path pathLength="1" d="M12 406 V245 A238 232 0 0 1 488 245 V406" strokeWidth="1.6" />
              <path pathLength="1" d="M2 395 V245 A248 242 0 0 1 498 245 V395" opacity=".58" />
              <circle cx="12" cy="406" r="5" fill="currentColor" />
              <circle cx="488" cy="406" r="5" fill="currentColor" />
            </svg>
          </div>
        </div>
        <div className="mt-7 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {areas.map(({ icon: Icon, name, issue, id }) => (
            <Link
              key={id}
              to={`/servizi#${id}`}
              className="scene-link bg-white border border-navy/10 hover:border-navy rounded-xl p-3 sm:p-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <Icon className="size-5" aria-hidden />
                <ArrowRight className="size-5" aria-hidden />
              </div>
              <h2 className="font-bold text-base sm:text-xl">{name}</h2>
              <p className="text-sm mt-1 text-navy/85">{issue}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
