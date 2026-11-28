import { shape } from "../kit";
import { palette } from "../palette";
import type { Theme } from "./types";

export const material3: Theme = {
  id: "material-3",
  fontFamily: "G,R,'Google Sans','Segoe UI',Roboto,sans-serif",
  embedFont: true,
  heading: { weight: 600, spacing: 0 },
  radius: {
    card: 32, project: 28, inner: 16, tile: 24, streak: 26, cell: 14,
    chip: 10, social: 24, button: 28, row: 32, bar: 7, icon: 20, avatar: 0,
  },
  line: { hairline: 1, strong: 2, cell: 1.5 },
  badge: "circle",
  dot: "circle",
  heroInset: 150,
  palette: (seed, scheme, dark) => palette(seed, scheme, dark),
  card: (p) => ({ fill: p.surfaceContainer, rx: 32 }),
  project: (p) => ({ fill: p.surfaceContainerHigh, rx: 28 }),
  inner: (p) => ({ fill: p.surfaceContainerHigh, rx: 16 }),
  tile: (p) => ({ fill: p.surfaceContainerHigh, rx: 24 }),
  subtle: (p) => ({ fill: p.surfaceContainerHighest, rx: 20 }),
  row: (p) => ({ fill: p.surfaceContainerLow, rx: 32 }),
  rowFill: (p) => p.surfaceContainerLow,
  chip: (p, _dark, variant) => {
    if (variant === "filled") return { fill: p.primary, fg: p.onPrimary, rx: 10 };
    if (variant === "outlined") return { fill: p.surfaceContainerLow, fg: p.onSurfaceVariant, rx: 10, stroke: p.outlineVariant, strokeWidth: 1 };
    if (variant === "tertiary") return { fill: p.tertiaryContainer, fg: p.onTertiaryContainer, rx: 11 };
    return { fill: p.secondaryContainer, fg: p.onSecondaryContainer, rx: 10 };
  },
  hero: (p, dark) =>
    // One motif: the seed's organic language pushed to the far corner, masked by the
    // card, plus a quiet ring anchored to the avatar. The distant shapes turn slowly
    // and breathe with their own tint instead of a separate diffuse glow.
    `<path class="spin" d="${shape("flower", 862, 22, 210)}" fill="${p.primary}" opacity="${dark ? 0.24 : 0.2}">` +
    `<animate attributeName="opacity" values="${dark ? "0.2;0.3;0.2" : "0.16;0.26;0.16"}" dur="8s" repeatCount="indefinite"/>` +
    `</path>` +
    `<path class="spin-r" d="${shape("cookie12", 806, 262, 96)}" fill="${p.tertiary}" opacity="${dark ? 0.2 : 0.16}"/>` +
    `<circle class="spin" cx="150" cy="150" r="124" fill="none" stroke="${p.primary}" stroke-width="1" stroke-dasharray="2 6" opacity="${dark ? 0.4 : 0.32}"/>`,
  divider: (p, _dark, w, h) => {
    // One stroke only: the path is longer than the canvas and slides by exactly one
    // period, so the wave loops without a seam and nothing doubles up underneath.
    const period = 64;
    const pts: string[] = [];
    for (let x = 0; x <= w + period * 2; x += 4) pts.push(`${x} ${(h / 2 + 6 * Math.sin((2 * Math.PI * x) / period)).toFixed(1)}`);
    return (
      `<g clip-path="url(#w)"><path d="M${pts.join(" L")}" fill="none" stroke="${p.primary}" stroke-width="6" stroke-linecap="round">` +
      `<animateTransform attributeName="transform" type="translate" values="0 0;-${period} 0" dur="3.2s" repeatCount="indefinite"/>` +
      `</path></g>`
    );
  },
};
