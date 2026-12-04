import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useAppFonts } from "../../../shared/fonts";
import { SPOKIO_FONTS, SPOKIO_THEME } from "../theme";

export type SpokioVisualVariant = "light" | "dark";

export type SpokioVariantStyles = {
  isDark: boolean;
  canvasBackground: string;
  headlineColor: string;
  subtitleColor: string;
  accent: string;
  eyebrowBg: string;
  eyebrowBorder: string;
  eyebrowText: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  badgeShadow: string;
  windowBorder: string;
  windowShadow: string;
  windowSurfaceBg: string;
  dotPatternColor: string;
  primaryGlowOpacity: string;
  secondaryGlowOpacity: string;
};

export function getSpokioVariantStyles(
  variant: SpokioVisualVariant,
  accentOverride?: string
): SpokioVariantStyles {
  const { colors } = SPOKIO_THEME;
  const isDark = variant === "dark";
  const accent =
    accentOverride ?? (isDark ? colors.darkAccent : colors.lightAccent);

  if (isDark) {
    return {
      isDark: true,
      canvasBackground: `linear-gradient(150deg, ${colors.darkCanvasStart} 0%, ${colors.darkCanvasMid} 52%, ${colors.darkCanvasEnd} 100%)`,
      headlineColor: colors.darkInk,
      subtitleColor: colors.darkSecondary,
      accent,
      eyebrowBg: `${accent}24`,
      eyebrowBorder: `${accent}66`,
      eyebrowText: "#D4BBFF",
      badgeBg: colors.darkSurface,
      badgeBorder: "rgba(255, 255, 255, 0.16)",
      badgeText: "#F2F0F7",
      badgeShadow: "0 8px 26px rgba(0, 0, 0, 0.34)",
      windowBorder: colors.darkWindowBorder,
      windowShadow:
        "0 52px 144px rgba(0, 0, 0, 0.70), 0 16px 40px rgba(0, 0, 0, 0.45)",
      windowSurfaceBg: "#201E29",
      dotPatternColor: "rgba(255, 255, 255, 0.035)",
      primaryGlowOpacity: "38",
      secondaryGlowOpacity: "2B",
    };
  }

  return {
    isDark: false,
    canvasBackground: `linear-gradient(150deg, ${colors.lightCanvasStart} 0%, ${colors.lightCanvasMid} 52%, ${colors.lightCanvasEnd} 100%)`,
    headlineColor: colors.lightInk,
    subtitleColor: colors.lightSecondary,
    accent,
    eyebrowBg: `${accent}14`,
    eyebrowBorder: `${accent}40`,
    eyebrowText: accent,
    badgeBg: colors.lightSurface,
    badgeBorder: colors.lightBorder,
    badgeText: colors.lightInk,
    badgeShadow: "0 6px 20px rgba(31, 29, 43, 0.06)",
    windowBorder: colors.lightWindowBorder,
    windowShadow:
      "0 46px 128px rgba(31, 29, 43, 0.20), 0 14px 36px rgba(109, 60, 235, 0.12)",
    windowSurfaceBg: "#F7F6FA",
    dotPatternColor: "rgba(109, 60, 235, 0.045)",
    primaryGlowOpacity: "26",
    secondaryGlowOpacity: "1E",
  };
}

type SpokioCanvasProps = {
  variant: SpokioVisualVariant;
  accentColor?: string;
  secondaryGlowColor?: string;
  glowFlip?: boolean;
  children: React.ReactNode;
};

export const SpokioCanvas: React.FC<SpokioCanvasProps> = ({
  variant,
  accentColor,
  secondaryGlowColor,
  glowFlip = false,
  children,
}) => {
  useAppFonts(SPOKIO_FONTS);
  const styles = getSpokioVariantStyles(variant, accentColor);
  const secondary =
    secondaryGlowColor ??
    (styles.isDark ? SPOKIO_THEME.colors.indigo : SPOKIO_THEME.colors.orchid);

  return (
    <AbsoluteFill
      style={{
        background: styles.canvasBackground,
        fontFamily: SPOKIO_THEME.bodyFontFamily,
        color: styles.headlineColor,
        overflow: "hidden",
      }}
    >
      {/* Subtle radial dot texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${styles.dotPatternColor} 1.5px, transparent 1.5px)`,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Primary ambient violet halo */}
      <div
        style={{
          position: "absolute",
          width: 1550,
          height: 1550,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${styles.accent}${styles.primaryGlowOpacity} 0%, transparent 66%)`,
          top: -580,
          left: glowFlip ? -280 : 180,
        }}
      />

      {/* Secondary ambient halo */}
      <div
        style={{
          position: "absolute",
          width: 1450,
          height: 1450,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${secondary}${styles.secondaryGlowOpacity} 0%, transparent 68%)`,
          bottom: -560,
          right: glowFlip ? 120 : -240,
        }}
      />

      {children}
    </AbsoluteFill>
  );
};

export const EyebrowPill: React.FC<{
  label: string;
  styles: SpokioVariantStyles;
  showAppIcon?: boolean;
  marginBottom?: number;
}> = ({ label, styles, showAppIcon = false, marginBottom = 24 }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      padding: showAppIcon ? "8px 26px 8px 10px" : "10px 26px",
      borderRadius: 999,
      border: `2px solid ${styles.eyebrowBorder}`,
      backgroundColor: styles.eyebrowBg,
      color: styles.eyebrowText,
      fontFamily: SPOKIO_THEME.bodyFontFamily,
      fontSize: 24,
      fontWeight: 700,
      letterSpacing: 2.8,
      textTransform: "uppercase",
      marginBottom,
    }}
  >
    {showAppIcon ? (
      <Img
        src={staticFile(SPOKIO_THEME.appIconFile)}
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          display: "block",
          boxShadow: "0 4px 12px rgba(109, 60, 235, 0.32)",
        }}
      />
    ) : null}
    <span>{label}</span>
  </div>
);

export const FeatureBadges: React.FC<{
  badges: readonly string[];
  styles: SpokioVariantStyles;
  align?: "center" | "left";
  marginTop?: number;
  variantStyle?: "pill" | "chip";
}> = ({
  badges,
  styles,
  align = "left",
  marginTop = 32,
  variantStyle = "pill",
}) => (
  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: align === "center" ? "center" : "flex-start",
      gap: 16,
      marginTop,
    }}
  >
    {badges.map((badge) => (
      <div
        key={badge}
        style={{
          padding: variantStyle === "chip" ? "13px 26px" : "11px 26px",
          borderRadius: variantStyle === "chip" ? 18 : 999,
          backgroundColor: styles.badgeBg,
          border: `1.5px solid ${styles.badgeBorder}`,
          boxShadow: styles.badgeShadow,
          fontFamily: SPOKIO_THEME.bodyFontFamily,
          fontSize: 25,
          fontWeight: 600,
          color: styles.badgeText,
        }}
      >
        {badge}
      </div>
    ))}
  </div>
);
