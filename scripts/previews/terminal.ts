// Preview de sistema operativo: terminal y panel de recursos.
import { line, measure, txt } from "../render.ts";
import type { Theme } from "../types.ts";
import { previewFrame } from "./frame.ts";

export function renderTerminal(t: Theme): string {
  let p = previewFrame(t);
  ["Archivo", "Editar", "Ver", "Ayuda"].forEach((label, i) => {
    p += txt(14 + i * 38, 46, label, { size: 6.5, fill: t.muted });
  });
  p += line(0, 52, 256, 52, t.border);
  p += line(150, 60, 150, 192, t.border);
  p += txt(176, 66, "SISTEMA", { size: 6, weight: 500, fill: t.muted, mode: "mono", ls: 0.9 });
  const bars: Array<[string, number]> = [
    ["CPU", 0.62],
    ["RAM", 0.41],
    ["DISCO", 0.28],
  ];
  bars.forEach(([label, value], i) => {
    const y = 82 + i * 28;
    p += txt(176, y, label, { size: 6.5, fill: t.subtle, mode: "mono" });
    p += txt(240, y, `${Math.round(value * 100)}%`, { size: 6.5, fill: t.muted, mode: "mono", anchor: "end" });
    p += `<rect x="176" y="${y + 6}" width="64" height="4" rx="2" fill="${t.border}"/>`;
    p += `<rect x="176" y="${y + 6}" width="${64 * value}" height="4" rx="2" fill="${t.accent}"/>`;
  });
  p += txt(14, 70, "user@linearos:~$ boot", { size: 7, fill: t.secondaryFg, mode: "mono" });
  p += txt(14, 86, "[ ok ] kernel", { size: 7, fill: t.green, mode: "mono" });
  p += txt(14, 102, "[ ok ] escritorio", { size: 7, fill: t.green, mode: "mono" });
  p += txt(14, 118, "[ ok ] ventanas", { size: 7, fill: t.green, mode: "mono" });
  p += txt(14, 142, "$ abrir configuracion", { size: 7, fill: t.accent, mode: "mono" });
  const loading = "cargando módulos...";
  p += txt(14, 157, loading, { size: 6.5, fill: t.muted, mode: "mono" });
  p += `<rect x="${14 + measure(loading, 6.5) + 3}" y="150" width="1.5" height="8" fill="${t.accent}"/>`;
  return p;
}
