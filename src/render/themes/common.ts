import type { Palette } from "../types";
import { contrast, ensureContrast, ink, mix, shade, tint } from "./color";

export interface PaletteInput {
  surface: string;
  surfaceDim?: string;
  surfaceBright?: string;
  surfaceContainerLowest?: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;
  onSurface: string;
  onSurfaceVariant: string;
  outline: string;
  outlineVariant: string;
  primary: string;
  onPrimary?: string;
  primaryContainer: string;
  onPrimaryContainer?: string;
  secondary: string;
  onSecondary?: string;
  secondaryContainer: string;
  onSecondaryContainer?: string;
  tertiary: string;
  onTertiary?: string;
  tertiaryContainer: string;
  onTertiaryContainer?: string;
  error?: string;
  onError?: string;
  errorContainer?: string;
  onErrorContainer?: string;
  inverseSurface?: string;
  inverseOnSurface?: string;
  inversePrimary?: string;
  shadow?: string;
}

function onFill(fill: string, fg: string, min = 4.5) {
  return contrast(fg, fill) >= min ? fg : ink(fill);
}

export function makePalette(x: PaletteInput): Palette {
  const error = x.error ?? "#B3261E";
  const errorContainer = x.errorContainer ?? tint(error, 0.82);
  const inverseSurface = x.inverseSurface ?? ink(x.surface);
  return {
    primary: x.primary,
    onPrimary: onFill(x.primary, x.onPrimary ?? ink(x.primary)),
    primaryContainer: x.primaryContainer,
    onPrimaryContainer: onFill(x.primaryContainer, x.onPrimaryContainer ?? ink(x.primaryContainer)),
    secondary: x.secondary,
    onSecondary: onFill(x.secondary, x.onSecondary ?? ink(x.secondary)),
    secondaryContainer: x.secondaryContainer,
    onSecondaryContainer: onFill(x.secondaryContainer, x.onSecondaryContainer ?? ink(x.secondaryContainer)),
    tertiary: x.tertiary,
    onTertiary: onFill(x.tertiary, x.onTertiary ?? ink(x.tertiary)),
    tertiaryContainer: x.tertiaryContainer,
    onTertiaryContainer: onFill(x.tertiaryContainer, x.onTertiaryContainer ?? ink(x.tertiaryContainer)),
    error,
    onError: onFill(error, x.onError ?? ink(error)),
    errorContainer,
    onErrorContainer: onFill(errorContainer, x.onErrorContainer ?? ink(errorContainer)),
    surface: x.surface,
    surfaceDim: x.surfaceDim ?? shade(x.surface, 0.08),
    surfaceBright: x.surfaceBright ?? tint(x.surface, 0.08),
    surfaceContainerLowest: x.surfaceContainerLowest ?? x.surface,
    surfaceContainerLow: x.surfaceContainerLow,
    surfaceContainer: x.surfaceContainer,
    surfaceContainerHigh: x.surfaceContainerHigh,
    surfaceContainerHighest: x.surfaceContainerHighest,
    onSurface: x.onSurface,
    onSurfaceVariant: x.onSurfaceVariant,
    outline: x.outline,
    outlineVariant: x.outlineVariant,
    inverseSurface,
    inverseOnSurface: onFill(inverseSurface, x.inverseOnSurface ?? ink(inverseSurface)),
    inversePrimary: x.inversePrimary ?? mix(x.primary, x.surface, 0.35),
    scrim: "#000000",
    shadow: x.shadow ?? "#000000",
  };
}

export function accent(seed: string, dark: boolean, surface = dark ? "#111318" : "#FFFFFF") {
  // The seed keeps its hue, but the accent has to clear 4.5:1 on the theme surface:
  // yellow and lime seeds otherwise produce near-invisible headings and icons.
  const primary = ensureContrast(dark ? tint(seed, 0.16) : shade(seed, 0.08), surface, 4.5);
  const primaryContainer = dark ? mix(primary, "#000000", 0.58) : tint(primary, 0.84);
  const secondarySeed = mix(primary, dark ? "#A7ADB8" : "#6B7280", 0.42);
  const tertiarySeed = mix(primary, dark ? "#C4B5FD" : "#0EA5A4", 0.38);
  return {
    primary,
    primaryContainer,
    secondary: ensureContrast(secondarySeed, surface, 3),
    secondaryContainer: dark ? mix(secondarySeed, "#000000", 0.58) : tint(secondarySeed, 0.8),
    tertiary: ensureContrast(tertiarySeed, surface, 3),
    tertiaryContainer: dark ? mix(tertiarySeed, "#000000", 0.58) : tint(tertiarySeed, 0.8),
  };
}

