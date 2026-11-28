import { alpha, ensureContrast, mix, shade, tint } from "./color";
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
  heroInset: 180,
  avatar: (p, dark) => ({
    halo: { fill: "url(#glassAura)" },
    frame: { fill: "url(#glassDisc)", stroke: "url(#glassRim)", strokeWidth: 1.5, filter: "url(#glassFloat)" },
    inner: "url(#glassDisc)",
    icon: p.onSurface,
    spin: false,
  }),
  palette: (seed, _scheme, dark) => {
    const surface = dark ? "#0B1020" : "#EDF1F9";
    const primary = ensureContrast(dark ? tint(seed, 0.22) : shade(seed, 0.04), surface, 4.5);
    const secondary = mix(primary, dark ? "#C4B5FD" : "#38BDF8", 0.42);
    const tertiary = mix(primary, dark ? "#FDA4AF" : "#F472B6", 0.38);
    return makePalette({
      surface,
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
    fill: "url(#glassBody)",
    rx: 32,
    stroke: dark ? alpha("#FFFFFF", 0.26) : alpha("#1E293B", 0.14),
    strokeWidth: 1,
    filter: dark ? undefined : "url(#glassLift)",
    innerBorders: [{ inset: 1, stroke: "url(#glassRim)", width: 1 }],
  }),
  project: (_p, dark) => ({
    fill: "url(#glassBodyStrong)",
    rx: 28,
    stroke: dark ? alpha("#FFFFFF", 0.26) : alpha("#1E293B", 0.14),
    strokeWidth: 1,
    filter: dark ? undefined : "url(#glassLift)",
    innerBorders: [{ inset: 1, stroke: "url(#glassRim)", width: 1 }],
  }),
  inner: (_p, dark) => ({
    fill: "url(#glassWell)",
    rx: 22,
    stroke: dark ? alpha("#FFFFFF", 0.14) : alpha("#1E293B", 0.1),
    strokeWidth: 1,
    innerBorders: [{ inset: 1, stroke: "url(#glassRimIn)", width: 1 }],
  }),
  tile: (_p, dark) => ({
    fill: "url(#glassBody)",
    rx: 22,
    stroke: dark ? alpha("#FFFFFF", 0.16) : alpha("#1E293B", 0.1),
    strokeWidth: 1,
    innerBorders: [{ inset: 1, stroke: "url(#glassRimIn)", width: 1 }],
  }),
  subtle: (_p, dark) => ({ fill: dark ? alpha("#FFFFFF", 0.1) : alpha("#FFFFFF", 0.7), rx: 16 }),
  row: (_p, dark) => ({
    fill: "url(#glassBody)",
    rx: 32,
    stroke: dark ? alpha("#FFFFFF", 0.2) : alpha("#1E293B", 0.14),
    strokeWidth: 1,
    filter: dark ? undefined : "url(#glassLift)",
    innerBorders: [{ inset: 1, stroke: "url(#glassRim)", width: 1 }],
  }),
  rowFill: (_p, dark) => (dark ? alpha("#FFFFFF", 0.05) : alpha("#FFFFFF", 0.66)),
  chip: (p, dark, variant) => {
    const frostFg = dark ? "#F8FAFC" : mix(p.primary, "#0F172A", 0.74);
    if (variant === "filled") return { fill: p.primary, fg: p.onPrimary, rx: 16 };
    if (variant === "outlined") return { fill: "none", fg: p.onSurface, rx: 16, stroke: dark ? alpha("#FFFFFF", 0.32) : alpha("#0F172A", 0.26), strokeWidth: 1 };
    if (variant === "tertiary") return { fill: p.tertiaryContainer, fg: p.onTertiaryContainer, rx: 16, stroke: alpha("#FFFFFF", dark ? 0.16 : 0.5), strokeWidth: 1 };
    return { fill: "url(#glassChip)", fg: frostFg, rx: 16, stroke: alpha("#FFFFFF", dark ? 0.24 : 0.7), strokeWidth: 1 };
  },
  defs: (p, dark) => {
    const tintColor = mix(p.primary, dark ? "#0F172A" : "#FFFFFF", dark ? 0.7 : 0.8);
    const rimDark = dark ? "#FFFFFF" : "#0F172A";
    const bodyTop = dark ? 0.16 : 0.94;
    const bodyMid = dark ? 0.07 : 0.74;
    return (
      `<radialGradient id="glassTint" cx=".82" cy=".12" r=".8">` +
      `<stop offset="0" stop-color="${mix(p.primary, dark ? "#0B1020" : "#FFFFFF", dark ? 0.45 : 0.68)}" stop-opacity="${dark ? 0.55 : 0.72}">` +
      `<animate attributeName="stop-opacity" values="${dark ? "0.4;0.62;0.4" : "0.56;0.8;0.56"}" dur="8s" repeatCount="indefinite"/>` +
      `</stop>` +
      `<stop offset="1" stop-color="${mix(p.primary, dark ? "#0B1020" : "#FFFFFF", dark ? 0.45 : 0.68)}" stop-opacity="0"/>` +
      `</radialGradient>` +
      `<linearGradient id="glassPane" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0" stop-color="#FFFFFF" stop-opacity="${dark ? 0.14 : 0.5}"/>` +
      `<stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>` +
      `</linearGradient>` +
      `<linearGradient id="glassBody" x1="0" y1="0" x2=".9" y2="1">` +
      `<stop offset="0" stop-color="#FFFFFF" stop-opacity="${bodyTop}"/>` +
      `<stop offset=".34" stop-color="#FFFFFF" stop-opacity="${bodyMid}"/>` +
      `<stop offset=".76" stop-color="${tintColor}" stop-opacity="${dark ? 0.08 : 0.52}"/>` +
      `<stop offset="1" stop-color="${tintColor}" stop-opacity="${dark ? 0.14 : 0.68}"/>` +
      `</linearGradient>` +
      `<linearGradient id="glassBodyStrong" x1="0" y1="0" x2=".9" y2="1">` +
      `<stop offset="0" stop-color="#FFFFFF" stop-opacity="${dark ? 0.2 : 0.98}"/>` +
      `<stop offset=".38" stop-color="#FFFFFF" stop-opacity="${dark ? 0.09 : 0.82}"/>` +
      `<stop offset="1" stop-color="${tintColor}" stop-opacity="${dark ? 0.16 : 0.72}"/>` +
      `</linearGradient>` +
      `<linearGradient id="glassWell" x1="0" y1="0" x2=".9" y2="1">` +
      `<stop offset="0" stop-color="#FFFFFF" stop-opacity="${dark ? 0.08 : 0.66}"/>` +
      `<stop offset=".7" stop-color="${tintColor}" stop-opacity="${dark ? 0.06 : 0.3}"/>` +
      `<stop offset="1" stop-color="${tintColor}" stop-opacity="${dark ? 0.1 : 0.42}"/>` +
      `</linearGradient>` +
      `<linearGradient id="glassChip" x1="0" y1="0" x2=".8" y2="1">` +
      `<stop offset="0" stop-color="#FFFFFF" stop-opacity="${dark ? 0.18 : 0.9}"/>` +
      `<stop offset="1" stop-color="${tintColor}" stop-opacity="${dark ? 0.24 : 0.7}"/>` +
      `</linearGradient>` +
      `<linearGradient id="glassDisc" x1=".12" y1="0" x2=".88" y2="1">` +
      `<stop offset="0" stop-color="#FFFFFF" stop-opacity="${dark ? 0.34 : 0.96}"/>` +
      `<stop offset=".48" stop-color="${tintColor}" stop-opacity="${dark ? 0.22 : 0.62}"/>` +
      `<stop offset="1" stop-color="${tintColor}" stop-opacity="${dark ? 0.3 : 0.78}"/>` +
      `</linearGradient>` +
      `<radialGradient id="glassAura" cx=".5" cy=".42" r=".62">` +
      `<stop offset="0" stop-color="${p.primary}" stop-opacity="${dark ? 0.34 : 0.28}"/>` +
      `<stop offset=".68" stop-color="${p.tertiary}" stop-opacity="${dark ? 0.14 : 0.12}"/>` +
      `<stop offset="1" stop-color="${p.primary}" stop-opacity="0"/>` +
      `</radialGradient>` +
      // A thin specular rim inside the shape, brightest at the top-left and fading
      // toward the bottom-right, plus a narrow inner reflection for the second pane.
      `<linearGradient id="glassRim" x1=".1" y1="0" x2=".9" y2="1">` +
      `<stop offset="0" stop-color="#FFFFFF" stop-opacity="${dark ? 0.72 : 0.98}"/>` +
      `<stop offset=".42" stop-color="#FFFFFF" stop-opacity="${dark ? 0.28 : 0.55}"/>` +
      `<stop offset="1" stop-color="${rimDark}" stop-opacity="${dark ? 0.3 : 0.16}"/>` +
      `</linearGradient>` +
      `<linearGradient id="glassRimIn" x1=".12" y1="0" x2=".88" y2="1">` +
      `<stop offset="0" stop-color="#FFFFFF" stop-opacity="${dark ? 0.42 : 0.75}"/>` +
      `<stop offset=".5" stop-color="#FFFFFF" stop-opacity="${dark ? 0.12 : 0.26}"/>` +
      `<stop offset="1" stop-color="${rimDark}" stop-opacity="${dark ? 0.22 : 0.1}"/>` +
      `</linearGradient>` +
      `<linearGradient id="glassSheen" x1="0" y1="0" x2="1" y2="0">` +
      `<stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/>` +
      `<stop offset=".5" stop-color="#FFFFFF" stop-opacity="${dark ? 0.3 : 0.46}"/>` +
      `<stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>` +
      `</linearGradient>` +
      // Two shadows: a tight contact shadow and a wide ambient one. Both are filters,
      // so the cards stay pure vector and survive the README sanitizer.
      `<filter id="glassLift" x="-15%" y="-30%" width="130%" height="170%">` +
      `<feDropShadow dx="0" dy="1.5" stdDeviation="2" flood-color="${dark ? "#000000" : "#0F172A"}" flood-opacity="${dark ? 0.5 : 0.16}"/>` +
      `<feDropShadow dx="0" dy="9" stdDeviation="13" flood-color="${dark ? "#000000" : "#0F172A"}" flood-opacity="${dark ? 0.42 : 0.16}"/>` +
      `</filter>` +
      `<filter id="glassFloat" x="-40%" y="-40%" width="180%" height="180%">` +
      `<feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="${dark ? "#000000" : "#0F172A"}" flood-opacity="${dark ? 0.5 : 0.18}"/>` +
      `<feDropShadow dx="0" dy="8" stdDeviation="9" flood-color="${dark ? "#000000" : "#0F172A"}" flood-opacity="${dark ? 0.36 : 0.14}"/>` +
      `</filter>`
    );
  },
  hero: (p, dark) =>
    // Liquid-glass hero: a soft tinted bloom, a single hairline halo, a moving
    // specular sweep behind the copy and one floating pane at the right edge.
    `<circle class="pulse" cx="784" cy="58" r="150" fill="url(#glassTint)"/>` +
    `<g opacity="${dark ? 0.25 : 0.55}" transform="rotate(-16 420 150)">` +
    `<rect x="-360" y="-90" width="180" height="480" fill="url(#glassSheen)">` +
    `<animateTransform attributeName="transform" type="translate" values="0 0;1240 0;1240 0" keyTimes="0;.55;1" dur="13s" repeatCount="indefinite"/>` +
    `</rect>` +
    `</g>` +
    `<circle cx="150" cy="150" r="126" fill="none" stroke="${alpha(dark ? "#FFFFFF" : "#0F172A", dark ? 0.22 : 0.12)}" stroke-width="1"/>` +
    `<g class="float">` +
    `<rect x="706" y="196" width="62" height="62" rx="18" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1" filter="url(#glassFloat)"/>` +
    `<circle cx="737" cy="227" r="7" fill="${p.primary}" opacity=".7"/>` +
    `</g>`,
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
