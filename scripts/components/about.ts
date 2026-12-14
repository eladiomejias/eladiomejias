// 01 · Sobre mí. Datos y layout en el mismo archivo.
import { card, line, svg, txt, WIDTH } from "../render.ts";
import { cardSection } from "../section.ts";
import type { SectionMeta, Theme } from "../types.ts";

const meta: SectionMeta = { id: "01", title: "Sobre mí", slug: "about" };

const data = {
  eyebrow: "PERFIL",
  paragraphs: [
    [
      "Ingeniero en computación, especialista en el desarrollo de producto,",
      "con más de 8 años de experiencia diseñando, construyendo e",
      "implementando aplicativos web.",
    ],
    [
      "Trabajo principalmente con JavaScript, .NET y SQL, con foco en un",
      "desarrollo robusto, escalable, mantenible y accesible.",
    ],
  ],
  aside: {
    eyebrow: "ACTUALMENTE",
    role: "Supervisor de Operaciones TI",
    baseLabel: "BASE TÉCNICA",
    base: "JavaScript · .NET · SQL",
    years: "8+",
    yearsLabel: "años de experiencia",
  },
};

function renderAbout(t: Theme): string {
  const h = 252;
  const [p1 = [], p2 = []] = data.paragraphs;
  const aside = data.aside;
  const body = `
    ${card(0, 0, WIDTH, h, t)}
    ${txt(28, 48, data.eyebrow, { size: 9.5, weight: 500, fill: t.muted, mode: "mono", ls: 1.3 })}
    ${p1.map((ln, i) => txt(28, 82 + i * 22, ln, { size: 13.5, fill: t.secondaryFg })).join("")}
    ${p2.map((ln, i) => txt(28, 158 + i * 22, ln, { size: 13.5, fill: t.muted })).join("")}
    ${card(612, 26, 240, 200, t, { rx: 10, fill: t.inset })}
    ${txt(632, 54, aside.eyebrow, { size: 9.5, weight: 500, fill: t.muted, mode: "mono", ls: 1.3 })}
    <circle cx="636" cy="80" r="3.5" fill="${t.green}"/>
    ${txt(648, 84, aside.role, { size: 12.5, weight: 500, fill: t.fg })}
    ${line(632, 108, 832, 108, t.border)}
    ${txt(632, 132, aside.baseLabel, { size: 9.5, weight: 500, fill: t.muted, mode: "mono", ls: 1.3 })}
    ${txt(632, 152, aside.base, { size: 12.5, weight: 500, fill: t.secondaryFg })}
    ${line(632, 168, 832, 168, t.border)}
    ${txt(632, 194, aside.years, { size: 20, weight: 600, fill: t.fg, ls: -0.4 })}
    ${txt(668, 194, aside.yearsLabel, { size: 10.5, fill: t.muted })}
  `;
  return svg(WIDTH, h, "Sobre mí: ingeniero en computación con más de 8 años de experiencia en JavaScript, .NET y SQL.", body);
}

export const aboutComponent = cardSection(meta, renderAbout, {
  alt: "Perfil: ingeniero en computación con más de 8 años de experiencia en JavaScript, .NET y SQL.",
});
