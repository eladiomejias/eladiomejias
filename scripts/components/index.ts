// Lista de componentes del README, en el orden en que aparecen.
//
// Quitar uno: borra su línea de este arreglo (y su archivo si ya no lo usas).
// Añadir uno: crea components/mi-componente.ts, expórtalo y agrégalo aquí.
import type { Component } from "../types.ts";
import { aboutComponent } from "./about.ts";
import { capabilitiesComponent } from "./capabilities.ts";
import { footerComponent } from "./footer.ts";
import { heroComponent } from "./hero.ts";
import { projectsComponent } from "./projects.ts";
import { stackComponent } from "./stack.ts";

export const components: Component[] = [
  heroComponent,
  aboutComponent,
  stackComponent,
  capabilitiesComponent,
  projectsComponent,
  footerComponent,
];
