/**
 * Дзеркало CSS-токенів з src/styles/colors.css.
 * Використовуй у SVG / canvas / inline styles, де потрібен hex.
 */
export const colors = {
  brand: "#ffc400",
  brandForeground: "#1a1400",
  brandInk: "#b88600",
  brandDeep: "#e6b000",

  logoOrange: "#f77d22",
  logoRed: "#e40046",

  coral: "#ff7a45",
  coralSoft: "#ffe0ea",
  coralInk: "#be123c",
  coralInkMuted: "#9f1239",

  ink: "#141414",
  foreground: "#1c1c1c",
  background: "#ffffff",
  surface: "#f7f7f4",
  surfaceWarm: "#f7f7f5",
  secondary: "#f3f3f1",
  muted: "#f3f3f1",
  mutedForeground: "#3f4a5a",
  border: "#e8e8e4",

  accent: "#fff6d6",
  accentForeground: "#1c1c1c",
  accentCream: "#fffef5",
  accentWarm: "#fff8d6",

  telegram: "#229ed9",
  viber: "#7360f2",

  mapRoad: "#d8d8d4",
  mapRoadInner: "#f7f7f5",
  mapBuilding: "#e4e4e0",
} as const;

export type ColorToken = keyof typeof colors;
