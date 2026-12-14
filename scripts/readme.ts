// Construye el README.md a partir de la lista de componentes.
import { components } from "./components/index.ts";

/** Separación entre componentes. */
const SECTION_GAP = "<br /><br />";

/** Devuelve el README completo: un div por componente. */
export function renderReadme(): string {
  const blocks = components.map((component) => component.markup());

  return `<!-- Generado por scripts/generate.ts. Edita scripts/site.ts y scripts/components/. -->
${blocks.join(`\n\n${SECTION_GAP}\n\n`)}
`;
}
