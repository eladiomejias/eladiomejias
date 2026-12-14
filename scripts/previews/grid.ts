// Preview de portafolio: grilla de accesos.
import type { UiIcon } from "../icons.ts";
import { card, txt, uiIcon } from "../render.ts";
import type { Theme } from "../types.ts";
import { previewFrame } from "./frame.ts";

export function renderGrid(t: Theme): string {
  let p = previewFrame(t);
  const cells: Array<{ icon: UiIcon; label: string; x: number; y: number }> = [
    { icon: "layout-template", label: "Interfaces", x: 14, y: 44 },
    { icon: "code", label: "Desarrollo", x: 132, y: 44 },
    { icon: "sparkles", label: "Innovación", x: 14, y: 124 },
    { icon: "globe", label: "Portafolio", x: 132, y: 124 },
  ];
  for (const cell of cells) {
    p += card(cell.x, cell.y, 110, 68, t, { rx: 6, fill: t.preview, stroke: t.border });
    p += `<rect x="${cell.x + 10}" y="${cell.y + 10}" width="20" height="20" rx="5" fill="${t.secondary}" stroke="${t.border}"/>`;
    p += uiIcon(cell.icon, cell.x + 14, cell.y + 14, 12, t.muted, 1.9);
    p += txt(cell.x + 10, cell.y + 47, cell.label, { size: 8, weight: 500, fill: t.fg });
  }
  return p;
}
