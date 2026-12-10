import type { ReactNode } from "react";

export type ThemeName = "orange" | "violet";

/**
 * Variables de theme appliquees sur <html data-theme="...">.
 * Le site lit ces variables via les classes Tailwind brand-*.
 */
export const themes: Record<
  ThemeName,
  { label: string; swatch: string; accent: string; accentDark: string; accentLight: string; promo: string; promoInk: string; soft: string }
> = {
  orange: {
    label: "Orange Princess",
    swatch: "#ff5a1f",
    accent: "#ff5a1f",
    accentDark: "#e14a12",
    accentLight: "#fff3ec",
    promo: "#ff5a1f",
    promoInk: "#ffffff",
    soft: "#f5f1fb",
  },
  violet: {
    label: "Violet Royal",
    swatch: "#6d28d9",
    accent: "#6d28d9",
    accentDark: "#5b21b6",
    accentLight: "#f3ecff",
    promo: "#4c1d95",
    promoInk: "#ffffff",
    soft: "#f6f2ff",
  },
};

export const cssFor = (name: ThemeName): ReactNode => {
  const theme = themes[name];
  return `html[data-theme="${name}"]{--c-accent:${theme.accent};--c-accent-dark:${theme.accentDark};--c-accent-light:${theme.accentLight};--c-promo:${theme.promo};--c-promo-ink:${theme.promoInk};--c-soft:${theme.soft};}`;
};
