import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import signature from "@/assets/authority-legal.jpg";

const steps = [
  {
    title: "La prima diagnosi",
    desc: "Partiamo dagli atti ricevuti e dai pagamenti già fatti. Ricostruiamo insieme quanto devi, a chi e quali scadenze hai davanti.",
    photo: "/covers/elenco-debiti-documenti-colloquio.webp",
  },
  {
    title: "Il confronto tra le opzioni",
    desc: "Mettiamo a confronto entrate, spese e rate. Ti spieghiamo le alternative da valutare, i costi e i documenti ancora da recuperare.",
    photo: "/covers/centrale-rischi-sic-confrontare-report.webp",
  },
  {
    title: "L’incarico",
    desc: "Se decidi di procedere, definiamo insieme le attività da svolgere. Prepariamo le comunicazioni e gli eventuali atti da depositare.",
    photo: signature,
  },
  {
    title: "Il seguito della pratica",
    desc: "Ti aggiorniamo sulle risposte ricevute e sugli impegni previsti. Se c’è un piano di pagamento, rivediamo con te importi e scadenze.",
    photo: "/covers/nuovo-iban-sollecito-verifica-beneficiario.webp",
  },
];

export default function TDProcessFlow() {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const [lastPhoto, setLastPhoto] = useState(steps[0].photo);
  return (
    <section className="process-story bg-[#102339] py-12 md:py-20 text-white" aria-label="Come lavoriamo">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-xs font-bold tracking-[.18em] uppercase text-gold">Il metodo dello studio</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mt-4 mb-8">
            Dal primo colloquio alla gestione del debito.
          </h2>
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 items-center">
          <div className="step-photo relative overflow-hidden rounded-xl bg-navy aspect-[2/1] lg:aspect-[5/4]">
            {/* Keep the last frame visible until the incoming photo has decoded. */}
            {lastPhoto && lastPhoto !== step.photo && (
              <img src={lastPhoto} alt="" className="absolute inset-0 size-full object-cover" />
            )}
            <img
              key={step.photo}
              onAnimationEnd={() => setLastPhoto(step.photo)}
              src={step.photo}
              alt=""
              loading="lazy"
              decoding="async"
              className="relative size-full object-cover"
              onLoad={(event) => event.currentTarget.classList.add("scene-change")}
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent p-4 md:p-6 pt-10">
              <span className="text-sm tracking-widest tabular-nums" aria-hidden>
                0{index + 1} / 04
              </span>
              <div className="flex gap-2">
                {[-1, 1].map((delta) => (
                  <button
                    key={delta}
                    type="button"
                    className="grid place-items-center size-11 bg-white text-navy rounded-full hover:bg-gold focus-visible:ring-4 ring-gold"
                    aria-label={delta < 0 ? "Fase precedente" : "Fase successiva"}
                    onClick={() => setIndex((i) => (i + delta + steps.length) % steps.length)}
                  >
                    {delta < 0 ? <ChevronLeft /> : <ChevronRight />}
                  </button>
                ))}
              </div>
            </div>
            <div aria-hidden className="absolute bottom-0 inset-x-0 h-1 bg-white/25">
              <div
                className="h-full origin-left bg-gold motion-safe:transition-transform duration-500"
                style={{ transform: `scaleX(${(index + 1) / steps.length})` }}
              />
            </div>
          </div>
          <div>
            {steps.map((s, i) => (
              <div key={s.title} className="border-t border-white/20 last:border-b">
                <h3>
                  <button
                    type="button"
                    aria-pressed={i === index}
                    onClick={() => setIndex(i)}
                    className="flex w-full items-center gap-4 py-4 text-left text-lg md:text-xl font-bold hover:text-gold aria-pressed:text-gold"
                  >
                    <span className="text-sm tabular-nums font-normal">0{i + 1}</span> {s.title}
                  </button>
                </h3>
                <p hidden={i !== index} className="step-body pl-8 pb-5 text-white/85 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
            <span className="sr-only" aria-live="polite">
              {step.title}. {step.desc}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
