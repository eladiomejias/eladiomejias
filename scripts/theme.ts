import type { Theme } from "./types.ts";

/**
 * Paletas de los SVG.
 * La base viene de eladiomejias.xyz (negro, #222 y #fc218e) y el resto
 * sigue los tokens de color de shadcn/ui (zinc).
 */
export const themes: Record<"dark" | "light", Theme> = {
  dark: {
    card: "#09090b",
    inset: "#0f0f11",
    border: "#27272a",
    borderStrong: "#3f3f46",
    fg: "#fafafa",
    muted: "#a1a1aa",
    subtle: "#71717a",
    secondary: "#18181b",
    secondaryFg: "#e4e4e7",
    primary: "#fafafa",
    primaryFg: "#18181b",
    accent: "#fc218e",
    accentStrong: "#fc218e",
    accentSoft: "#fc218e1f",
    accentBorder: "#fc218e59",
    green: "#4ade80",
    greenSoft: "#4ade801a",
    greenBorder: "#4ade804d",
    glowBase: 0.5,
    glowAccent: 0.3,
    icon: "#a1a1aa",
    preview: "#141416",
  },
  light: {
    card: "#ffffff",
    inset: "#fafafa",
    border: "#e4e4e7",
    borderStrong: "#d4d4d8",
    fg: "#09090b",
    muted: "#71717a",
    subtle: "#a1a1aa",
    secondary: "#f4f4f5",
    secondaryFg: "#27272a",
    primary: "#18181b",
    primaryFg: "#fafafa",
    accent: "#fc218e",
    accentStrong: "#fc218e",
    accentSoft: "#fc218e14",
    accentBorder: "#fc218e40",
    green: "#16a34a",
    greenSoft: "#16a34a12",
    greenBorder: "#16a34a3d",
    glowBase: 0.1,
    glowAccent: 0.09,
    icon: "#52525b",
    preview: "#f4f4f5",
  },
};
