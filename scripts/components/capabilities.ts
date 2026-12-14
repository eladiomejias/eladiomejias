// 03 · Capacidades. Datos y layout en el mismo archivo.
import type { IconRef } from "../icons.ts";
import { card, drawIcon, line, svg, txt, WIDTH } from "../render.ts";
import { cardSection } from "../section.ts";
import type { SectionMeta, Theme } from "../types.ts";

interface Capability {
  icon: IconRef;
  title: string;
  lines: string[];
}

const meta: SectionMeta = { id: "03", title: "Capacidades", slug: "capabilities" };

/** Cuatro celdas, en orden 2×2. */
const cells: Capability[] = [
  {
    icon: "ui:code",
    title: "Desarrollo",
    lines: ["Frontend · Backend · APIs · Arquitectura de software"],
  },
  {
    icon: "ui:layout-template",
    title: "Producto",
    lines: ["Diseño de interfaces · Gestión de proyectos", "Consultoría TI"],
  },
  {
    icon: "ui:sparkles",
    title: "Innovación",
    lines: ["Inteligencia artificial · Automatización", "Nuevas tecnologías"],
  },
  {
    icon: "ui:users",
    title: "Equipos",
    lines: ["Gestión y formación de equipos de desarrollo"],
  },
];

function renderCapabilities(t: Theme): string {
  const h = 232;
  const positions = [
    { x: 28, y: 26 },
    { x: 460, y: 26 },
    { x: 28, y: 128 },
    { x: 460, y: 128 },
  ];
  let content = "";
  cells.forEach((cell, i) => {
    const pos = positions[i];
    if (!pos) return;
    content += `<rect x="${pos.x + 0.5}" y="${pos.y + 0.5}" width="35" height="35" rx="9" fill="${t.secondary}" stroke="${t.border}"/>`;
    content += drawIcon(cell.icon, pos.x + 9, pos.y + 9, 18, t.muted);
    content += txt(pos.x + 48, pos.y + 20, cell.title, { size: 14, weight: 600, fill: t.fg, ls: -0.1 });
    cell.lines.forEach((ln, j) => {
      content += txt(pos.x + 48, pos.y + 44 + j * 19, ln, { size: 12.5, fill: t.muted });
    });
  });
  content += line(444, 26, 444, 206, t.border);
  content += line(28, 116, 852, 116, t.border);
  const body = `${card(0, 0, WIDTH, h, t)}${content}`;
  return svg(WIDTH, h, "Capacidades: desarrollo, producto, innovación y equipos.", body);
}

export const capabilitiesComponent = cardSection(meta, renderCapabilities, {
  alt: "Capacidades: desarrollo, producto, innovación y equipos",
});
