import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useAppFonts } from "../../../shared/fonts";
import { BYOKCHAT_FONTS, BYOKCHAT_THEME } from "../theme";

export type MacDualThemeScreenshotProps = {
  eyebrow: string;
  headline: string;
  subtitle: string;
  leftLabel: string;
  leftImage: string;
  rightLabel: string;
  rightImage: string;
};

export const MacDualThemeScreenshot: React.FC<MacDualThemeScreenshotProps> = ({
  eyebrow,
  headline,
  subtitle,
  leftLabel,
  leftImage,
  rightLabel,
  rightImage,
}) => {
  useAppFonts(BYOKCHAT_FONTS);
  const { colors, fontFamily } = BYOKCHAT_THEME;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.studioDark,
        fontFamily,
        color: colors.textPrimary,
        overflow: "hidden",
        padding: "108px 112px 0 112px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Left cool indigo/blue glow behind Dark Themes window */}
      <div
        style={{
          position: "absolute",
          width: 1500,
          height: 1500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.34) 0%, rgba(56, 189, 248, 0.12) 38%, transparent 70%)",
          bottom: -240,
          left: -120,
        }}
      />

      {/* Right warm Blossom rose glow behind Light Theme window */}
      <div
        style={{
          position: "absolute",
          width: 1500,
          height: 1500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(236, 72, 153, 0.32) 0%, rgba(251, 146, 60, 0.12) 40%, transparent 70%)",
          bottom: -240,
          right: -120,
        }}
      />

      {/* Header */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          maxWidth: 2200,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "11px 28px",
            borderRadius: 999,
            border: "1.5px solid rgba(255, 255, 255, 0.22)",
            backgroundColor: "rgba(255, 255, 255, 0.08)",
            color: "#E2E8F0",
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
            color: "#FFFFFF",
          }}
        >
          {headline}
        </h1>

        <p
          style={{
            margin: "20px auto 0 auto",
            fontSize: 36,
            lineHeight: 1.35,
            fontWeight: 500,
            color: "#94A3B8",
            maxWidth: 1860,
          }}
        >
          {subtitle}
        </p>
      </div>

      {/* Side-by-side native 1280x1040 Theme Windows */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          marginTop: 64,
          display: "flex",
          justifyContent: "center",
          gap: 96,
          width: "100%",
        }}
      >
        {/* Left: Dark Themes */}
        <div
          style={{
            width: 1280,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              marginBottom: 20,
              padding: "9px 22px",
              borderRadius: 999,
              backgroundColor: "rgba(99, 102, 241, 0.20)",
              border: "1.5px solid rgba(129, 140, 248, 0.45)",
              color: "#C7D2FE",
              fontSize: 23,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {leftLabel}
          </div>

          <div
            style={{
              width: 1280,
              borderRadius: 24,
              overflow: "hidden",
              border: "1.5px solid rgba(255, 255, 255, 0.16)",
              boxShadow: "0 40px 100px rgba(0, 0, 0, 0.55)",
            }}
          >
            <Img
              src={staticFile(leftImage)}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
          </div>
        </div>

        {/* Right: Light & Live Preview */}
        <div
          style={{
            width: 1280,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              marginBottom: 20,
              padding: "9px 22px",
              borderRadius: 999,
              backgroundColor: "rgba(236, 72, 153, 0.20)",
              border: "1.5px solid rgba(244, 114, 182, 0.50)",
              color: "#FBCFE8",
              fontSize: 23,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {rightLabel}
          </div>

          <div
            style={{
              width: 1280,
              borderRadius: 24,
              overflow: "hidden",
              border: "1.5px solid rgba(255, 255, 255, 0.24)",
              boxShadow: "0 40px 100px rgba(0, 0, 0, 0.50)",
            }}
          >
            <Img
              src={staticFile(rightImage)}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
