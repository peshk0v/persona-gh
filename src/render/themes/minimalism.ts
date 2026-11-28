import { accent, makePalette } from "./common";
import type { Theme } from "./types";

export const minimalism: Theme = {
  id: "minimalism",
  fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
  embedFont: false,
  textScale: 1.03,
  boldScale: 1.05,
  heading: { weight: 700, spacing: 0 },
  radius: {
    card: 6, project: 6, inner: 5, tile: 5, streak: 6, cell: 4,
    chip: 4, social: 5, button: 5, row: 6, bar: 3, icon: 5, avatar: 5,
  },
  line: { hairline: 1, strong: 1, cell: 1 },
  badge: "square",
  dot: "square",
  iconShape: "square",
  avatarShape: "square",
  socialShape: "square",
  heroInset: 160,
  avatar: (p) => ({ frame: { fill: p.surface, stroke: p.onSurface, strokeWidth: 1.5 }, inner: p.surfaceContainerLow, icon: p.onSurface }),
  palette: (seed, _scheme, dark) => {
    const surface = dark ? "#0B0C0E" : "#FFFFFF";
    const a = accent(seed, dark, surface);
    return makePalette({
      surface,
      surfaceContainerLow: dark ? "#121316" : "#FBFBFB",
      surfaceContainer: dark ? "#17191C" : "#F5F5F5",
      surfaceContainerHigh: dark ? "#1E2024" : "#EFEFEF",
      surfaceContainerHighest: dark ? "#26282D" : "#E8E8E8",
      onSurface: dark ? "#F5F5F5" : "#111111",
      onSurfaceVariant: dark ? "#A3A3A3" : "#666666",
      outline: dark ? "#3A3D42" : "#D4D4D4",
      outlineVariant: dark ? "#2A2C30" : "#E8E8E8",
      ...a,
      error: "#B3261E",
    });
  },
  card: (p) => ({ fill: p.surface, rx: 6, stroke: p.outline, strokeWidth: 1 }),
  project: (p) => ({ fill: p.surface, rx: 6, stroke: p.outline, strokeWidth: 1 }),
  inner: (p) => ({ fill: p.surfaceContainerLow, rx: 5, stroke: p.outlineVariant, strokeWidth: 1 }),
  tile: (p) => ({ fill: p.surfaceContainerLow, rx: 5, stroke: p.outlineVariant, strokeWidth: 1 }),
  subtle: (p) => ({ fill: p.surfaceContainer, rx: 4, stroke: p.outlineVariant, strokeWidth: 1 }),
  row: (p) => ({ fill: p.surface, rx: 6, stroke: p.outline, strokeWidth: 1 }),
  rowFill: (p) => p.surface,
  chip: (p, _dark, variant) => {
    if (variant === "filled") return { fill: p.primary, fg: p.onPrimary, rx: 4 };
    if (variant === "outlined") return { fill: p.surface, fg: p.onSurface, rx: 4, stroke: p.outline, strokeWidth: 1 };
    if (variant === "tertiary") return { fill: p.tertiaryContainer, fg: p.onTertiaryContainer, rx: 4, stroke: p.outlineVariant, strokeWidth: 1 };
    return { fill: p.surfaceContainer, fg: p.onSurface, rx: 4, stroke: p.outlineVariant, strokeWidth: 1 };
  },
  hero: (p) =>
    `<rect x="704" y="60" width="96" height="1" fill="${p.outline}"/>` +
    `<rect x="704" y="72" width="56" height="1" fill="${p.outline}"/>` +
    `<rect x="704" y="84" width="76" height="1" fill="${p.outline}"/>` +
    `<rect x="704" y="96" width="40" height="1" fill="${p.outlineVariant}"/>` +
    `<rect class="float" style="animation-delay:.2s" x="704" y="196" width="10" height="10" fill="${p.primary}"/>`,
  divider: (p, _dark, w, h) => {
    // A single hairline with two fixed end ticks; one short accent segment crosses it
    // slowly and disappears into the right tick instead of bouncing back.
    const y = h / 2 - 0.5;
    const len = 72;
    const range = w - len;
    return (
      `<rect x="0" y="${y}" width="${w}" height="1" fill="${p.outline}"/>` +
      `<rect x="0" y="${y - 3}" width="1" height="7" fill="${p.outline}"/>` +
      `<rect x="${w - 1}" y="${y - 3}" width="1" height="7" fill="${p.outline}"/>` +
      `<rect x="0" y="${y - 1}" width="${len}" height="3" fill="${p.primary}">` +
      `<animateTransform attributeName="transform" type="translate" values="0 0;${range} 0;${range} 0;0 0" keyTimes="0;.7;.78;1" dur="10s" repeatCount="indefinite"/>` +
      `<animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.05;.66;.72;1" dur="10s" repeatCount="indefinite"/>` +
      `</rect>`
    );
  },
};
