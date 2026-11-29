import type { FontSpec } from "../../shared/types";

/**
 * Add app-specific font files to public/apps/BYOKchat/fonts/ and register them here.
 * Example:
 *   {
 *     family: "BYOKDisplay",
 *     file: "apps/BYOKchat/fonts/PlusJakartaSans-Bold.woff2",
 *     weight: 700,
 *     style: "normal",
 *   },
 */
export const BYOKCHAT_FONTS: readonly FontSpec[] = [];

export const BYOKCHAT_THEME = {
  appName: "BYOKchat",
  fontFamily:
    '"BYOKDisplay", -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  monoFamily:
    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
  colors: {
    // Dark tokens (used by iOS scaffold & dark macOS slides)
    background: "#070B16",
    surface: "#10172A",
    surfaceElevated: "#172038",
    border: "rgba(148, 163, 184, 0.22)",
    textPrimary: "#F8FAFC",
    textSecondary: "#94A3B8",
    textMuted: "#64748B",
    cyan: "#38BDF8",
    indigo: "#6366F1",
    emerald: "#34D399",

    // Authentic BYOKchat macOS Sunrise / Brand / Blossom tokens
    sunriseStart: "#FFF9F2",
    sunriseMid: "#FDEEE0",
    sunriseEnd: "#FBDCC0",
    warmInk: "#211915",
    warmSecondary: "#615047",
    warmSurface: "rgba(255, 252, 248, 0.86)",
    warmBorder: "rgba(120, 74, 42, 0.16)",
    coral: "#EA580C",
    byokBlue: "#4F6BFF",
    amber: "#D97706",
    teal: "#0D9488",
    studioDark: "#111520",
    blossomPink: "#EC4899",
  },
} as const;
