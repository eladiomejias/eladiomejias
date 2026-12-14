// Registro de mockups disponibles para las tarjetas de proyecto.
import type { ProjectPreview, Theme } from "../types.ts";
import { renderGame } from "./game.ts";
import { renderGrid } from "./grid.ts";
import { renderLeague } from "./league.ts";
import { renderNews } from "./news.ts";
import { renderTerminal } from "./terminal.ts";

export const PREVIEWS: Record<ProjectPreview, (t: Theme) => string> = {
  news: renderNews,
  league: renderLeague,
  terminal: renderTerminal,
  game: renderGame,
  grid: renderGrid,
};
