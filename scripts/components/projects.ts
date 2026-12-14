// 04 · Proyectos: tarjetas anchas con mockup propio.
// Cada proyecto es una entrada del arreglo `projects`.
import { BLOCK_GAP, link, sectionBlock, themedPicture } from "../html.ts";
import { PREVIEWS } from "../previews/index.ts";
import { badge, card, chip, measure, svg, txt, uiIcon, wrapText, WIDTH } from "../render.ts";
import { site } from "../site.ts";
import type { Chip, Component, ProjectPreview, SectionMeta, Theme } from "../types.ts";

interface Project {
  /** Nombre base de los archivos: card-<slug>-<tema>.svg */
  slug: string;
  badge: string;
  title: string;
  /** Texto alternativo de la imagen en el README. */
  alt: string;
  /** Texto continuo: el generador lo ajusta a 3 líneas como máximo. */
  description: string;
  chips: Chip[];
  cta: string;
  href: string;
  preview: ProjectPreview;
}

const meta: SectionMeta = { id: "04", title: "Proyectos", slug: "projects" };

/**
 * Todos usan la misma tarjeta ancha. La descripción se ajusta sola a 3 líneas.
 * `preview` elige el mockup de la derecha: news | league | terminal | game | grid.
 */
const projects: Project[] = [
  {
    slug: "periodico",
    badge: "Proyecto destacado",
    title: "El Periódico",
    alt: "Proyecto destacado: El Periódico, PWA de noticias con la API de Currents",
    description:
      "Una aplicación web progresiva para el consumo de noticias de última hora. Con la API de Currents permite explorar y filtrar información de los proveedores más influyentes del mundo.",
    chips: [
      { label: "JavaScript", icon: "tech:javascript" },
      { label: "PWA" },
      { label: "Currents API" },
    ],
    cta: "Ver el proyecto",
    href: "https://github.com/eladiomejias/periodico-pwa",
    preview: "news",
  },
  {
    slug: "teamz",
    badge: "Aplicación móvil",
    title: "Teamz",
    alt: "Teamz: aplicación Ionic para gestionar ligas de fútbol",
    description:
      "Aplicación Ionic para gestionar ligas de fútbol: partidos, marcadores, jugadores y equipos. Construida con Angular y pensada como PWA.",
    chips: [
      { label: "Angular", icon: "tech:angular" },
      { label: "Ionic" },
      { label: "PWA" },
    ],
    cta: "Ver repositorio",
    href: "https://github.com/eladiomejias/Teamz",
    preview: "league",
  },
  {
    slug: "linearos",
    badge: "Sistema operativo",
    title: "LinearOS",
    alt: "LinearOS: simulación de un sistema operativo con Angular 1.x",
    description:
      "Simulación de un sistema operativo de escritorio construida con Angular 1.x. Un ejercicio de interfaz, arquitectura y experiencia de usuario.",
    chips: [{ label: "AngularJS" }, { label: "JavaScript" }, { label: "UI/UX" }],
    cta: "Ver repositorio",
    href: "https://github.com/eladiomejias/LinearOS",
    preview: "terminal",
  },
  {
    slug: "spaceman",
    badge: "Videojuego",
    title: "Spaceman",
    alt: "Spaceman: shooter 2D desarrollado en Unity",
    description:
      "Shooter 2D desarrollado en Unity. Un experimento de juego y diseño con estética espacial.",
    chips: [{ label: "C#" }, { label: "Unity" }],
    cta: "Ver repositorio",
    href: "https://github.com/eladiomejias/Spaceman",
    preview: "game",
  },
  {
    slug: "more",
    badge: "Portafolio",
    title: "Ver más proyectos",
    alt: "Ver más proyectos en eladiomejias.xyz",
    description: "Explora el portafolio completo, los casos de estudio y más.",
    chips: [
      { label: "Portafolio", icon: "ui:globe" },
      { label: "GitHub", icon: "tech:github" },
    ],
    cta: "Explorar portafolio",
    href: site.caseStudies,
    preview: "grid",
  },
];

/** Tarjeta de 880 × 252 con badge, descripción, chips, CTA y preview. */
function renderProjectCard(project: Project, t: Theme): string {
  const h = 252;
  const description = wrapText(project.description, 500, 13.5);
  if (description.length > 3) {
    console.warn(
      `[projects] "${project.title}" ocupa ${description.length} líneas; se recortará a 3. Acorta la descripción en components/projects.ts.`,
    );
  }
  const desc = description
    .slice(0, 3)
    .map((ln, i) => txt(28, 116 + i * 22, ln, { size: 13.5, fill: t.muted }))
    .join("");
  let chipSvg = "";
  let x = 28;
  for (const c of project.chips) {
    const rendered = chip(x, 180, c.label, t, { icon: c.icon, h: 28, fs: 11.5 });
    chipSvg += rendered.svg;
    x += rendered.w + 8;
  }
  const ctaW = measure(project.cta, 13, 500);
  const body = `
    ${card(0, 0, WIDTH, h, t)}
    ${badge(28, 24, project.badge, t, { variant: "accent", fs: 11, h: 24 }).svg}
    ${txt(28, 84, project.title, { size: 24, weight: 600, fill: t.fg, ls: -0.5 })}
    ${desc}
    ${chipSvg}
    ${txt(28, 236, project.cta, { size: 13, weight: 500, fill: t.accent })}
    ${uiIcon("arrow-up-right", 28 + ctaW + 9, 224, 13, t.accent, 2)}
    <g transform="translate(592 24)">${PREVIEWS[project.preview](t)}</g>
  `;
  return svg(WIDTH, h, `${project.title} — ${project.badge}`, body);
}

export const projectsComponent: Component = {
  meta,
  files(t, mode) {
    const files: Record<string, string> = {};
    for (const project of projects) {
      files[`card-${project.slug}-${mode}.svg`] = renderProjectCard(project, t);
    }
    return files;
  },
  markup() {
    const header = themedPicture({
      base: `section-${meta.slug}`,
      alt: `${meta.id} — ${meta.title}`,
      width: WIDTH,
    });
    const cards = projects
      .map((project) =>
        link(
          project.href,
          themedPicture({ base: `card-${project.slug}`, alt: project.alt, width: WIDTH }),
        ),
      )
      .join(`\n\n${BLOCK_GAP}\n\n`);
    return sectionBlock(`${header}\n\n${BLOCK_GAP}\n\n${cards}`);
  },
};
