import { esc } from "../kit";
import { ensureContrast, ink, mix, shade, tint } from "./color";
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
  heroInset: 238,
  avatar: (p) => ({
    halo: { fill: p.primaryContainer },
    frame: { fill: p.surfaceContainerLow, stroke: p.primary, strokeWidth: 1 },
    inner: p.surfaceContainerLow,
    icon: p.primary,
    spin: false,
  }),
  palette: (seed, _scheme, dark) => {
    // Light mode is a warm paper terminal, dark mode a green-black CRT. The two screens
    // are separate ramps instead of one shared formula that only worked for the dark one.
    const PAPER = "#FBF8F1";
    const INK = "#221E1A";
    const surface = dark ? "#0B0D0C" : PAPER;
    const primary = ensureContrast(dark ? tint(seed, 0.22) : shade(seed, 0.26), surface, 4.5);
    const primaryContainer = dark ? mix(primary, "#000000", 0.72) : tint(primary, 0.84);
    const screen = (base: string) => (dark ? base : mix(PAPER, tint(seed, 0.92), 0.35));
    const secondary = dark ? tint(primary, 0.3) : mix(primary, "#000000", 0.1);
    const tertiary = dark ? tint(primary, 0.55) : mix(primary, "#FFFFFF", 0.25);
    const onNight = mix("#E8EDE9", seed, 0.12);
    return makePalette({
      surface,
      surfaceContainerLowest: dark ? "#070908" : "#FFFFFF",
      surfaceContainerLow: dark ? "#0D100F" : screen("#E9E4D8"),
      surfaceContainer: dark ? "#101413" : screen("#E4DECF"),
      surfaceContainerHigh: dark ? "#141918" : screen("#DCD5C4"),
      surfaceContainerHighest: dark ? "#18201E" : screen("#D2CAB7"),
      onSurface: dark ? onNight : INK,
      onSurfaceVariant: dark ? mix("#AEB6B1", seed, 0.1) : mix(INK, PAPER, 0.34),
      outline: dark ? mix(primary, "#000000", 0.35) : shade(primary, 0.08),
      outlineVariant: dark ? mix(primary, "#000000", 0.65) : mix(primary, PAPER, 0.62),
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
    // Scanlines live in the paper fill, under every glyph: 1px lines on a 4px
    // rhythm stay below the text instead of crossing it as an overlay.
    `<pattern id="crtPaper" width="4" height="4" patternUnits="userSpaceOnUse">` +
    `<rect width="4" height="4" fill="${p.surfaceContainerLow}"/>` +
    `<rect width="4" height="1" fill="${p.onSurface}" opacity="${dark ? 0.1 : 0.035}"/>` +
    `</pattern>` +
    `<linearGradient id="crtBeam" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="${p.primary}" stop-opacity="0"/>` +
    `<stop offset=".5" stop-color="${p.primary}" stop-opacity="${dark ? 0.2 : 0.12}"/>` +
    `<stop offset="1" stop-color="${p.primary}" stop-opacity="0"/>` +
    `</linearGradient>`,
  hero: (p, _dark, login) => {
    const user = (login || "guest").slice(0, 16);
    return (
      `<rect x="0" y="-34" width="840" height="68" fill="url(#crtBeam)">` +
      `<animateTransform attributeName="transform" type="translate" values="0 0;0 334;0 334" keyTimes="0;.72;1" dur="9s" repeatCount="indefinite"/>` +
      `</rect>` +
      `<rect x="0" y="0" width="840" height="1" fill="${p.primary}" opacity=".55"/>` +
      `<text x="626" y="42" fill="${p.onSurfaceVariant}" font-size="12">${esc(user)}@github</text>` +
      `<text x="626" y="68" fill="${p.primary}" font-size="14">$ whoami</text>` +
      `<text x="626" y="90" fill="${p.onSurface}" font-size="14">${esc(user)}</text>` +
      `<rect x="626" y="100" width="8" height="14" fill="${p.primary}">` +
      `<animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.45;.5;.95;1" dur="1.05s" repeatCount="indefinite"/>` +
      `</rect>` +
      `<path d="M626 124h190" stroke="${p.outlineVariant}" stroke-width="1" stroke-dasharray="2 4"/>`
    );
  },
};
