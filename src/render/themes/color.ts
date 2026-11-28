export function rgb(hex: string): [number, number, number] {
  const h = hex.trim().replace("#", "");
  if (h.length === 3) return h.split("").map((c) => parseInt(c + c, 16) || 0) as [number, number, number];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) || 0) as [number, number, number];
}

export function mix(a: string, b: string, t: number) {
  const pa = rgb(a);
  const pb = rgb(b);
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("");
}

export function alpha(hex: string, a: number) {
  const [r, g, b] = rgb(hex);
  return `rgba(${r},${g},${b},${+a.toFixed(3)})`;
}

export function luminance(hex: string) {
  const [r, g, b] = rgb(hex).map((v) => v / 255);
  const f = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

export function contrast(a: string, b: string) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** WCAG readable ink: the threshold is where white and black give the same contrast
 *  (~0.179 luminance). A fixed 0.45 cutoff painted white on mid tones. */
export function ink(hex: string, dark = "#000000", light = "#FFFFFF") {
  return contrast(hex, light) >= contrast(hex, dark) ? light : dark;
}

/** Nudge a color toward black or white until it clears `min` against `bg`.
 *  Hue is kept by mixing, so accents stay recognisable instead of turning gray. */
export function ensureContrast(fg: string, bg: string, min = 4.5) {
  if (contrast(fg, bg) >= min) return fg;
  const target = luminance(bg) > 0.42 ? "#000000" : "#FFFFFF";
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    if (contrast(mix(fg, target, mid), bg) >= min) hi = mid;
    else lo = mid;
  }
  return hi >= 0.999 ? target : mix(fg, target, Math.ceil(hi * 100) / 100);
}

export function tint(hex: string, t: number) {
  return mix(hex, "#FFFFFF", t);
}

export function shade(hex: string, t: number) {
  return mix(hex, "#000000", t);
}
