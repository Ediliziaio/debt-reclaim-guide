import { BarChart3, TrendingDown, Target, Sparkles } from "lucide-react";
import Reveal from "./Reveal";

type Datum = {
  name: string;
  value: number;
  desc: string;
  highlight?: boolean;
};

const data: Datum[] = [
  {
    name: "Concordato minore",
    value: 70,
    desc: "Per ex-imprenditori e professionisti. Ristrutturazione del debito con omologa del Tribunale.",
  },
  {
    name: "Piano del consumatore",
    value: 75,
    desc: "Privati con reddito stabile. Proposta di pagamento parziale omologata senza voto dei creditori.",
  },
  {
    name: "Liquidazione controllata",
    value: 80,
    desc: "Cessione del patrimonio in cambio della cancellazione del debito residuo.",
  },
  {
    name: "Esdebitazione dell'incapiente",
    value: 100,
    desc: "Per chi non ha né patrimonio né reddito sufficiente. Cancellazione integrale dei debiti.",
    highlight: true,
  },
  {
    name: "Composizione negoziata",
    value: 55,
    desc: "Strumento riservato per imprese in difficoltà. Trattativa assistita con un esperto indipendente.",
  },
  {
    name: "Rottamazione quater",
    value: 35,
    desc: "Definizione agevolata delle cartelle: niente sanzioni né interessi di mora.",
  },
];

const average = Math.round(data.reduce((s, d) => s + d.value, 0) / data.length);
const top = data.reduce((acc, d) => (d.value > acc.value ? d : acc), data[0]);

const TDStatsChart = () => {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="grid lg:grid-cols-[1fr_auto] gap-6 items-end mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gold/15 text-navy rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                <BarChart3 className="w-3.5 h-3.5 text-gold-dark" />
                Indicazioni di mercato
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-navy mb-4 leading-tight">
                Riduzione media per <span className="text-gold-dark">strumento normativo</span>.
              </h2>
              <p className="text-foreground/70 text-lg leading-relaxed">
                Valori medi di riduzione del debito originario rilevati nei casi seguiti dallo studio. I dati sono indicativi e dipendono dalla singola posizione: non costituiscono garanzia di risultati analoghi.
              </p>
            </div>
          </div>
        </Reveal>

        {/* KPI cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <Reveal delay={0} direction="scale">
            <div className="bg-gradient-to-br from-navy to-navy-light rounded-2xl p-6 text-white">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-4 h-4 text-gold" />
                <span className="text-xs font-bold uppercase tracking-wider text-gold">Riduzione media</span>
              </div>
              <div className="text-4xl font-black text-white mb-1">{average}%</div>
              <p className="text-sm text-white/70 leading-relaxed">
                Riduzione media calcolata sui 6 strumenti più utilizzati nello studio.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} direction="scale">
            <div className="bg-gradient-to-br from-gold to-gold-dark rounded-2xl p-6 text-navy">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-navy" />
                <span className="text-xs font-bold uppercase tracking-wider">Massima efficacia</span>
              </div>
              <div className="text-4xl font-black mb-1">{top.value}%</div>
              <p className="text-sm leading-relaxed">
                <strong>{top.name}</strong> — cancellazione integrale per chi è in condizione di incapienza.
              </p>
            </div>
          </Reveal>

          <Reveal delay={240} direction="scale">
            <div className="bg-white rounded-2xl p-6 border-2 border-border">
              <div className="flex items-center gap-2 mb-3">
                <TrendingDown className="w-4 h-4 text-gold-dark" />
                <span className="text-xs font-bold uppercase tracking-wider text-foreground/60">Strumenti disponibili</span>
              </div>
              <div className="text-4xl font-black text-navy mb-1">{data.length}</div>
              <p className="text-sm text-foreground/70 leading-relaxed">
                Procedure attivabili a seconda della situazione patrimoniale e dei creditori.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Chart */}
        <Reveal>
          <div className="bg-muted/40 rounded-2xl p-6 lg:p-8 border border-border">
            <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
              <h3 className="font-bold text-navy">Confronto tra strumenti</h3>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 rounded bg-navy" />
                  <span className="text-foreground/70">Procedure ordinarie</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 rounded bg-gold" />
                  <span className="text-foreground/70">Cancellazione integrale</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-6 border-t-2 border-dashed border-foreground/50" />
                  <span className="text-foreground/70">Media ({average}%)</span>
                </span>
              </div>
            </div>

            <ul className="space-y-5">
              {data.map(({ name, value, highlight }) => (
                <li key={name}>
                  <div className="flex justify-between gap-3 font-semibold text-navy">
                    <span>{name}</span><span>{value}%</span>
                  </div>
                  <div aria-hidden className="relative mt-2 h-3 bg-navy/10 rounded-full">
                    <div className={highlight ? "h-full rounded-full bg-gold" : "h-full rounded-full bg-navy"} style={{ width: `${value}%` }} />
                    <span className="absolute -inset-y-1 border-l-2 border-dashed border-foreground ring-1 ring-white" style={{ left: `${average}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-xs text-foreground/50 mt-5 italic leading-relaxed">
              <strong className="text-foreground/70 not-italic">Fonte:</strong> elaborazione interna su pratiche seguite dallo studio. I valori riflettono le riduzioni medie ottenute e variano in base a entità del debito, patrimonio, reddito, natura dei creditori e tempistica di intervento.
            </p>
          </div>
        </Reveal>

        {/* Brief description grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
          {data.map((d, i) => (
            <Reveal key={d.name} delay={i * 60}>
              <div className="bg-white rounded-xl p-4 border border-border flex items-start gap-3 h-full">
                <div
                  className={`w-1.5 h-full min-h-[40px] rounded-full shrink-0 ${
                    d.highlight ? "bg-gold" : "bg-navy/60"
                  }`}
                />
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h4 className="font-bold text-navy text-sm">{d.name}</h4>
                    <span className={`text-sm font-black ${d.highlight ? "text-gold-dark" : "text-navy"}`}>
                      {d.value}%
                    </span>
                  </div>
                  <p className="text-xs text-foreground/70 leading-relaxed">{d.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TDStatsChart;
