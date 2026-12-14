// Preview de noticias: portada con sidebar y tarjetas.
import { line } from "../render.ts";
import type { Theme } from "../types.ts";
import { previewFrame } from "./frame.ts";

export function renderNews(t: Theme): string {
  let p = previewFrame(t);
  p += line(56, 32, 56, 204, t.border);
  for (let i = 0; i < 4; i++) {
    p += `<rect x="14" y="${48 + i * 18}" width="30" height="5" rx="2.5" fill="${i === 0 ? t.accentStrong : t.borderStrong}"${i === 0 ? ' opacity="0.8"' : ""}/>`;
  }
  p += `<rect x="70" y="46" width="116" height="50" rx="6" fill="${t.accentSoft}" stroke="${t.accentBorder}"/>`;
  p += `<rect x="82" y="58" width="60" height="5" rx="2.5" fill="${t.accent}"/>`;
  p += `<rect x="82" y="70" width="88" height="5" rx="2.5" fill="${t.accent}" opacity="0.55"/>`;
  p += `<rect x="82" y="82" width="42" height="5" rx="2.5" fill="${t.accent}" opacity="0.35"/>`;
  p += `<rect x="70" y="106" width="156" height="5" rx="2.5" fill="${t.borderStrong}"/>`;
  p += `<rect x="70" y="118" width="128" height="5" rx="2.5" fill="${t.borderStrong}"/>`;
  p += `<rect x="70" y="130" width="146" height="5" rx="2.5" fill="${t.borderStrong}"/>`;
  p += `<rect x="70" y="150" width="72" height="40" rx="6" fill="${t.preview}" stroke="${t.border}"/>`;
  p += `<rect x="150" y="150" width="72" height="40" rx="6" fill="${t.preview}" stroke="${t.border}"/>`;
  p += `<rect x="80" y="160" width="40" height="4" rx="2" fill="${t.muted}"/>`;
  p += `<rect x="160" y="160" width="40" height="4" rx="2" fill="${t.muted}"/>`;
  return p;
}
