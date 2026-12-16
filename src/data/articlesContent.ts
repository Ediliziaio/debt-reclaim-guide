import type { LoaderFunctionArgs } from "react-router-dom";
import type { Article } from "./articles";

// Isolate the dynamic imports from metadata so SSG does not preload the whole library.
const loaders = import.meta.glob<Article>("./articles/*.ts", { import: "article" });

export async function loadArticle({ params }: LoaderFunctionArgs) {
  const load = loaders[`./articles/${params.slug}.ts`];
  return load ? load() : null;
}
