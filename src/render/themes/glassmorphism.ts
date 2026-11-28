import { alpha, mix, shade, tint } from "./color";
import { makePalette } from "./common";
import type { Theme } from "./types";

export const glassmorphism: Theme = {
  id: "glassmorphism",
  fontFamily: "'Inter','SF Pro Display','Segoe UI',sans-serif",
  embedFont: false,
  heading: { weight: 600, spacing: 0 },
  radius: {
    card: 32, project: 28, inner: 22, tile: 22, streak: 26, cell: 14,
    chip: 14, social: 28, button: 18, row: 32, bar: 8, icon: 18, avatar: 30,
  },
  line: { hairline: 1.5, strong: 2, cell: 1.5 },
  badge: "circle",
  dot: "circle",
  iconShape: "square",
  avatarShape: "square",
  socialShape: "square",
  cardPad: 0,
  avatar: (p, dark) => ({
    halo: { fill: alpha("#FFFFFF", dark ? 0.05 : 0.16) },
    frame: { fill: alpha("#FFFFFF", dark ? 0.12 : 0.42), stroke: alpha("#FFFFFF", dark ? 0.28 : 0.64), strokeWidth: 1.5 },
    inner: alpha("#FFFFFF", dark ? 0.16 : 0.5),
    icon: p.onSurface,
    spin: false,
  }),
  palette: (seed, _scheme, dark) => {
    const primary = dark ? tint(seed, 0.22) : shade(seed, 0.04);
    const secondary = mix(primary, dark ? "#C4B5FD" : "#38BDF8", 0.42);
    const tertiary = mix(primary, dark ? "#FDA4AF" : "#F472B6", 0.38);
    return makePalette({
      surface: dark ? "#0B1020" : "#EDF1F9",
      surfaceContainerLow: dark ? alpha("#FFFFFF", 0.05) : alpha("#FFFFFF", 0.6),
      surfaceContainer: dark ? alpha("#FFFFFF", 0.07) : alpha("#FFFFFF", 0.72),
      surfaceContainerHigh: dark ? alpha("#FFFFFF", 0.1) : alpha("#FFFFFF", 0.82),
      surfaceContainerHighest: dark ? alpha("#FFFFFF", 0.14) : alpha("#FFFFFF", 0.88),
      onSurface: dark ? "#F8FAFC" : "#101828",
      onSurfaceVariant: dark ? "#CBD5E1" : "#475467",
      outline: dark ? alpha("#FFFFFF", 0.18) : alpha("#1E293B", 0.16),
      outlineVariant: dark ? alpha("#FFFFFF", 0.12) : alpha("#1E293B", 0.1),
      primary,
      primaryContainer: alpha(mix(primary, dark ? "#0F172A" : "#FFFFFF", 0.28), dark ? 0.42 : 0.24),
      onPrimaryContainer: dark ? "#F8FAFC" : "#0F172A",
      secondary,
      secondaryContainer: alpha(mix(secondary, dark ? "#0F172A" : "#FFFFFF", 0.3), dark ? 0.36 : 0.2),
      onSecondaryContainer: dark ? "#F8FAFC" : "#0F172A",
      tertiary,
      tertiaryContainer: alpha(mix(tertiary, dark ? "#0F172A" : "#FFFFFF", 0.3), dark ? 0.36 : 0.2),
      onTertiaryContainer: dark ? "#F8FAFC" : "#0F172A",
    });
  },
  card: (_p, dark) => ({
    fill: dark ? alpha("#FFFFFF", 0.07) : alpha("#FFFFFF", 0.72),
    rx: 32,
    stroke: dark ? alpha("#FFFFFF", 0.2) : alpha("#1E293B", 0.14),
    strokeWidth: 1,
    filter: dark ? undefined : "url(#glassLift)",
    innerBorders: [{ inset: 1, stroke: "url(#glassRim)", width: 1 }],
  }),
  project: (_p, dark) => ({
    fill: dark ? alpha("#FFFFFF", 0.08) : alpha("#FFFFFF", 0.8),
    rx: 28,
    stroke: dark ? alpha("#FFFFFF", 0.2) : alpha("#1E293B", 0.14),
    strokeWidth: 1,
    filter: dark ? undefined : "url(#glassLift)",
    innerBorders: [{ inset: 1, stroke: "url(#glassRim)", width: 1 }],
  }),
  inner: (_p, dark) => ({
    fill: dark ? alpha("#FFFFFF", 0.06) : alpha("#FFFFFF", 0.55),
    rx: 22,
    stroke: dark ? alpha("#FFFFFF", 0.12) : alpha("#1E293B", 0.1),
    strokeWidth: 1,
    innerBorders: [{ inset: 1, stroke: "url(#glassRimIn)", width: 1 }],
  }),
  tile: (_p, dark) => ({
    fill: dark ? alpha("#FFFFFF", 0.08) : alpha("#FFFFFF", 0.6),
    rx: 22,
    stroke: dark ? alpha("#FFFFFF", 0.14) : alpha("#1E293B", 0.1),
    strokeWidth: 1,
    innerBorders: [{ inset: 1, stroke: "url(#glassRimIn)", width: 1 }],
  }),
  subtle: (_p, dark) => ({ fill: dark ? alpha("#FFFFFF", 0.1) : alpha("#FFFFFF", 0.7), rx: 16 }),
  row: (_p, dark) => ({
    fill: dark ? alpha("#FFFFFF", 0.05) : alpha("#FFFFFF", 0.66),
    rx: 32,
    stroke: dark ? alpha("#FFFFFF", 0.14) : alpha("#1E293B", 0.14),
    strokeWidth: 1,
    filter: dark ? undefined : "url(#glassLift)",
    innerBorders: [{ inset: 1, stroke: "url(#glassRim)", width: 1 }],
  }),
  rowFill: (_p, dark) => (dark ? alpha("#FFFFFF", 0.05) : alpha("#FFFFFF", 0.66)),
  chip: (p, dark, variant) => {
    const frost = dark ? alpha(mix(p.primary, "#0F172A", 0.55), 0.55) : alpha(mix(p.primary, "#FFFFFF", 0.68), 0.92);
    const frostFg = dark ? "#F8FAFC" : mix(p.primary, "#0F172A", 0.74);
    if (variant === "filled") return { fill: p.primary, fg: p.onPrimary, rx: 16 };
    if (variant === "outlined") return { fill: "none", fg: p.onSurface, rx: 16, stroke: dark ? alpha("#FFFFFF", 0.32) : alpha("#0F172A", 0.26), strokeWidth: 1 };
    if (variant === "tertiary") return { fill: p.tertiaryContainer, fg: p.onTertiaryContainer, rx: 16, stroke: alpha("#FFFFFF", dark ? 0.16 : 0.5), strokeWidth: 1 };
    return { fill: frost, fg: frostFg, rx: 16, stroke: alpha("#FFFFFF", dark ? 0.2 : 0.62), strokeWidth: 1 };
  },
  // Glass keeps its own material instead of a coloured gradient: the tint of the world
  // lives in one soft disc and a single hairline pane. No hue ramps, no blurred glows.
  defs: (p, dark) =>
    `<radialGradient id="glassTint" cx=".82" cy=".12" r=".8">` +
    `<stop offset="0" stop-color="${mix(p.primary, dark ? "#0B1020" : "#FFFFFF", dark ? 0.5 : 0.74)}" stop-opacity="${dark ? 0.5 : 0.7}"/>` +
    `<stop offset="1" stop-color="${mix(p.primary, dark ? "#0B1020" : "#FFFFFF", dark ? 0.5 : 0.74)}" stop-opacity="0"/>` +
    `</radialGradient>` +
    `<linearGradient id="glassPane" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="${dark ? "#FFFFFF" : "#FFFFFF"}" stop-opacity="${dark ? 0.14 : 0.5}"/>` +
    `<stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>` +
    `</linearGradient>` +
    // macOS 26 Liquid Glass: a thin specular rim drawn inside the shape, brighter at the
    // top-left and fading out toward the bottom-right, plus a soft outer drop shadow.
    ["glassRim", "glassRimIn"]
      .map((id, i) => {
        const inset = i === 0 ? 1 : 1.5;
        return `<linearGradient id="${id}" x1=".12" y1="0" x2=".88" y2="1">` +
          `<stop offset="0" stop-color="#FFFFFF" stop-opacity="${dark ? 0.62 : 0.95}"/>` +
          `<stop offset=".42" stop-color="#FFFFFF" stop-opacity="${dark ? 0.26 : 0.5}"/>` +
          `<stop offset="1" stop-color="${dark ? "#FFFFFF" : "#0F172A"}" stop-opacity="${(dark ? 0.34 : 0.2) / inset}"/>` +
          `</linearGradient>`;
      })
      .join("") +
    `<filter id="glassLift" x="-8%" y="-8%" width="116%" height="120%">` +
    `<feDropShadow dx="0" dy="3" stdDeviation="6" flood-color="${dark ? "#000000" : "#0F172A"}" flood-opacity="${dark ? 0.4 : 0.14}"/>` +
    `</filter>`,
  hero: (p, dark) =>
    `<circle class="pulse" cx="784" cy="58" r="150" fill="url(#glassTint)"/>` +
    `<circle cx="150" cy="150" r="126" fill="none" stroke="${alpha(dark ? "#FFFFFF" : "#0F172A", dark ? 0.22 : 0.12)}" stroke-width="1"/>`,
  backdrop: (_p, _dark, w, h) => `<rect x="0" y="0" width="${w}" height="${h}" rx="28" fill="url(#glassPane)" opacity=".5"/>`,
  divider: (p, dark, w, h) => {
    // macOS spotlight: a hairline with one wide, soft highlight that glides across it
    // and fades at both ends instead of a hard pill sitting in the middle.
    const y = h / 2;
    const len = 180;
    const range = w - len;
    return (
      `<rect x="0" y="${y - 0.5}" width="${w}" height="1" fill="${alpha(dark ? "#FFFFFF" : "#0F172A", dark ? 0.16 : 0.12)}"/>` +
      `<rect x="0" y="${y - 1.5}" width="${len}" height="3" rx="1.5" fill="${p.primary}" opacity=".85">` +
      `<animateTransform attributeName="transform" type="translate" values="0 0;${range} 0;0 0" keyTimes="0;.5;1" dur="9s" repeatCount="indefinite"/>` +
      `<animate attributeName="opacity" values="0;.85;.85;0;0;.85" keyTimes="0;.06;.44;.5;.94;1" dur="9s" repeatCount="indefinite"/>` +
      `</rect>`
    );
  },
};
