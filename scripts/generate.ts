// Generador de los SVG y del README.
// Uso: `npm run generate` (o `npx tsx scripts/generate.ts`).
//
// Identidad:   ./site.ts
// Componentes: ./components/ (uno por archivo, con sus datos y su div)
// Primitivas:  ./render.ts
// HTML:        ./html.ts
// Mockups:     ./previews/
import { mkdirSync, writeFileSync } from "node:fs";
import { components } from "./components/index.ts";
import { renderReadme } from "./readme.ts";
import { renderSectionHeader } from "./section.ts";
import { themes } from "./theme.ts";
import type { Mode } from "./types.ts";

const OUT = new URL("../assets/", import.meta.url);
mkdirSync(OUT, { recursive: true });

const modes: Mode[] = ["dark", "light"];

for (const mode of modes) {
  const t = themes[mode];
  const files: Record<string, string> = {};

  for (const component of components) {
    if (component.meta) {
      files[`section-${component.meta.slug}-${mode}.svg`] = renderSectionHeader(component.meta, t);
    }
    Object.assign(files, component.files(t, mode));
  }

  for (const [filename, content] of Object.entries(files)) {
    writeFileSync(new URL(filename, OUT), content, "utf8");
  }

  console.log(`✓ ${mode}: ${Object.keys(files).length} SVG`);
}

writeFileSync(new URL("../README.md", import.meta.url), renderReadme(), "utf8");
console.log("✓ README.md actualizado");
console.log("Listo. Assets generados en ./assets/");
