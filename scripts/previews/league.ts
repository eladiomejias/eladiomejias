// Preview de fútbol: tabla de posiciones y próximo partido.
import { line, txt } from "../render.ts";
import type { Theme } from "../types.ts";
import { previewFrame } from "./frame.ts";

export function renderLeague(t: Theme): string {
  let p = previewFrame(t);
  p += txt(16, 48, "TABLA DE POSICIONES", { size: 6.5, weight: 500, fill: t.muted, mode: "mono", ls: 0.9 });
  const rows = [
    { width: 72, pts: "15" },
    { width: 64, pts: "12" },
    { width: 58, pts: "10" },
    { width: 52, pts: "08" },
    { width: 46, pts: "06" },
  ];
  rows.forEach((row, i) => {
    const y = 70 + i * 22;
    p += txt(16, y + 3, String(i + 1), { size: 7, fill: t.subtle, mode: "mono" });
    p += `<circle cx="32" cy="${y}" r="5" fill="${i === 0 ? t.accentSoft : t.secondary}" stroke="${i === 0 ? t.accentBorder : t.border}"/>`;
    p += `<rect x="44" y="${y - 3}" width="${row.width}" height="6" rx="3" fill="${i === 0 ? t.accent : t.borderStrong}"${i === 0 ? ' opacity="0.9"' : ""}/>`;
    p += txt(240, y + 3, row.pts, { size: 7.5, weight: 600, fill: i === 0 ? t.accent : t.muted, mode: "mono", anchor: "end" });
    if (i < rows.length - 1) p += line(16, y + 11, 240, y + 11, t.border);
  });
  p += `<rect x="16" y="180" width="224" height="14" rx="4" fill="${t.accentSoft}" stroke="${t.accentBorder}"/>`;
  p += txt(24, 190, "PRÓXIMO PARTIDO · DOM 18:00", { size: 6, weight: 500, fill: t.accent, mode: "mono", ls: 0.5 });
  return p;
}
