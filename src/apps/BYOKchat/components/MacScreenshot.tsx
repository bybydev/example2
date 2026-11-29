import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useAppFonts } from "../../../shared/fonts";
import { BYOKCHAT_FONTS, BYOKCHAT_THEME } from "../theme";

export type MacScreenshotLayout = "centered" | "split-left" | "split-right";

export type MacScreenshotProps = {
  layout: MacScreenshotLayout;
  eyebrow: string;
  headline: string;
  subtitle: string;
  badges: string[];
  accentColor: string;
  secondaryGlowColor?: string;
  /** Path relative to public/, e.g. "apps/BYOKchat/macOS/1.0/01-chat-main.png" */
  screenshotImage: string;
};

const WINDOW_SHADOW =
  "0 44px 120px rgba(48, 25, 10, 0.22), 0 12px 32px rgba(48, 25, 10, 0.12)";

export const MacScreenshot: React.FC<MacScreenshotProps> = ({
  layout,
  eyebrow,
  headline,
  subtitle,
  badges,
  accentColor,
  secondaryGlowColor = BYOKCHAT_THEME.colors.byokBlue,
  screenshotImage,
}) => {
  useAppFonts(BYOKCHAT_FONTS);
  const { colors, fontFamily } = BYOKCHAT_THEME;

  const isSplit = layout === "split-left" || layout === "split-right";
  const isSplitRight = layout === "split-right";

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${colors.sunriseStart} 0%, ${colors.sunriseMid} 54%, ${colors.sunriseEnd} 100%)`,
        fontFamily,
        color: colors.warmInk,
        overflow: "hidden",
      }}
    >
      {/* Subtle warm editorial ambient glows */}
      <div
        style={{
          position: "absolute",
          width: 1450,
          height: 1450,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}26 0%, transparent 66%)`,
          top: -540,
          left: isSplitRight ? -320 : 140,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1350,
          height: 1350,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${secondaryGlowColor}1E 0%, transparent 68%)`,
          bottom: -520,
          right: isSplitRight ? 120 : -260,
        }}
      />

      {!isSplit ? (
        /* Centered Hero / Analytics Layout */
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            height: "100%",
            padding: "82px 120px 0 120px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Header block */}
          <div style={{ textAlign: "center", maxWidth: 2240 }}>
            <div
              style={{
                display: "inline-block",
                padding: "11px 28px",
                borderRadius: 999,
                border: `2px solid ${accentColor}45`,
                backgroundColor: `${accentColor}14`,
                color: accentColor,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              {eyebrow}
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: 96,
                lineHeight: 1.06,
                fontWeight: 800,
                letterSpacing: -3,
                color: colors.warmInk,
              }}
            >
              {headline}
            </h1>

            <p
              style={{
                margin: "18px auto 0 auto",
                fontSize: 36,
                lineHeight: 1.35,
                fontWeight: 500,
                color: colors.warmSecondary,
                maxWidth: 1840,
              }}
            >
              {subtitle}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 18,
                marginTop: 28,
              }}
            >
              {badges.map((badge) => (
                <div
                  key={badge}
                  style={{
                    padding: "11px 26px",
                    borderRadius: 999,
                    backgroundColor: colors.warmSurface,
                    border: `1.5px solid ${colors.warmBorder}`,
                    boxShadow: "0 4px 16px rgba(48, 25, 10, 0.06)",
                    fontSize: 25,
                    fontWeight: 600,
                    color: colors.warmInk,
                  }}
                >
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Native macOS window capture */}
          <div
            style={{
              marginTop: 42,
              width: 2060,
              borderRadius: 28,
              overflow: "hidden",
              border: `1.5px solid ${colors.warmBorder}`,
              boxShadow: WINDOW_SHADOW,
              backgroundColor: "#FAF3EA",
            }}
          >
            <Img
              src={staticFile(screenshotImage)}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
          </div>
        </div>
      ) : (
        /* Asymmetric Split Layout (split-left or split-right) */
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            height: "100%",
          }}
        >
          {/* Copy Column */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: isSplitRight ? undefined : 120,
              right: isSplitRight ? 120 : undefined,
              width: 920,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "11px 26px",
                borderRadius: 999,
                border: `2px solid ${accentColor}45`,
                backgroundColor: `${accentColor}14`,
                color: accentColor,
                fontSize: 25,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
                marginBottom: 30,
              }}
            >
              {eyebrow}
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: 92,
                lineHeight: 1.07,
                fontWeight: 800,
                letterSpacing: -3,
                color: colors.warmInk,
                whiteSpace: "pre-line",
              }}
            >
              {headline}
            </h1>

            <p
              style={{
                margin: "30px 0 0 0",
                fontSize: 36,
                lineHeight: 1.42,
                fontWeight: 500,
                color: colors.warmSecondary,
              }}
            >
              {subtitle}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 16,
                marginTop: 44,
              }}
            >
              {badges.map((badge) => (
                <div
                  key={badge}
                  style={{
                    padding: "13px 26px",
                    borderRadius: 18,
                    backgroundColor: colors.warmSurface,
                    border: `1.5px solid ${colors.warmBorder}`,
                    boxShadow: "0 4px 16px rgba(48, 25, 10, 0.06)",
                    fontSize: 26,
                    fontWeight: 600,
                    color: colors.warmInk,
                  }}
                >
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Anchored Native macOS Window (clean outer-edge bleed) */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              transform: "translateY(-50%)",
              left: isSplitRight ? -190 : 1110,
              width: 1960,
              borderRadius: 28,
              overflow: "hidden",
              border: `1.5px solid ${colors.warmBorder}`,
              boxShadow: WINDOW_SHADOW,
              backgroundColor: "#FAF3EA",
            }}
          >
            <Img
              src={staticFile(screenshotImage)}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
