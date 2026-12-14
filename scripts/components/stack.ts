// 02 · Stack técnico. Datos y layout en el mismo archivo.
import { card, chip, line, svg, txt, WIDTH } from "../render.ts";
import { cardSection } from "../section.ts";
import type { Chip, SectionMeta, Theme } from "../types.ts";

interface StackRow {
  label: string;
  chips: Chip[];
}

const meta: SectionMeta = { id: "02", title: "Stack", slug: "stack" };

/** El contador de cada fila se calcula automáticamente. */
const rows: StackRow[] = [
  {
    label: "FRONTEND & DISEÑO",
    chips: [
      { label: "JavaScript", icon: "tech:javascript" },
      { label: "Angular", icon: "tech:angular" },
      { label: "React", icon: "tech:react" },
      { label: "Figma", icon: "tech:figma" },
      { label: "Material Design", icon: "tech:materialdesign" },
    ],
  },
  {
    label: "BACKEND & DATOS",
    chips: [
      { label: ".NET", icon: "tech:dotnet" },
      { label: "Node.js", icon: "tech:nodejs" },
      { label: "Python", icon: "tech:python" },
      { label: "SQL", icon: "tech:sqlserver" },
    ],
  },
  {
    label: "CLOUD",
    chips: [
      { label: "Azure", icon: "tech:azure" },
      { label: "AWS", icon: "tech:aws" },
      { label: "Netlify", icon: "tech:netlify" },
    ],
  },
  {
    label: "HERRAMIENTAS",
    chips: [
      { label: "Notion", icon: "tech:notion" },
      { label: "VS Code", icon: "tech:vscode" },
      { label: "Zed", icon: "tech:zed" },
    ],
  },
  {
    label: "AI",
    chips: [
      { label: "Codex", icon: "tech:openai" },
      { label: "Claude", icon: "tech:claude" },
      { label: "Copilot", icon: "tech:copilot" },
    ],
  },
];

const labels = rows.flatMap((row) => row.chips.map((chip) => chip.label));
const summary = `${labels.slice(0, -1).join(", ")} y ${labels[labels.length - 1]}`;

function renderStack(t: Theme): string {
  const rowH = 64;
  const h = 24 + rows.length * rowH + 28;
  let content = "";
  rows.forEach((row, i) => {
    const top = 24 + i * rowH;
    const chipY = top + 16;
    let x = 190;
    content += txt(28, top + 36, row.label, { size: 9.5, weight: 500, fill: t.muted, mode: "mono", ls: 1.1 });
    content += txt(852, top + 36, String(row.chips.length).padStart(2, "0"), {
      size: 9.5,
      weight: 500,
      fill: t.subtle,
      mode: "mono",
      anchor: "end",
    });
    for (const c of row.chips) {
      const rendered = chip(x, chipY, c.label, t, { icon: c.icon });
      content += rendered.svg;
      x += rendered.w + 8;
    }
    if (i < rows.length - 1) content += line(28, top + 64, 852, top + 64, t.border);
  });
  const body = `${card(0, 0, WIDTH, h, t)}${content}`;
  return svg(WIDTH, h, `Stack técnico: ${summary}.`, body);
}

export const stackComponent = cardSection(meta, renderStack, {
  alt: `Stack técnico: ${summary}`,
});
