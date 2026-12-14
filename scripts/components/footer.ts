// Pie de página. Datos y layout en el mismo archivo.
import { link, sectionBlock, themedPicture } from "../html.ts";
import { line, svg, txt, uiIcon, WIDTH } from "../render.ts";
import { site } from "../site.ts";
import type { Component, Theme } from "../types.ts";

const data = {
  copyright: "© Eladio Mejias",
  role: site.role,
  domain: site.domain,
};

function renderFooter(t: Theme): string {
  const h = 60;
  const body = `
    ${line(0, 0.5, WIDTH, 0.5, t.border)}
    ${txt(0, 36, data.copyright, { size: 11.5, fill: t.muted })}
    ${txt(WIDTH / 2, 36, data.role, { size: 11.5, fill: t.subtle, anchor: "middle" })}
    ${txt(WIDTH, 36, data.domain, { size: 11.5, weight: 500, fill: t.muted, anchor: "end" })}
    ${uiIcon("arrow-up-right", WIDTH - 112, 27, 11, t.subtle, 2)}
  `;
  return svg(WIDTH, h, `${site.name} - ${site.domain}`, body);
}

export const footerComponent: Component = {
  files(t, mode) {
    return { [`footer-${mode}.svg`]: renderFooter(t) };
  },
  markup() {
    const picture = themedPicture({
      base: "footer",
      alt: `${site.name} — ${site.domain}`,
      width: WIDTH,
    });
    return sectionBlock(link(site.url, picture));
  },
};
