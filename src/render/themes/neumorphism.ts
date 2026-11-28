import { accent, makePalette } from "./common";
import { mix } from "./color";
import type { Theme } from "./types";

export const neumorphism: Theme = {
  id: "neumorphism",
  fontFamily: "'Nunito Sans','Inter','Segoe UI',sans-serif",
  embedFont: false,
  textScale: 1.04,
  boldScale: 1.08,
  heading: { weight: 700, spacing: 0 },
  radius: {
    card: 28, project: 24, inner: 18, tile: 20, streak: 24, cell: 10,
    chip: 14, social: 18, button: 22, row: 28, bar: 8, icon: 16, avatar: 26,
  },
  line: { hairline: 1, strong: 1.5, cell: 1 },
  badge: "circle",
  dot: "circle",
  iconShape: "square",
  avatarShape: "square",
  socialShape: "square",
  cardPad: 0,
  bleed: 22,
  heroInset: 170,
  avatar: (p) => ({
    halo: { fill: p.primaryContainer, opacity: 0.8 },
    frame: { fill: p.surfaceContainerHigh, stroke: "url(#neuEdge)", strokeWidth: 1.5, filter: "url(#neuRaisedSm)" },
    inner: p.surfaceContainerHigh,
    icon: p.onSurface,
    spin: false,
  }),
  palette: (seed, _scheme, dark) => {
    const surface = dark ? "#1E2228" : "#E6E9EF";
    const surfaceContainerLowest = dark ? "#171A1F" : "#F1F3F8";
    const surfaceContainerLow = dark ? "#21252C" : "#E6E9EF";
    const surfaceContainer = dark ? "#242930" : "#E2E6ED";
    const surfaceContainerHigh = dark ? "#292E36" : "#DDE2EA";
    const surfaceContainerHighest = dark ? "#2F3540" : "#D5DBE5";
    const a = accent(seed, dark, surface);
    const container = (c: string) => mix(c, surface, dark ? 0.72 : 0.86);
    return makePalette({
      surface,
      surfaceContainerLowest,
      surfaceContainerLow,
      surfaceContainer,
      surfaceContainerHigh,
      surfaceContainerHighest,
      onSurface: dark ? "#ECF0F6" : "#20242B",
      onSurfaceVariant: dark ? "#A9B2BF" : "#525C6B",
      outline: dark ? "#434A56" : "#C1CAD6",
      outlineVariant: dark ? "#353B45" : "#D2D9E3",
      primary: a.primary,
      primaryContainer: container(a.primary),
      secondary: a.secondary,
      secondaryContainer: container(a.secondary),
      tertiary: a.tertiary,
      tertiaryContainer: container(a.tertiary),
      error: dark ? "#FFB4AB" : "#A0352B",
    });
  },
  card: () => ({ fill: "url(#neuCard)", rx: 28, stroke: "url(#neuEdge)", strokeWidth: 1.5, filter: "url(#neuLift)", innerBorders: [{ inset: 2, stroke: "url(#neuRim)", width: 1 }] }),
  project: () => ({ fill: "url(#neuCard)", rx: 24, stroke: "url(#neuEdge)", strokeWidth: 1.5, filter: "url(#neuLift)", innerBorders: [{ inset: 2, stroke: "url(#neuRim)", width: 1 }] }),
  inner: () => ({ fill: "url(#neuWell)", rx: 18, stroke: "url(#neuEdgeIn)", strokeWidth: 1 }),
  tile: (p, dark) => ({
    fill: dark ? "#242930" : "#E7EBF1",
    rx: 20,
    filter: "url(#neuRaisedSm)",
    stroke: "url(#neuEdge)",
    strokeWidth: 1,
  }),
  subtle: (p) => ({ fill: p.surfaceContainerHigh, rx: 16, stroke: "url(#neuEdge)", strokeWidth: 1 }),
  row: () => ({ fill: "url(#neuPaper)", rx: 28, stroke: "url(#neuEdge)", strokeWidth: 1, filter: "url(#neuLift)", innerBorders: [{ inset: 2, stroke: "url(#neuRim)", width: 1 }] }),
  rowFill: (p) => p.surfaceContainerLow,
  chip: (p, dark, variant) => {
    if (variant === "filled") return { fill: p.primary, fg: p.onPrimary, rx: 14 };
    if (variant === "tertiary") return { fill: p.tertiaryContainer, fg: p.onTertiaryContainer, rx: 14, filter: "url(#neuRaisedSm)" };
    if (variant === "outlined") return { fill: "none", fg: p.onSurfaceVariant, rx: 14, stroke: p.outline, strokeWidth: 1 };
    return { fill: dark ? "#242930" : "#E7EBF1", fg: p.onSurface, rx: 14, filter: "url(#neuRaisedSm)", stroke: "url(#neuEdge)", strokeWidth: 1 };
  },
  defs: (p, dark) => {
    const light = dark ? "#4A525C" : "#FFFFFF";
    const shade = dark ? "#000000" : "#A2ACBA";
    const cardTop = dark ? "#282D35" : "#F1F4F9";
    const cardBottom = dark ? "#1A1E23" : "#DBE0E9";
    return (
      `<filter id="neuLift" x="-30%" y="-30%" width="160%" height="160%">` +
      `<feDropShadow dx="-3" dy="-3" stdDeviation="4.5" flood-color="${light}" flood-opacity="${dark ? 0.55 : 0.82}"/>` +
      `<feDropShadow dx="4" dy="4" stdDeviation="5.5" flood-color="${shade}" flood-opacity="${dark ? 0.6 : 0.32}"/>` +
      `</filter>` +
      `<filter id="neuRaised" x="-80%" y="-80%" width="260%" height="260%">` +
      `<feDropShadow dx="-5" dy="-5" stdDeviation="5.5" flood-color="${light}" flood-opacity="${dark ? 0.72 : 0.9}"/>` +
      `<feDropShadow dx="5" dy="6" stdDeviation="6" flood-color="${shade}" flood-opacity="${dark ? 0.66 : 0.42}"/>` +
      `</filter>` +
      `<filter id="neuRaisedSm" x="-80%" y="-80%" width="260%" height="260%">` +
      `<feDropShadow dx="-2.5" dy="-2.5" stdDeviation="3" flood-color="${light}" flood-opacity="${dark ? 0.66 : 0.9}"/>` +
      `<feDropShadow dx="2.5" dy="3" stdDeviation="3.2" flood-color="${shade}" flood-opacity="${dark ? 0.6 : 0.38}"/>` +
      `</filter>` +
      `<linearGradient id="neuCard" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${cardTop}"/>` +
      `<stop offset=".55" stop-color="${p.surface}"/>` +
      `<stop offset="1" stop-color="${cardBottom}"/>` +
      `</linearGradient>` +
      `<linearGradient id="neuPaper" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${dark ? "#232830" : "#EEF1F6"}"/>` +
      `<stop offset=".6" stop-color="${p.surface}"/>` +
      `<stop offset="1" stop-color="${dark ? "#1B1F24" : "#E1E5EC"}"/>` +
      `</linearGradient>` +
      `<linearGradient id="neuWell" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${dark ? "#191D22" : "#D6DCE6"}"/>` +
      `<stop offset=".55" stop-color="${dark ? "#20252C" : "#E3E7EE"}"/>` +
      `<stop offset="1" stop-color="${dark ? "#2A3038" : "#F0F3F8"}"/>` +
      `</linearGradient>` +
      `<linearGradient id="neuEdge" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${light}" stop-opacity="${dark ? 0.6 : 0.95}"/>` +
      `<stop offset=".45" stop-color="${light}" stop-opacity="${dark ? 0.18 : 0.3}"/>` +
      `<stop offset="1" stop-color="${shade}" stop-opacity="${dark ? 0.55 : 0.45}"/>` +
      `</linearGradient>` +
      `<linearGradient id="neuEdgeIn" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${shade}" stop-opacity="${dark ? 0.7 : 0.45}"/>` +
      `<stop offset=".5" stop-color="${light}" stop-opacity="0"/>` +
      `<stop offset="1" stop-color="${light}" stop-opacity="${dark ? 0.55 : 0.9}"/>` +
      `</linearGradient>` +
      `<linearGradient id="neuRim" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${light}" stop-opacity="${dark ? 0.2 : 0.55}"/>` +
      `<stop offset="1" stop-color="${light}" stop-opacity="0"/>` +
      `</linearGradient>` +
      `<radialGradient id="neuGlow" cx=".5" cy=".5" r=".5">` +
      `<stop offset="0" stop-color="${p.primary}" stop-opacity="${dark ? 0.34 : 0.24}">` +
      `<animate attributeName="stop-opacity" values="${dark ? "0.24;0.42;0.24" : "0.14;0.3;0.14"}" dur="7s" repeatCount="indefinite"/>` +
      `</stop>` +
      `<stop offset=".62" stop-color="${p.tertiary}" stop-opacity="${dark ? 0.16 : 0.12}"/>` +
      `<stop offset="1" stop-color="${p.primary}" stop-opacity="0"/>` +
      `</radialGradient>`
    );
  },
  hero: (p, dark) =>
    `<circle cx="150" cy="150" r="126" fill="none" stroke="${p.outlineVariant}" stroke-width="1.5" opacity="${dark ? 0.6 : 0.8}"/>` +
    `<circle cx="792" cy="42" r="136" fill="url(#neuGlow)"/>` +
    `<g class="float">` +
    `<rect x="704" y="190" width="68" height="68" rx="22" fill="${p.surfaceContainerHigh}" filter="url(#neuRaised)"/>` +
    `<rect x="704" y="190" width="68" height="68" rx="22" fill="none" stroke="url(#neuEdge)" stroke-width="1.5"/>` +
    `<circle class="breathe" cx="738" cy="224" r="9" fill="${p.primary}" opacity=".65"/>` +
    `</g>`,
  backdrop: (p, _dark, w, h) => `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#neuPaper)"/>`,
  divider: (p, _dark, w, h) => {
    const y = h / 2;
    const len = 120;
    const range = w - len;
    return (
      `<rect x="0" y="${y - 3}" width="${w}" height="6" rx="3" fill="${p.surfaceContainerHigh}"/>` +
      `<rect x="0" y="${y - 3}" width="${w}" height="6" rx="3" fill="none" stroke="url(#neuEdgeIn)" stroke-width="1"/>` +
      `<rect x="0" y="${y - 1.5}" width="${len}" height="3" rx="1.5" fill="${p.primary}" opacity=".85">` +
      `<animateTransform attributeName="transform" type="translate" values="0 0;${range} 0;0 0" keyTimes="0;.55;1" dur="12s" repeatCount="indefinite"/>` +
      `<animate attributeName="opacity" values="0;.85;.85;0;0" keyTimes="0;.06;.48;.56;1" dur="12s" repeatCount="indefinite"/>` +
      `</rect>`
    );
  },
};
