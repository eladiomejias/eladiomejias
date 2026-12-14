import type { IconRef } from "./icons.ts";

/** Tokens de color de un tema (claro u oscuro). */
export interface Theme {
  card: string;
  inset: string;
  border: string;
  borderStrong: string;
  fg: string;
  muted: string;
  subtle: string;
  secondary: string;
  secondaryFg: string;
  primary: string;
  primaryFg: string;
  accent: string;
  accentStrong: string;
  accentSoft: string;
  accentBorder: string;
  green: string;
  greenSoft: string;
  greenBorder: string;
  glowBase: number;
  glowAccent: number;
  icon: string;
  preview: string;
}

/** Chip / etiqueta con icono opcional. */
export interface Chip {
  label: string;
  icon?: IconRef;
}

/** Variante visual del mockup que se muestra a la derecha de cada proyecto. */
export type ProjectPreview = "news" | "league" | "terminal" | "game" | "grid";

/** Tema de color que se genera para cada SVG. */
export type Mode = "dark" | "light";

/** Metadatos del encabezado numerado de una sección. */
export interface SectionMeta {
  /** Número visible: "01", "02"... */
  id: string;
  /** Nombre visible: "Sobre mí", "Stack"... */
  title: string;
  /** Slug de los archivos: section-<slug>-<tema>.svg */
  slug: string;
}

/**
 * Componente del README.
 * Cada archivo de components/ exporta uno con sus propios datos, SVG y HTML.
 * Para quitarlo del README basta con sacarlo de components/index.ts.
 */
export interface Component {
  /** Encabezado numerado; si falta, no se genera section-*.svg. */
  meta?: SectionMeta;
  /** SVG propios del componente. */
  files(t: Theme, mode: Mode): Record<string, string>;
  /** HTML del componente: un solo <div align="center">. */
  markup(): string;
}
