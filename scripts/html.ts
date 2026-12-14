// Helpers de HTML para construir el README desde TypeScript.
// GitHub elimina `style` y `class`, así que el espaciado se hace con <br>.

/** Separación vertical entre bloques de una sección. */
export const BLOCK_GAP = "<br /><br />";

export interface PictureOptions {
  /** Nombre base del asset, sin -dark/-light ni .svg */
  base: string;
  alt: string;
  width?: number;
  height?: number;
}

const escAttr = (s: string): string =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function indent(text: string, spaces: number): string {
  const pad = " ".repeat(spaces);
  return text
    .split("\n")
    .map((line) => (line ? pad + line : line))
    .join("\n");
}

/** <picture> con variante clara y oscura del mismo SVG. */
export function themedPicture({ base, alt, width, height }: PictureOptions): string {
  const size = [width ? `width="${width}"` : "", height ? `height="${height}"` : ""]
    .filter(Boolean)
    .join(" ");
  return [
    "<picture>",
    `  <source media="(prefers-color-scheme: dark)" srcset="./assets/${base}-dark.svg" />`,
    `  <source media="(prefers-color-scheme: light)" srcset="./assets/${base}-light.svg" />`,
    `  <img src="./assets/${base}-dark.svg" alt="${escAttr(alt)}"${size ? ` ${size}` : ""} />`,
    "</picture>",
  ].join("\n");
}

/** Envuelve contenido en un enlace. */
export function link(href: string, content: string): string {
  return `<a href="${href}">\n${indent(content, 2)}\n</a>`;
}

/** Bloque de sección: un div centrado que agrupa su contenido y espacios. */
export function sectionBlock(content: string): string {
  return `<div align="center">\n${indent(content, 2)}\n</div>`;
}
