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
    // card, plus a quiet ring anchored to the avatar. The distant shapes turn slowly.
    `<circle cx="800" cy="40" r="210" fill="url(#m3Glow)"/>` +
    `<path class="spin" d="${shape("flower", 862, 22, 210)}" fill="${p.primaryContainer}" opacity="${dark ? 0.28 : 0.5}"/>` +
    `<path class="spin-r" d="${shape("cookie12", 806, 262, 96)}" fill="${p.tertiaryContainer}" opacity="${dark ? 0.22 : 0.38}"/>` +
    `<circle class="spin" cx="150" cy="150" r="124" fill="none" stroke="${p.primary}" stroke-width="1" stroke-dasharray="2 6" opacity="${dark ? 0.4 : 0.32}"/>`,
  defs: (p, dark) =>
    // The bloom under the organic art breathes in place; it is pure SMIL and needs
    // no script or external asset.
    `<radialGradient id="m3Glow" cx=".5" cy=".5" r=".5">` +
    `<stop offset="0" stop-color="${p.primary}" stop-opacity="${dark ? 0.24 : 0.18}">` +
    `<animate attributeName="stop-opacity" values="${dark ? "0.16;0.3;0.16" : "0.1;0.22;0.1"}" dur="7.5s" repeatCount="indefinite"/>` +
    `</stop>` +
    `<stop offset=".62" stop-color="${p.tertiary}" stop-opacity="${dark ? 0.1 : 0.08}"/>` +
    `<stop offset="1" stop-color="${p.primary}" stop-opacity="0"/>` +
    `</radialGradient>`,
  divider: (p, _dark, w, h) => {
    // One stroke only: the path is longer than the canvas and slides by exactly one
    // period, so the wave loops without a seam and nothing doubles up underneath.
    const period = 64;
    const pts: string[] = [];
    for (let x = 0; x <= w + period * 2; x += 4) pts.push(`${x} ${(h / 2 + 6 * Math.sin((2 * Math.PI * x) / period)).toFixed(1)}`);
    return `<g clip-path="url(#w)"><path class="wave" d="M${pts.join(" L")}" fill="none" stroke="${p.primary}" stroke-width="6" stroke-linecap="round"/></g>`;
  },
};
