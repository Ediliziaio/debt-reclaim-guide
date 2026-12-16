import { loadArticle } from "./data/articlesContent";
import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import type { RouteRecord } from "vite-react-ssg";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { articlesMeta } from "./data/articlesMeta";
import { CATEGORY_HUBS } from "./data/categories";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const fragment = window.location.hash.slice(1);
    const target = fragment && document.getElementById(fragment);
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
};

function RootLayout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

const loadTerritori = async () => ({ Component: (await import("./pages/Territori")).default });

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Index /> },
      { path: "territori", lazy: loadTerritori },
      {
        path: "territori/:regione",
        lazy: loadTerritori,
        getStaticPaths: async () => (await import("./data/territori.json")).default.map(r => r.path),
      },
      {
        path: "territori/:regione/:citta",
        lazy: loadTerritori,
        getStaticPaths: async () => (await import("./data/territori.json")).default
          .flatMap(r => r.cities.map(c => c.path)).filter(path => path.startsWith("/territori/")),
      },
      { path: "chi-siamo", lazy: async () => ({ Component: (await import("./pages/ChiSiamo")).default }) },
      { path: "metodo", lazy: async () => ({ Component: (await import("./pages/Metodo")).default }) },
      { path: "servizi", lazy: async () => ({ Component: (await import("./pages/Servizi")).default }) },
      { path: "casi-risolti", lazy: async () => ({ Component: (await import("./pages/CasiRisolti")).default }) },
      { path: "risorse", lazy: async () => ({ Component: (await import("./pages/Risorse")).default }) },
      {
        // Hub tematici: la pagina che compete sulle query di categoria e
        // raccoglie il cluster di articoli sotto di sé.
        path: "risorse/categoria/:slug",
        lazy: async () => ({ Component: (await import("./pages/CategoriaRisorse")).default }),
        getStaticPaths: () => CATEGORY_HUBS.map((c) => `/risorse/categoria/${c.slug}`),
      },
      {
        path: "risorse/:slug",
        loader: loadArticle,
        lazy: async () => ({ Component: (await import("./pages/Articolo")).default }),
        getStaticPaths: () => articlesMeta.map((a) => `/risorse/${a.slug}`),
      },
      { path: "glossario", lazy: async () => ({ Component: (await import("./pages/Glossario")).default }) },
      { path: "contatti", lazy: async () => ({ Component: (await import("./pages/Contatti")).default }) },
      { path: "quiz", lazy: async () => ({ Component: (await import("./pages/Quiz")).default }) },
      { path: "post-consulenza", lazy: async () => ({ Component: (await import("./pages/PostConsulenza")).default }) },
      { path: "pre-diagnosi", lazy: async () => ({ Component: (await import("./pages/PreDiagnosi")).default }) },
      { path: "privacy", lazy: async () => ({ Component: (await import("./pages/Privacy")).default }) },
      { path: "cookie", lazy: async () => ({ Component: (await import("./pages/CookiePolicy")).default }) },
      { path: "note-legali", lazy: async () => ({ Component: (await import("./pages/NoteLegali")).default }) },
      // Local SEO landing pages — one prerendered page per office city.
      { path: "studio-legale-napoli", lazy: async () => ({ Component: (await import("./pages/StudioLegaleCitta")).default }) },
      { path: "studio-legale-torino", lazy: async () => ({ Component: (await import("./pages/StudioLegaleCitta")).default }) },
      // Rotta esplicita: serve solo a far generare dist/404.html, che Vercel
      // usa come pagina di errore del sito. Senza, un URL inesistente mostra
      // la schermata di default della piattaforma — visitatore perso e
      // nessun rimando al resto del sito.
      { path: "404", element: <NotFound /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
