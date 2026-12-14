// Encabezado numerado y helper para secciones de una sola tarjeta.
import { BLOCK_GAP, link, sectionBlock, themedPicture } from "./html.ts";
import { line, svg, txt, WIDTH } from "./render.ts";
import type { Component, SectionMeta, Theme } from "./types.ts";

/** Encabezado "01 · Sobre mí" que abre cada sección del README. */
export function renderSectionHeader(meta: SectionMeta, t: Theme): string {
  const body = `
    ${txt(0, 35, meta.id, { size: 11, weight: 500, fill: t.muted, mode: "mono", ls: 1.4 })}
    ${txt(44, 35, meta.title, { size: 18, weight: 600, fill: t.fg, ls: -0.2 })}
    ${line(0, 55.5, WIDTH, 55.5, t.border)}
  `;
  return svg(WIDTH, 56, `${meta.id} - ${meta.title}`, body);
}

export interface CardSectionOptions {
  /** Texto alternativo de la tarjeta en el README. */
  alt: string;
  /** Enlace opcional de la tarjeta. */
  href?: string;
}

/**
 * Componente de una sola tarjeta (Sobre mí, Stack, Capacidades...).
 * Genera el encabezado, la tarjeta y el div del README.
 */
export function cardSection(
  meta: SectionMeta,
  render: (t: Theme) => string,
  { alt, href }: CardSectionOptions,
): Component {
  return {
    meta,
    files(t, mode) {
      return { [`card-${meta.slug}-${mode}.svg`]: render(t) };
    },
    markup() {
      const header = themedPicture({
        base: `section-${meta.slug}`,
        alt: `${meta.id} — ${meta.title}`,
        width: WIDTH,
      });
      const card = themedPicture({ base: `card-${meta.slug}`, alt, width: WIDTH });
      const body = `${header}\n\n${BLOCK_GAP}\n\n${href ? link(href, card) : card}`;
      return sectionBlock(body);
    },
  };
}
