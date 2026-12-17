import React from "react";
import { TOKENS } from "../theme/tokens";

/**
 * Topic-specific SVG helpers for Gradient Descent Explained.
 * Pure geometry primitives rendered inside a parent <svg>; colors are explicit hex/rgba strings.
 */
export const Arrow2D: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  strokeWidth?: number;
  opacity?: number;
  dashed?: boolean;
  headSize?: number;
}> = ({
  x1,
  y1,
  x2,
  y2,
  color = TOKENS.colors.accent,
  strokeWidth = 4,
  opacity = 1,
  dashed = false,
  headSize = 14,
}) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1 || opacity <= 0.001) {
    return null;
  }
  const ux = dx / len;
  const uy = dy / len;
  const head = Math.min(headSize, len * 0.65);
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const px = -uy;
  const py = ux;
  const hw = head * 0.42;
  const points = `${x2},${y2} ${bx + px * hw},${by + py * hw} ${bx - px * hw},${by - py * hw}`;
  return (
    <g opacity={opacity}>
      <line
        x1={x1}
        y1={y1}
        x2={bx}
        y2={by}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? "8 7" : undefined}
      />
      <polygon points={points} fill={color} />
    </g>
  );
};

/** Glowing parameter dot used across loss-landscape diagrams. */
export const ParamDot: React.FC<{
  cx: number;
  cy: number;
  r?: number;
  color?: string;
  glow?: string;
  opacity?: number;
}> = ({ cx, cy, r = 9, color = TOKENS.colors.textPrimary, glow, opacity = 1 }) => {
  if (opacity <= 0.001) {
    return null;
  }
  return (
    <g opacity={opacity}>
      <circle cx={cx} cy={cy} r={r * 2.6} fill={glow ?? "rgba(56, 189, 248, 0.22)"} />
      <circle cx={cx} cy={cy} r={r} fill={color} stroke="#0F172A" strokeWidth={2.5} />
    </g>
  );
};

/** Small square right-angle marker used to show perpendicular vectors. */
export const RightAngleMark: React.FC<{
  x: number;
  y: number;
  dirX: number;
  dirY: number;
  size?: number;
  color?: string;
  opacity?: number;
}> = ({ x, y, dirX, dirY, size = 16, color = TOKENS.colors.accentWarm, opacity = 1 }) => {
  if (opacity <= 0.001) {
    return null;
  }
  const a = Math.hypot(dirX, dirY) || 1;
  const ux = dirX / a;
  const uy = dirY / a;
  const px = -uy;
  const py = ux;
  const p1 = [x + ux * size, y + uy * size];
  const p2 = [x + ux * size + px * size, y + uy * size + py * size];
  const p3 = [x + px * size, y + py * size];
  return (
    <polyline
      points={`${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`}
      fill="none"
      stroke={color}
      strokeWidth={2.5}
      opacity={opacity}
      strokeLinejoin="round"
    />
  );
};
