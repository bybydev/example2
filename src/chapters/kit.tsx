import React from "react";
import { interpolate } from "remotion";
import { TOKENS, TONE_STYLES } from "../theme/tokens";
import type { SemanticTone } from "../theme/tokens";
import { springAt } from "../ui/motion";

/** Live content canvas inside `<Stage compactPadding />` (1920-160 x 1080-108). */
export const CANVAS_W = 1760;
export const CANVAS_H = 972;

/** Fixed-size relative container so beats never trigger flex-stack jumps. */
export const BeatCanvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "relative", width: "100%", height: "100%" }}>{children}</div>
);

/** Full-canvas SVG overlay for connectors anchored to explicit coordinates. */
export const OverlaySvg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg
    width={CANVAS_W}
    height={CANVAS_H}
    viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
    style={{
      position: "absolute",
      left: 0,
      top: 0,
      overflow: "visible",
      pointerEvents: "none",
    }}
  >
    {children}
  </svg>
);

type RevealOptions = {
  y?: number;
  x?: number;
  damping?: number;
  stiffness?: number;
  mass?: number;
};

/** Spring-driven reveal returning `opacity` + `transform` directly (no CSS overwrite bugs). */
export const appear = (
  frame: number,
  fps: number,
  start: number,
  options?: RevealOptions
): { opacity: number; transform: string } => {
  const p = springAt(frame, fps, start, {
    damping: options?.damping ?? 18,
    stiffness: options?.stiffness ?? 150,
    mass: options?.mass ?? 0.85,
  });
  const opacity = Math.max(0, Math.min(1, p));
  const dx = interpolate(p, [0, 1], [options?.x ?? 0, 0]);
  const dy = interpolate(p, [0, 1], [options?.y ?? 16, 0]);
  return { opacity, transform: `translate(${dx}px, ${dy}px)` };
};

/** Pop/scale-in reveal for chips and badges. */
export const pop = (
  frame: number,
  fps: number,
  start: number,
  from = 0.8
): { opacity: number; transform: string } => {
  const p = springAt(frame, fps, start, { damping: 13, stiffness: 190, mass: 0.8 });
  const opacity = Math.max(0, Math.min(1, p * 1.2));
  return { opacity, transform: `scale(${interpolate(p, [0, 1], [from, 1])})` };
};

/** Fade-out helper for phase handoffs (1 -> 0). */
export const exitAt = (
  frame: number,
  start: number,
  duration = 10
): { opacity: number; transform?: string } => {
  const o = interpolate(frame, [start, start + Math.max(1, duration)], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { opacity: o };
};

export const Panel: React.FC<{
  children: React.ReactNode;
  tone?: SemanticTone;
  glow?: boolean;
  padding?: number;
  style?: React.CSSProperties;
}> = ({ children, tone = "neutral", glow = false, padding, style }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        boxSizing: "border-box",
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${tone === "neutral" ? TOKENS.colors.border : t.border}`,
        borderRadius: 24,
        boxShadow: glow
          ? `0 0 36px ${t.glow}, 0 16px 36px rgba(0, 0, 0, 0.32)`
          : "0 14px 30px rgba(0, 0, 0, 0.28)",
        ...(padding !== undefined ? { padding } : null),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Chip: React.FC<{
  children: React.ReactNode;
  tone?: SemanticTone;
  style?: React.CSSProperties;
}> = ({ children, tone = "cyan", style }) => {
  const t = TONE_STYLES[tone];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 16px",
        borderRadius: 999,
        backgroundColor: t.bg,
        border: `1.5px solid ${t.border}`,
        color: t.main,
        fontFamily: TOKENS.fonts.mono,
        fontSize: 18,
        fontWeight: 700,
        letterSpacing: "0.03em",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  );
};

export const StepNode: React.FC<{
  index?: React.ReactNode;
  title: string;
  sublabel?: string;
  tone?: SemanticTone;
  width?: number | string;
  height?: number;
  glow?: boolean;
  compact?: boolean;
  style?: React.CSSProperties;
}> = ({
  index,
  title,
  sublabel,
  tone = "cyan",
  width,
  height,
  glow = false,
  compact = false,
  style,
}) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        boxSizing: "border-box",
        width,
        height,
        borderRadius: compact ? 16 : 20,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${t.border}`,
        boxShadow: glow
          ? `0 0 30px ${t.glow}, 0 10px 24px rgba(0, 0, 0, 0.28)`
          : "0 10px 24px rgba(0, 0, 0, 0.25)",
        display: "flex",
        alignItems: "center",
        gap: compact ? 10 : 14,
        padding: compact ? "10px 14px" : "14px 18px",
        ...style,
      }}
    >
      {index !== undefined && index !== null ? (
        <span
          style={{
            width: compact ? 28 : 36,
            height: compact ? 28 : 36,
            borderRadius: compact ? 9 : 12,
            backgroundColor: t.bg,
            border: `1.5px solid ${t.border}`,
            color: t.main,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: compact ? 14 : 17,
            fontWeight: 800,
            flexShrink: 0,
          }}
        >
          {index}
        </span>
      ) : null}
      <span style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
        <span
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: compact ? 18 : 23,
            fontWeight: 700,
            lineHeight: 1.15,
            color: TOKENS.colors.textPrimary,
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </span>
        {sublabel ? (
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: compact ? 12 : 15,
              fontWeight: 600,
              color: TOKENS.colors.textSecondary,
              whiteSpace: "nowrap",
            }}
          >
            {sublabel}
          </span>
        ) : null}
      </span>
    </div>
  );
};

export const HandNote: React.FC<{
  children: React.ReactNode;
  tone?: SemanticTone;
  size?: number;
  style?: React.CSSProperties;
}> = ({ children, tone = "amber", size = 42, style }) => (
  <div
    style={{
      fontFamily: TOKENS.fonts.handwritten,
      fontSize: size,
      fontWeight: 700,
      lineHeight: 1.15,
      color: TONE_STYLES[tone].main,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);

/** Small mono eyebrow/label used inside panels. */
export const MonoLabel: React.FC<{
  children: React.ReactNode;
  tone?: SemanticTone;
  size?: number;
  style?: React.CSSProperties;
}> = ({ children, tone = "cyan", size = 15, style }) => (
  <div
    style={{
      fontFamily: TOKENS.fonts.mono,
      fontSize: size,
      fontWeight: 700,
      letterSpacing: "0.09em",
      textTransform: "uppercase",
      color: TONE_STYLES[tone].main,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Blinking text caret. */
export const Caret: React.FC<{ frame: number; color?: string }> = ({
  frame,
  color = TOKENS.colors.accent,
}) => (
  <span
    style={{
      display: "inline-block",
      width: 4,
      height: "1em",
      marginLeft: 6,
      verticalAlign: "-0.12em",
      backgroundColor: color,
      opacity: Math.floor(frame / 14) % 2 === 0 ? 1 : 0.2,
    }}
  />
);
