# Generador de assets

Los SVG del README se construyen con TypeScript y se guardan en `assets/`.
El `README.md` también se genera: un `<div>` por componente.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `site.ts` | Identidad y enlaces compartidos: nombre, rol, dominio, redes. |
| `components/` | Un archivo por componente: sus datos, sus SVG y su `<div>`. |
| `components/index.ts` | Lista ordenada de componentes. Quita o añade líneas aquí. |
| `theme.ts` | Paletas de los temas claro y oscuro. |
| `types.ts` | Tipos compartidos (`Component`, `SectionMeta`, `Theme`...). |
| `render.ts` | Primitivas: texto, iconos, tarjetas, badges, chips y botones. |
| `html.ts` | Helpers de `<picture>`, enlaces, divs y separación. |
| `readme.ts` | Une el HTML de todos los componentes. |
| `section.ts` | Encabezado numerado y helper `cardSection`. |
| `previews/` | Mockups de las tarjetas de proyecto. |
| `generate.ts` | Orquestador: escribe los SVG y el README.md. |

## Comandos

```bash
npm install      # solo la primera vez
npm run generate # reconstruye los 34 SVG y el README.md
npm run check    # valida los tipos con tsc
```

## Componentes

Cada archivo de `components/` contiene todo lo suyo: datos, SVG y HTML.

```ts
// components/about.ts
const meta: SectionMeta = { id: "01", title: "Sobre mí", slug: "about" };
const data = {
  eyebrow: "PERFIL",
  paragraphs: [ /* ... */ ],
  aside: { /* ... */ },
};

function renderAbout(t: Theme): string { /* SVG */ }

export const aboutComponent = cardSection(meta, renderAbout, {
  alt: "Perfil: ...",
});
```

- `data` vive junto al componente; `site.ts` solo guarda lo compartido.
- `cardSection` genera el encabezado, la tarjeta y el div del README.
- Proyectos implementa `files()` y `markup()` a mano porque genera varias tarjetas.
- `markup()` devuelve el `<div align="center">` completo del componente.
- El componente de la portada incluye el hero y los botones en un solo div.

## Quitar o añadir componentes

Para **quitar** uno, elimina su línea de `components/index.ts`. Si ya no lo vas a
usar, borra también su archivo y sus SVG.

Para **añadir** uno:

1. Crea `components/mi-componente.ts` y exporta un `Component`.
2. Agrégalo a la lista de `components/index.ts`.
3. Ejecuta `npm run generate`.

Si el componente tiene `meta`, el generador crea su encabezado numerado
`section-<slug>-<tema>.svg` y, con `cardSection`, su tarjeta y su div.
El orden de la lista es el orden del README.

## Editar espacios

- **Dentro de un componente**: `BLOCK_GAP` en `html.ts`.
- **Entre componentes**: `SECTION_GAP` en `readme.ts`.

GitHub elimina `style` y `class`, por eso el espaciado se controla con `<br>`.
Cada componente se agrupa en su propio `<div align="center">`, así se puede mover,
quitar o añadir sin afectar a los demás.

## Añadir un proyecto

1. Agrega una entrada al arreglo `projects` de `components/projects.ts`.
2. Elige un `preview`: `news`, `league`, `terminal`, `game` o `grid`.
3. Ejecuta `npm run generate`.

El componente crea `card-<slug>-dark.svg` y `card-<slug>-light.svg`, y actualiza
el README automáticamente. La descripción se ajusta a tres líneas; si ocupa más,
el generador avisa por consola.
