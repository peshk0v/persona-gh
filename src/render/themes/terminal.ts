import { esc } from "../kit";
import { ink, mix, shade, tint } from "./color";
import { makePalette } from "./common";
import type { Theme } from "./types";

export const terminal: Theme = {
  id: "terminal",
  fontFamily: "'JetBrains Mono','Cascadia Mono','SFMono-Regular',Consolas,'Courier New',monospace",
  embedFont: false,
  mono: true,
  heading: { weight: 700, spacing: 1, uppercase: true },
  radius: {
    card: 0, project: 0, inner: 0, tile: 0, streak: 0, cell: 0,
    chip: 0, social: 0, button: 0, row: 0, bar: 0, icon: 0, avatar: 0,
  },
  line: { hairline: 1, strong: 1, cell: 1 },
  badge: "square",
  dot: "square",
  iconShape: "square",
  avatarShape: "square",
  socialShape: "square",
  cardPad: 0,
  avatar: (p) => ({
    halo: { fill: p.primaryContainer },
    frame: { fill: p.surfaceContainerLow, stroke: p.primary, strokeWidth: 1 },
    inner: p.surfaceContainerLow,
    icon: p.primary,
    spin: false,
  }),
  palette: (seed, _scheme, dark) => {
    const primary = dark ? tint(seed, 0.22) : shade(seed, 0.26);
    const primaryContainer = dark ? mix(primary, "#000000", 0.72) : tint(primary, 0.84);
    const screen = (base: string, amount: number) =>
      mix(base, dark ? shade(seed, 0.9) : tint(seed, 0.9), amount);
    const secondary = dark ? tint(primary, 0.3) : mix(primary, "#000000", 0.1);
    const tertiary = dark ? tint(primary, 0.55) : mix(primary, "#FFFFFF", 0.25);
    return makePalette({
      surface: screen(dark ? "#040A06" : "#F2EFE2", dark ? 0.16 : 0.18),
      surfaceContainerLowest: screen(dark ? "#020604" : "#FFFDF4", dark ? 0.1 : 0.06),
      surfaceContainerLow: screen(dark ? "#08120B" : "#F8F5EA", dark ? 0.16 : 0.16),
      surfaceContainer: screen(dark ? "#0A170E" : "#EDE9DA", dark ? 0.18 : 0.18),
      surfaceContainerHigh: screen(dark ? "#0E1F13" : "#E2DDCB", dark ? 0.2 : 0.2),
      surfaceContainerHighest: screen(dark ? "#14301C" : "#FFFDF4", dark ? 0.22 : 0.1),
      onSurface: dark ? tint(seed, 0.78) : shade(seed, 0.7),
      onSurfaceVariant: dark ? tint(seed, 0.55) : shade(seed, 0.5),
      outline: dark ? mix(primary, "#000000", 0.35) : shade(primary, 0.08),
      outlineVariant: dark ? mix(primary, "#000000", 0.65) : tint(primary, 0.5),
      primary,
      primaryContainer,
      onPrimaryContainer: ink(primaryContainer),
      secondary,
      secondaryContainer: dark ? mix(secondary, "#000000", 0.62) : tint(secondary, 0.82),
      tertiary,
      tertiaryContainer: dark ? mix(tertiary, "#000000", 0.62) : tint(tertiary, 0.82),
    });
  },
  card: (p) => ({ fill: "url(#crtPaper)", rx: 0, stroke: p.outline, strokeWidth: 1 }),
  project: (p) => ({ fill: "url(#crtPaper)", rx: 0, stroke: p.outline, strokeWidth: 1 }),
  inner: (p) => ({ fill: "url(#crtPaper)", rx: 0, stroke: p.outlineVariant, strokeWidth: 1 }),
  tile: (p) => ({ fill: "url(#crtPaper)", rx: 0, stroke: p.outlineVariant, strokeWidth: 1 }),
  subtle: (p) => ({ fill: p.surfaceContainerHigh, rx: 0, stroke: p.outlineVariant, strokeWidth: 1 }),
  row: (p) => ({ fill: "url(#crtPaper)", rx: 0, stroke: p.outline, strokeWidth: 1 }),
  rowFill: (p) => p.surfaceContainerLow,
  chip: (p, _dark, variant) => {
    if (variant === "filled") return { fill: p.primary, fg: p.onPrimary, rx: 0 };
    if (variant === "tertiary") return { fill: p.tertiaryContainer, fg: p.onTertiaryContainer, rx: 0, stroke: p.outlineVariant, strokeWidth: 1 };
    return { fill: "none", fg: p.onSurface, rx: 0, stroke: p.outline, strokeWidth: 1 };
  },
  defs: (p, dark) =>
    `<pattern id="crtPaper" width="4" height="4" patternUnits="userSpaceOnUse">` +
    `<rect width="4" height="4" fill="${p.surfaceContainerLow}"/>` +
    `<rect width="4" height="1.5" fill="${p.onSurface}" opacity="${dark ? 0.14 : 0.05}"/>` +
    `</pattern>`,
  hero: (p, _dark, login) => {
    const user = (login || "guest").slice(0, 16);
    return (
      `<rect x="0" y="0" width="840" height="1" fill="${p.primary}" opacity=".55"/>` +
      `<text x="626" y="42" fill="${p.onSurfaceVariant}" font-size="12">${esc(user)}@github</text>` +
      `<text x="626" y="68" fill="${p.primary}" font-size="14">$ whoami</text>` +
      `<text x="626" y="90" fill="${p.onSurface}" font-size="14">${esc(user)}</text>` +
      `<rect class="blink" x="626" y="100" width="8" height="14" fill="${p.primary}"/>` +
      `<path d="M626 124h190" stroke="${p.outlineVariant}" stroke-width="1" stroke-dasharray="2 4"/>`
    );
  },
};
