// Primitivas de dibujo compartidas por todos los componentes.
// Este archivo no contiene contenido editable: cada texto vive en su componente.
import { TECH_ICONS, UI_ICONS } from "./icons.ts";
import type { IconRef, TechIcon, UiIcon } from "./icons.ts";
import type { Theme } from "./types.ts";

export const FONT = "Inter, Geist, Segoe UI, Helvetica, Arial, sans-serif";
export const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
/** Ancho común de las tarjetas y encabezados. */
export const WIDTH = 880;

/* ------------------------------------------------------------------ */
/* Texto y medidas                                                     */
/* ------------------------------------------------------------------ */

const NARROW = new Set([..."iljtfrI.,:;!|'’()[]{}·"]);
const WIDE = new Set([..."mwMW@%"]);

/** Aproxima el ancho de un texto sin depender de una fuente instalada. */
export function measure(str: string, size: number, weight = 400): number {
  let em = 0;
  for (const ch of str) {
    if (ch === " ") em += 0.28;
    else if (NARROW.has(ch)) em += 0.34;
    else if (WIDE.has(ch)) em += 0.86;
    else if (ch >= "A" && ch <= "Z") em += 0.68;
    else if (ch >= "0" && ch <= "9") em += 0.58;
    else em += 0.55;
  }
  if (weight >= 600) em *= 1.035;
  else if (weight >= 500) em *= 1.015;
  return em * size;
}

/** Ajusta un texto a un ancho máximo y devuelve las líneas. */
export function wrapText(text: string, maxWidth: number, size = 13.5, weight = 400): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (line && measure(next, size, weight) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

const esc = (s: string): string =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Envuelve un cuerpo SVG con sus dimensiones y etiqueta accesible. */
export function svg(w: number, h: number, label: string, body: string, defs = ""): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" role="img" aria-label="${esc(label)}">${defs}${body}</svg>\n`;
}

export interface TextOptions {
  size?: number;
  weight?: number;
  fill?: string;
  mode?: "sans" | "mono";
  anchor?: "start" | "middle" | "end";
  ls?: number;
  opacity?: number;
}

/** Texto SVG con la tipografía y el color del tema. */
export function txt(
  x: number,
  y: number,
  str: string,
  {
    size = 14,
    weight = 400,
    fill = "#000000",
    mode = "sans",
    anchor = "start",
    ls = 0,
    opacity = 1,
  }: TextOptions = {},
): string {
  const fam = mode === "mono" ? MONO : FONT;
  return `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${ls ? ` letter-spacing="${ls}"` : ""}${opacity !== 1 ? ` opacity="${opacity}"` : ""}>${esc(str)}</text>`;
}

/* ------------------------------------------------------------------ */
/* Iconos                                                              */
/* ------------------------------------------------------------------ */

function simpleIcon(key: TechIcon, x: number, y: number, size: number, fill: string): string {
  const path = TECH_ICONS[key];
  return `<g transform="translate(${x} ${y}) scale(${size / 24})"><path d="${path}" fill="${fill}"/></g>`;
}

/** Icono de interfaz (Lucide) como trazo SVG. */
export function uiIcon(key: UiIcon, x: number, y: number, size: number, color: string, sw = 2): string {
  const inner = UI_ICONS[key];
  return `<g transform="translate(${x} ${y}) scale(${size / 24})" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;
}

/** Dibuja un icono a partir de una referencia "tech:..." o "ui:...". */
export function drawIcon(icon: IconRef | undefined, x: number, y: number, size: number, color: string): string {
  if (!icon) return "";
  if (icon.startsWith("tech:")) return simpleIcon(icon.slice(5) as TechIcon, x, y, size, color);
  if (icon.startsWith("ui:")) return uiIcon(icon.slice(3) as UiIcon, x, y, size, color, 1.9);
  return "";
}

/* ------------------------------------------------------------------ */
/* Formas y controles                                                  */
/* ------------------------------------------------------------------ */

export interface CardOptions {
  rx?: number;
  fill?: string;
  stroke?: string;
  extra?: string;
}

/** Rectángulo redondeado con el borde del tema. */
export function card(
  x: number,
  y: number,
  w: number,
  h: number,
  t: Theme,
  { rx = 12, fill = t.card, stroke = t.border, extra = "" }: CardOptions = {},
): string {
  return `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="${rx}" fill="${fill}" stroke="${stroke}"${extra}/>`;
}

export function line(x1: number, y1: number, x2: number, y2: number, color: string, opacity = 1): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}"${opacity !== 1 ? ` stroke-opacity="${opacity}"` : ""}/>`;
}

export interface BadgeOptions {
  variant?: "secondary" | "outline" | "accent" | "success";
  icon?: IconRef;
  dot?: boolean;
  h?: number;
  fs?: number;
  pad?: number;
}

/** Etiqueta pequeña tipo shadcn (badge). */
export function badge(
  x: number,
  y: number,
  label: string,
  t: Theme,
  { variant = "secondary", icon, dot, h = 26, fs = 12, pad = 10 }: BadgeOptions = {},
): { w: number; svg: string } {
  const iconSize = 12;
  const gap = 6;
  const inner = icon ? iconSize + gap : dot ? 9 : 0;
  const w = Math.ceil(pad * 2 + inner + measure(label, fs, 500));
  let bg = t.secondary;
  let stroke = t.border;
  let fg = t.secondaryFg;
  let mark = t.muted;
  if (variant === "outline") {
    bg = "none";
    stroke = t.borderStrong;
    fg = t.muted;
  } else if (variant === "accent") {
    bg = t.accentSoft;
    stroke = t.accentBorder;
    fg = t.accent;
    mark = t.accent;
  } else if (variant === "success") {
    bg = t.greenSoft;
    stroke = t.greenBorder;
    fg = t.green;
    mark = t.green;
  }
  const cy = y + h / 2;
  let parts = `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="6" fill="${bg}" stroke="${stroke}"/>`;
  let tx = x + pad;
  if (dot) {
    parts += `<circle cx="${tx + 3.5}" cy="${cy}" r="3.5" fill="${mark}"/>`;
    tx += 9;
  } else if (icon) {
    parts += drawIcon(icon, tx, cy - iconSize / 2, iconSize, mark);
    tx += iconSize + gap;
  }
  parts += txt(tx, cy + fs * 0.35, label, { size: fs, weight: 500, fill: fg });
  return { w, svg: parts };
}

export interface ChipOptions {
  icon?: IconRef;
  h?: number;
  fs?: number;
  variant?: "secondary" | "outline";
}

/** Chip de tecnología con icono opcional. */
export function chip(
  x: number,
  y: number,
  label: string,
  t: Theme,
  { icon, h = 30, fs = 12.5, variant = "secondary" }: ChipOptions = {},
): { w: number; svg: string } {
  const pad = 11;
  const iconSize = 14;
  const gap = 7;
  const w = Math.ceil(pad * 2 + (icon ? iconSize + gap : 0) + measure(label, fs, 500));
  let bg = t.secondary;
  let stroke = t.border;
  let fg = t.secondaryFg;
  if (variant === "outline") {
    bg = "none";
    stroke = t.borderStrong;
    fg = t.muted;
  }
  let parts = `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="7" fill="${bg}" stroke="${stroke}"/>`;
  let tx = x + pad;
  if (icon) {
    parts += drawIcon(icon, tx, y + (h - iconSize) / 2, iconSize, t.muted);
    tx += iconSize + gap;
  }
  parts += txt(tx, y + h / 2 + fs * 0.35, label, { size: fs, weight: 500, fill: fg });
  return { w, svg: parts };
}

export interface ButtonOptions {
  icon?: IconRef;
  variant?: "primary" | "outline";
}

/** Botón tipo shadcn (36 px de alto). */
export function button(label: string, t: Theme, { icon, variant = "outline" }: ButtonOptions = {}): {
  w: number;
  h: number;
  svg: string;
} {
  const h = 36;
  const pad = 16;
  const iconSize = 14;
  const gap = 8;
  const w = Math.ceil(pad * 2 + (icon ? iconSize + gap : 0) + measure(label, 13.5, 500));
  const primary = variant === "primary";
  const fill = primary ? t.primary : "none";
  const stroke = primary ? t.primary : t.borderStrong;
  const fg = primary ? t.primaryFg : t.fg;
  const mark = primary ? t.primaryFg : t.muted;
  let parts = `<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="8" fill="${fill}" stroke="${stroke}"/>`;
  let tx = pad;
  if (icon) {
    parts += drawIcon(icon, tx, (h - iconSize) / 2, iconSize, mark);
    tx += iconSize + gap;
  }
  parts += txt(tx, h / 2 + 4.8, label, { size: 13.5, weight: 500, fill: fg });
  return { w, h, svg: parts };
}
