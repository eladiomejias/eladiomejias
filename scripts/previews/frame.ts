// Marco común de los mockups (256 × 204).
import { card, line } from "../render.ts";
import type { Theme } from "../types.ts";

export function previewFrame(t: Theme): string {
  let p = card(0, 0, 256, 204, t, { rx: 10, fill: t.inset });
  p += `<circle cx="16" cy="16" r="2.5" fill="${t.borderStrong}"/>`;
  p += `<circle cx="26" cy="16" r="2.5" fill="${t.borderStrong}"/>`;
  p += `<circle cx="36" cy="16" r="2.5" fill="${t.borderStrong}"/>`;
  p += line(0, 32, 256, 32, t.border);
  return p;
}
