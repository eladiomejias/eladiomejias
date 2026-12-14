// Preview de videojuego: escena espacial con HUD.
import { line, txt } from "../render.ts";
import type { Theme } from "../types.ts";
import { previewFrame } from "./frame.ts";

export function renderGame(t: Theme): string {
  let p = previewFrame(t);
  p += `<defs><clipPath id="gameScene"><rect x="1" y="1" width="254" height="202" rx="9"/></clipPath></defs>`;
  p += `<g clip-path="url(#gameScene)">`;
  const stars: Array<[number, number, number, number]> = [
    [12, 48, 1, 0.5],
    [38, 76, 1.4, 0.35],
    [64, 55, 1, 0.3],
    [92, 92, 1.2, 0.4],
    [150, 58, 1, 0.35],
    [176, 88, 1.3, 0.5],
    [204, 54, 1, 0.3],
    [236, 74, 1.2, 0.4],
    [20, 120, 1, 0.25],
    [52, 148, 1.2, 0.35],
    [86, 168, 1, 0.3],
    [120, 128, 1.3, 0.45],
    [160, 150, 1, 0.3],
    [196, 170, 1.2, 0.4],
    [230, 120, 1, 0.35],
    [110, 60, 1, 0.25],
  ];
  for (const [cx, cy, r, o] of stars) {
    p += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${t.fg}" opacity="${o}"/>`;
  }
  p += `<circle cx="238" cy="198" r="52" fill="${t.green}" opacity="0.1"/>`;
  p += `<circle cx="238" cy="198" r="52" fill="none" stroke="${t.greenBorder}" opacity="0.6"/>`;
  p += `</g>`;
  p += `<g transform="translate(116 92)">`;
  p += `<path d="M8 0 L17 16 L8 12 L-1 16 Z" fill="${t.accent}"/>`;
  p += `<circle cx="8" cy="10" r="2" fill="${t.card}"/>`;
  p += `<rect x="5" y="16" width="6" height="5" rx="2" fill="${t.green}" opacity="0.85"/>`;
  p += `</g>`;
  p += line(80, 100, 102, 100, t.borderStrong);
  p += line(74, 110, 96, 110, t.border);
  p += txt(14, 48, "SCORE", { size: 6, weight: 500, fill: t.muted, mode: "mono", ls: 0.8 });
  p += txt(14, 62, "0090", { size: 11, weight: 600, fill: t.fg, mode: "mono" });
  p += txt(242, 48, "LVL 03", { size: 6.5, fill: t.accent, mode: "mono", anchor: "end", ls: 0.8 });
  for (let i = 0; i < 3; i++) {
    p += `<rect x="${14 + i * 22}" y="184" width="16" height="4" rx="2" fill="${i < 2 ? t.green : t.border}"/>`;
  }
  p += txt(242, 190, "2P", { size: 6.5, fill: t.muted, mode: "mono", anchor: "end" });
  return p;
}
