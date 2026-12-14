// Portada: tarjeta principal y botones de acceso directo.
// Los datos de la portada viven en este mismo archivo.
import { BLOCK_GAP, link, sectionBlock, themedPicture } from "../html.ts";
import type { IconRef } from "../icons.ts";
import { badge, button, card, line, svg, txt, WIDTH } from "../render.ts";
import { site } from "../site.ts";
import type { Component, Mode, Theme } from "../types.ts";

interface HeroStat {
  value: string;
  caption: string;
}

interface HeroButton {
  /** Nombre del archivo: btn-<slug>-<tema>.svg */
  slug: string;
  label: string;
  /** Texto alternativo del README; si falta se usa label. */
  alt?: string;
  href: string;
  icon?: IconRef;
  variant?: "primary" | "outline";
}

const data = {
  availability: "",
  /** Cada elemento es una línea; ajústalas si cambias la longitud del texto. */
  description: [
    "Especialista en el diseño, desarrollo e implementación de",
    "aplicativos web con las nuevas tecnologías.",
  ],
  stats: [
    { value: "8+ años", caption: "de experiencia" },
    { value: "JavaScript · .NET", caption: "stack principal" },
    { value: "Supervisor TI", caption: "rol actual" },
  ] satisfies HeroStat[],
  /* Pasos de la tarjeta */
  method: ["Analiza", "Diseña", "Desarrolla", "Prueba", "Implementa"],
};

const buttons: HeroButton[] = [
  {
    slug: "web",
    label: site.domain,
    href: site.url,
    icon: "ui:globe",
    variant: "primary",
  },
  {
    slug: "linkedin",
    label: "LinkedIn",
    alt: "LinkedIn de Eladio Mejias",
    href: site.linkedin,
    icon: "tech:linkedin",
    variant: "outline",
  },
  {
    slug: "github",
    label: "GitHub",
    alt: "GitHub de eladiomejias",
    href: site.github,
    icon: "tech:github",
    variant: "outline",
  },
];

function renderHero(t: Theme): string {
  const h = 324;
  const statusLabel = data.availability;
  let statusSvg = "";
  if (statusLabel) {
    const statusW = badge(0, 0, statusLabel, t, { variant: "success", dot: true, fs: 11.5 }).w;
    statusSvg = badge(WIDTH - 28 - statusW, 28, statusLabel, t, {
      variant: "success",
      dot: true,
      fs: 11.5,
    }).svg;
  }
  const defs = `
    <defs>
      <clipPath id="clip"><rect width="${WIDTH}" height="${h}" rx="16"/></clipPath>
      <radialGradient id="glowBase" cx="90" cy="${h + 40}" r="480" gradientUnits="userSpaceOnUse">
        <stop stop-color="#222" stop-opacity="${t.glowBase}"/>
        <stop offset="1" stop-color="#222" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="glowAccent" cx="760" cy="-40" r="400" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fc218e" stop-opacity="${t.glowAccent}"/>
        <stop offset="1" stop-color="#fc218e" stop-opacity="0"/>
      </radialGradient>
    </defs>`;

  const method = (() => {
    const x = 588;
    const y = 84;
    const w = 264;
    const hh = 212;
    const steps = data.method;
    let p = card(x, y, w, hh, t, { rx: 12, fill: t.inset });
    p += txt(x + 20, y + 28, "MI MÉTODO", { size: 9.5, weight: 500, fill: t.muted, mode: "mono", ls: 1.3 });
    p += txt(x + w - 20, y + 28, String(steps.length).padStart(2, "0"), {
      size: 9.5,
      weight: 500,
      fill: t.subtle,
      mode: "mono",
      anchor: "end",
    });
    steps.forEach((step, i) => {
      const by = y + 58 + i * 30;
      p += txt(x + 20, by, String(i + 1).padStart(2, "0"), { size: 9.5, weight: 500, fill: t.subtle, mode: "mono" });
      p += txt(x + 48, by, step, {
        size: 12.5,
        weight: 450,
        fill: i === steps.length - 1 ? t.accent : t.secondaryFg,
      });
      if (i < steps.length - 1) p += line(x + 20, by + 12, x + w - 20, by + 12, t.border);
    });
    return p;
  })();

  const stats = [
    { x: 28, ...data.stats[0] },
    { x: 208, ...data.stats[1] },
    { x: 408, ...data.stats[2] },
  ]
    .map(
      (stat) => `
      ${txt(stat.x, 274, stat.value, { size: 17, weight: 600, fill: t.fg, ls: -0.2 })}
      ${txt(stat.x, 292, stat.caption, { size: 10.5, weight: 400, fill: t.muted })}`,
    )
    .join("");

  const body = `
    <g clip-path="url(#clip)">
      <rect width="${WIDTH}" height="${h}" fill="${t.card}"/>
      <rect width="${WIDTH}" height="${h}" fill="url(#glowBase)"/>
      <rect width="${WIDTH}" height="${h}" fill="url(#glowAccent)"/>
    </g>
    ${card(0, 0, WIDTH, h, t, { rx: 16, fill: "none" })}
    ${statusSvg}
    ${txt(28, 124, site.name, { size: 45, weight: 600, fill: t.fg, ls: -1.4 })}
    ${txt(28, 154, site.role, { size: 18, weight: 500, fill: t.secondaryFg, ls: -0.2 })}
    ${data.description.map((ln, i) => txt(28, 187 + i * 22, ln, { size: 14, fill: t.muted })).join("")}
    ${line(178, 256, 178, 300, t.border)}
    ${line(382, 256, 382, 300, t.border)}
    ${stats}
    ${method}
  `;
  const ariaLabel = [site.name, site.role, statusLabel].filter(Boolean).join(", ");
  return svg(WIDTH, h, `${ariaLabel}.`, body, defs);
}

/** Portada completa: tarjeta principal + botones, todo en un solo div. */
export const heroComponent: Component = {
  files(t, mode) {
    const files: Record<string, string> = {
      [`hero-${mode}.svg`]: renderHero(t),
    };
    for (const spec of buttons) {
      const rendered = button(spec.label, t, { icon: spec.icon, variant: spec.variant });
      files[`btn-${spec.slug}-${mode}.svg`] = svg(rendered.w, rendered.h, spec.label, rendered.svg);
    }
    return files;
  },
  markup() {
    const picture = themedPicture({
      base: "hero",
      alt: `${site.name}, ${site.role} — portafolio ${site.domain}`,
      width: WIDTH,
    });
    const actions = buttons
      .map((spec) =>
        link(
          spec.href,
          themedPicture({ base: `btn-${spec.slug}`, alt: spec.alt ?? spec.label, height: 36 }),
        ),
      )
      .join("&nbsp;&nbsp;");
    return sectionBlock(`${link(site.url, picture)}\n\n${BLOCK_GAP}\n\n${actions}`);
  },
};
