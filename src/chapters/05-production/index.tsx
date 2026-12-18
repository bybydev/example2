import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { Card, Pill, SceneBeat } from "../../ui/primitives";
import { SvgPathDraw } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const BranchIcon: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
    <circle cx={6} cy={5} r={2.2} />
    <circle cx={6} cy={19} r={2.2} />
    <circle cx={18} cy={8} r={2.2} />
    <path d="M6 7.2v9.6" />
    <path d="M18 10.2c0 4.3-4.6 4-9.6 3.7" />
  </svg>
);

const WrenchIcon: React.FC<{ size?: number; color?: string }> = ({ size = 22, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a4.2 4.2 0 0 0-5.9 5.9L3 18l3 3 5.8-5.8a4.2 4.2 0 0 0 5.9-5.9l-2.6 2.6-2.4-2.4 2.6-2.6Z" />
  </svg>
);

const ShieldXIcon: React.FC<{ size?: number; color?: string }> = ({ size = 46, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3 19 6v5.4c0 4.2-2.8 7.3-7 9.1-4.2-1.8-7-4.9-7-9.1V6l7-3Z" />
    <path d="m9.4 9.4 5.2 5.2M14.6 9.4l-5.2 5.2" />
  </svg>
);

const FolderIcon: React.FC<{ size?: number; color?: string }> = ({ size = 26, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 7A2.5 2.5 0 0 1 6 4.5h4l2 2h6A2.5 2.5 0 0 1 20.5 9v8A2.5 2.5 0 0 1 18 19.5H6A2.5 2.5 0 0 1 3.5 17V7Z" />
  </svg>
);

const ArrowRightIcon: React.FC<{ size?: number; color?: string }> = ({ size = 22, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12h15" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

const TICKER_ROWS = [
  "ticket #4402 · refund question",
  "ticket #4403 · order status",
  "ticket #4404 · cancellation",
];

const FILES = ["src/product.ts", "evals/cases.json", "evals/run.ts"];

const LEDGER_CHIPS: Array<{
  key: string;
  label: string;
  value?: string;
  note: string;
  tone: "cyan" | "amber" | "emerald";
}> = [
  { key: "dataset", label: "DATASET", value: "v3", note: "cases + labels", tone: "cyan" },
  { key: "prompt", label: "PROMPT", value: "v7", note: "system + rubric", tone: "cyan" },
  { key: "model", label: "MODEL", note: "provider + params", tone: "amber" },
  { key: "grader", label: "GRADER", value: "v2", note: "code + judge rubric", tone: "emerald" },
];

const FAN_LEFTS = [142, 507, 872, 1237];
const ALIGNED_LEFTS = [66, 468, 870, 1272];
const FAN_TOPS = [176, 156, 156, 176];
const FAN_ROTATIONS = [-5, -1.5, 1.5, 5];

const FLAGGED_CASES: Array<{ name: string; status: string; tone: "emerald" | "rose" }> = [
  { name: "case 018 · refund wording", status: "IMPROVED", tone: "emerald" },
  { name: "case 027 · edge-case refund", status: "REGRESSED", tone: "rose" },
  { name: "case 031 · missing source", status: "REGRESSED", tone: "rose" },
];

/**
 * 05-production — Two beats:
 * P8: Close the loop — production traffic + failure → repo eval cases → CI gate → back to production.
 * P9: Make it durable — versioned ledger chips, model swap with baseline delta, human review.
 */
export const ProductionChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const loopClip = clips[0];
  const durableClip = clips[1];
  const beat1 = clipRange(loopClip, chapter.startFrame, 0, chapter.durationInFrames);
  const beat2 = clipRange(durableClip, chapter.startFrame, 0, chapter.durationInFrames);

  // P8 — Close the Loop
  const repoCue = cueFrame(loopClip, "repository", 150, chapter.startFrame);
  const testsCue = cueFrame(loopClip, "tests", 330, chapter.startFrame);
  const patchCue = cueFrame(loopClip, "patch", 520, chapter.startFrame);
  const datasetCue = cueFrame(loopClip, "dataset", 640, chapter.startFrame);
  const blockCue = cueFrame(loopClip, "blocker", 830, chapter.startFrame);
  const regressionsCue = cueFrame(loopClip, "point", 740, chapter.startFrame);

  const window1 = sceneWindow(frame, beat1.start, beat1.end);
  const repoSpring = springAt(frame, fps, repoCue, { damping: 16, stiffness: 150 });
  const screenShift = interpolate(repoSpring, [0, 1], [520, 0]);
  const repoOpacity = Math.min(1, repoSpring);
  const repoSlide = interpolate(repoSpring, [0, 1], [60, 0]);

  const patchSpring = springAt(frame, fps, patchCue, { damping: 12, stiffness: 230 });
  const trayStyle = slideUpStyle(frame, fps, patchCue, 20);

  const flyProgress = progressBetween(frame, datasetCue, datasetCue + 30);
  const toastX = interpolate(flyProgress, [0, 1], [0, 550]);
  const toastY = interpolate(flyProgress, [0, 1], [0, 244]);
  const toastScale = interpolate(flyProgress, [0, 1], [1, 0.94]);
  const captureProgress = progressBetween(frame, datasetCue + 18, datasetCue + 30);
  const capturedCount = Math.round(interpolate(captureProgress, [0, 1], [24, 25]));
  const plusOneSpring = springAt(frame, fps, datasetCue + 18, { damping: 12, stiffness: 240 });

  const gateSpring = springAt(frame, fps, blockCue, { damping: 14, stiffness: 160 });
  const gatePassed = frame >= regressionsCue;
  const passSpring = springAt(frame, fps, regressionsCue, { damping: 11, stiffness: 230 });
  const baselineProgress = progressBetween(frame, repoCue + 10, repoCue + 30);
  const returnProgress = progressBetween(frame, regressionsCue + 2, regressionsCue + 32);

  // P9 — Make It Durable
  const versionCue = cueFrame(durableClip, "version", 95, chapter.startFrame);
  const changesCue = cueFrame(durableClip, "changes", 212, chapter.startFrame);
  const upgradeCue = cueFrame(durableClip, "upgrade", 360, chapter.startFrame);
  const deltasCue = cueFrame(durableClip, "deltas", 520, chapter.startFrame);
  const humanCue = cueFrame(durableClip, "human", 760, chapter.startFrame);

  const window2 = sceneWindow(frame, beat2.start, beat2.end, { keepAtEnd: true });
  const versionSpring = springAt(frame, fps, versionCue, { damping: 16, stiffness: 150 });
  const tagY = interpolate(versionSpring, [0, 1], [292, 0]);
  const changesStyle = slideUpStyle(frame, fps, changesCue, 16);
  const changesExit = 1 - progressBetween(frame, upgradeCue - 96, upgradeCue - 84);

  const alignRaw = springAt(frame, fps, upgradeCue, { damping: 17, stiffness: 140 });
  const alignP = Math.min(1, Math.max(0, alignRaw));
  const arrowSpring = springAt(frame, fps, upgradeCue, { damping: 14, stiffness: 210 });
  const modelBSpring = springAt(frame, fps, upgradeCue + 7, { damping: 14, stiffness: 200 });

  const deltasSpring = springAt(frame, fps, deltasCue, { damping: 16, stiffness: 170 });
  const barProgress = progressBetween(frame, deltasCue + 4, deltasCue + 28);
  const deltaSpring = springAt(frame, fps, deltasCue + 14, { damping: 12, stiffness: 220 });
  const oldPct = Math.round(interpolate(barProgress, [0, 1], [0, 91]));
  const newPct = Math.round(interpolate(barProgress, [0, 1], [0, 88]));

  const humanSpring = springAt(frame, fps, humanCue, { damping: 15, stiffness: 170 });
  const noteStyle = slideUpStyle(frame, fps, humanCue + 10, 14);
  const noteArrowProgress = progressBetween(frame, humanCue + 12, humanCue + 28);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="cyan">
      {/* P8 SFX */}
      <Sfx name="slide" from={repoCue} volume={0.24} />
      <Sfx name="data-blip" from={testsCue} volume={0.24} />
      <Sfx name="click-subtle" from={patchCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={datasetCue} volume={0.26} />
      <Sfx name="error-buzz" from={blockCue} volume={0.28} />
      <Sfx name="success-ding" from={regressionsCue} durationInFrames={30} volume={0.28} />
      {/* P9 SFX */}
      <Sfx name="pop-in" from={versionCue} volume={0.26} />
      <Sfx name="data-blip" from={changesCue} volume={0.22} />
      <Sfx name="toggle-on" from={upgradeCue} volume={0.26} />
      <Sfx name="scale-down" from={deltasCue} volume={0.26} />
      <Sfx name="chime-positive" from={humanCue} durationInFrames={34} volume={0.26} />

      {/* ============ P8 — Close the Loop ============ */}
      <SceneBeat window={window1} align="center">
        <div style={{ position: "relative", width: 1760, height: 840 }}>
          {/* Baseline lane between production and repo */}
          <svg
            width={1760}
            height={840}
            viewBox="0 0 1760 840"
            style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none", zIndex: 1 }}
          >
            <line
              x1={686}
              y1={345}
              x2={1074}
              y2={345}
              stroke={gatePassed ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.main}
              strokeWidth={3}
              strokeDasharray="7 9"
              strokeLinecap="round"
              opacity={baselineProgress * (gatePassed ? 0.75 : 0.45)}
            />
          </svg>

          {/* PRODUCTION screen */}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 130,
              width: 640,
              height: 430,
              transform: `translateX(${screenShift}px)`,
              zIndex: 5,
            }}
          >
            <Card
              tone={frame >= patchCue ? "rose" : "cyan"}
              glow
              padding={26}
              style={{
                height: "100%",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                gap: 14,
                paddingBottom: 122,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Pill tone={frame >= patchCue ? "rose" : "cyan"} size="sm">
                  PRODUCTION
                </Pill>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 9,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                    letterSpacing: "0.05em",
                  }}
                >
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.cyan.main,
                      boxShadow: `0 0 12px ${TONE_STYLES.cyan.main}`,
                    }}
                  />
                  live traffic
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {TICKER_ROWS.map((row) => (
                  <div
                    key={row}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "8px 12px",
                      borderRadius: 11,
                      backgroundColor: "rgba(255,255,255,0.035)",
                      border: `1px solid ${TOKENS.colors.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 600,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    <span style={{ color: TONE_STYLES.cyan.main }}>→</span>
                    {row}
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 16, lineHeight: 1.35, color: TOKENS.colors.textMuted }}>
                Real failures show up here — not on a fixed exam.
              </div>
            </Card>

            {/* Error toast: wrench flash on "patch", then flies into dataset tray on "dataset" */}
            <div
              style={{
                position: "absolute",
                left: 26,
                bottom: 26,
                width: 588,
                height: 86,
                boxSizing: "border-box",
                padding: "12px 16px",
                borderRadius: 16,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.rose.border}`,
                boxShadow: `0 0 32px ${TONE_STYLES.rose.glow}, 0 14px 30px rgba(0, 0, 0, 0.35)`,
                display: "flex",
                alignItems: "center",
                gap: 12,
                transform: `translate(${toastX}px, ${toastY}px) scale(${toastScale})`,
                transformOrigin: "left top",
                zIndex: 8,
              }}
            >
              <AlertTriangle size={26} color={TONE_STYLES.rose.main} strokeWidth={2.4} />
              <div style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                    lineHeight: 1.2,
                  }}
                >
                  ticket #4405 · wrong refund approved
                </span>
                <span style={{ fontSize: 14, color: TOKENS.colors.textSecondary }}>
                  real failure in production
                </span>
              </div>
              {frame >= patchCue ? (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    padding: "7px 11px",
                    borderRadius: 12,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1.5px solid ${TONE_STYLES.amber.main}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    color: TONE_STYLES.amber.main,
                    whiteSpace: "nowrap",
                    opacity: Math.min(1, patchSpring),
                    transform: `scale(${interpolate(patchSpring, [0, 1], [1.35, 1])})`,
                  }}
                >
                  <WrenchIcon size={17} color={TONE_STYLES.amber.main} />
                  quick patch
                </span>
              ) : null}
            </div>
          </div>

          {/* REPOSITORY card */}
          {repoSpring > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1080,
                top: 130,
                width: 640,
                height: 430,
                opacity: repoOpacity,
                transform: `translateX(${repoSlide}px)`,
                zIndex: 3,
              }}
            >
              <Card
                tone="cyan"
                glow={frame >= testsCue}
                padding={26}
                style={{
                  height: "100%",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Pill tone="cyan" size="sm">
                    REPOSITORY
                  </Pill>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    <BranchIcon size={18} color={TOKENS.colors.textSecondary} />
                    same repo as product
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 27,
                    fontWeight: 700,
                    lineHeight: 1.15,
                    letterSpacing: "-0.01em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Evals live next to your product code
                </div>

                <div style={{ display: "flex", gap: 10 }}>
                  {FILES.map((file) => (
                    <span
                      key={file}
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        padding: "6px 11px",
                        borderRadius: 10,
                        backgroundColor: file.startsWith("evals/")
                          ? TONE_STYLES.cyan.bg
                          : "rgba(255,255,255,0.04)",
                        border: `1px solid ${file.startsWith("evals/") ? TONE_STYLES.cyan.border : TOKENS.colors.border}`,
                        color: file.startsWith("evals/") ? TOKENS.colors.accent : TOKENS.colors.textSecondary,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {file}
                    </span>
                  ))}
                </div>

                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: 2 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: frame >= testsCue ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted,
                    }}
                  >
                    24 eval cases
                  </span>
                  <span style={{ fontSize: 14, color: TOKENS.colors.textMuted }}>
                    start with 20–50 you&apos;ve actually seen · run on every change
                  </span>
                </div>

                {/* 24 test cells — empty scaffold, then filled with stagger on "tests" */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(8, 1fr)",
                    gap: 9,
                    marginTop: 2,
                  }}
                >
                  {Array.from({ length: 24 }).map((_, idx) => {
                    const cellP = springAt(frame, fps, testsCue + idx * 1.1, {
                      damping: 15,
                      stiffness: 220,
                    });
                    const on = cellP > 0.02;
                    return (
                      <div
                        key={idx}
                        style={{
                          height: 30,
                          borderRadius: 8,
                          backgroundColor: on ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.025)",
                          border: on
                            ? `1.5px solid ${TONE_STYLES.emerald.main}`
                            : "1.5px dashed rgba(255,255,255,0.12)",
                          boxShadow: on ? `0 0 12px ${TONE_STYLES.emerald.glow}` : "none",
                          opacity: on ? Math.min(1, cellP) : 1,
                          transform: on ? `scale(${interpolate(cellP, [0, 1], [0.7, 1])})` : undefined,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {on ? (
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 13,
                              fontWeight: 800,
                              color: TOKENS.colors.accentEmerald,
                            }}
                          >
                            ✓
                          </span>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          ) : null}

          {/* DATASET tray */}
          {frame >= patchCue ? (
            <div
              style={{
                position: "absolute",
                left: 560,
                top: 640,
                width: 700,
                height: 156,
                boxSizing: "border-box",
                borderRadius: 22,
                border: `2px dashed ${TONE_STYLES.amber.border}`,
                backgroundColor: "rgba(245, 158, 11, 0.055)",
                padding: "18px 22px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                zIndex: 1,
                ...trayStyle,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <FolderIcon size={22} color={TONE_STYLES.amber.main} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 800,
                      color: TONE_STYLES.amber.main,
                    }}
                  >
                    dataset/
                  </span>
                  <span style={{ fontSize: 14, color: TOKENS.colors.textSecondary }}>
                    grow in the direction of reality
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    {capturedCount} cases
                  </span>
                  {frame >= datasetCue + 18 ? (
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        padding: "3px 9px",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `1px solid ${TONE_STYLES.emerald.border}`,
                        color: TONE_STYLES.emerald.main,
                        opacity: Math.min(1, plusOneSpring),
                        transform: `scale(${interpolate(plusOneSpring, [0, 1], [1.3, 1])})`,
                      }}
                    >
                      +1 case
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          {/* CI GATE */}
          {frame >= blockCue ? (
            <div
              style={{
                position: "absolute",
                left: 785,
                top: 190,
                width: 190,
                height: 310,
                zIndex: 6,
                opacity: Math.min(1, gateSpring),
                transform: `translateY(${interpolate(gateSpring, [0, 1], [-540, 0])}px) scale(${
                  gatePassed ? interpolate(passSpring, [0, 1], [0.92, 1]) : 1
                })`,
              }}
            >
              <Card
                tone={gatePassed ? "emerald" : "rose"}
                glow
                padding={18}
                style={{
                  height: "100%",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  textAlign: "center",
                }}
              >
                <Pill tone={gatePassed ? "emerald" : "rose"} size="sm">
                  CI GATE
                </Pill>
                <div
                  style={{
                    width: 76,
                    height: 76,
                    borderRadius: 999,
                    backgroundColor: gatePassed ? TONE_STYLES.emerald.bg : TONE_STYLES.rose.bg,
                    border: `2px solid ${gatePassed ? TONE_STYLES.emerald.main : TONE_STYLES.rose.main}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {gatePassed ? (
                    <CheckCircle2 size={44} color={TONE_STYLES.emerald.main} strokeWidth={2.4} />
                  ) : (
                    <ShieldXIcon size={44} color={TONE_STYLES.rose.main} />
                  )}
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 34,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                    color: gatePassed ? TONE_STYLES.emerald.main : TONE_STYLES.rose.main,
                  }}
                >
                  {gatePassed ? "PASS" : "BLOCK"}
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    lineHeight: 1.35,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  {gatePassed ? "caught before ship" : "1 failing case"}
                </div>
              </Card>
            </div>
          ) : null}

          {/* Return arrow closes the loop on "point" */}
          {frame >= regressionsCue + 2 ? (
            <svg
              width={1760}
              height={840}
              viewBox="0 0 1760 840"
              style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none", zIndex: 7 }}
            >
              <SvgPathDraw
                d="M 1100 126 L 1100 68 Q 1100 46 1078 46 L 382 46 Q 360 46 360 68 L 360 106"
                progress={returnProgress}
                tone="emerald"
                strokeWidth={4}
              />
              {returnProgress > 0.94 ? (
                <polygon
                  points="348,102 372,102 360,128"
                  fill={TONE_STYLES.emerald.main}
                  opacity={progressBetween(frame, regressionsCue + 28, regressionsCue + 34)}
                />
              ) : null}
            </svg>
          ) : null}

          {frame >= regressionsCue + 2 ? (
            <div
              style={{
                position: "absolute",
                left: 710,
                top: 60,
                width: 340,
                textAlign: "center",
                zIndex: 8,
                ...slideUpStyle(frame, fps, regressionsCue + 2, 12),
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "7px 16px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  color: TONE_STYLES.emerald.main,
                  whiteSpace: "nowrap",
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.emerald.main,
                  }}
                />
                regressions caught in CI
              </span>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ============ P9 — Make It Durable ============ */}
      <SceneBeat window={window2} align="center">
        <div style={{ position: "relative", width: 1720, height: 840 }}>
          {/* Version tag hero → header */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 44,
              width: 1720,
              display: "flex",
              justifyContent: "center",
              transform: `translateY(${tagY}px)`,
              zIndex: 2,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 34px",
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                boxShadow: `0 0 38px ${TONE_STYLES.cyan.glow}, 0 18px 40px rgba(0, 0, 0, 0.32)`,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 38,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                eval-suite
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 800,
                  padding: "6px 18px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  color: TOKENS.colors.accent,
                }}
              >
                v3
              </span>
            </div>
          </div>

          {/* Score-changed callout on "changes" — splits the versioning hold */}
          {frame >= changesCue && changesExit > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 412,
                width: 1720,
                display: "flex",
                justifyContent: "center",
                zIndex: 5,
                ...changesStyle,
                opacity: changesStyle.opacity * changesExit,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "16px 28px",
                  borderRadius: 20,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  boxShadow: `0 0 30px ${TONE_STYLES.amber.glow}, 0 14px 32px rgba(0, 0, 0, 0.3)`,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    padding: "6px 12px",
                    borderRadius: 10,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1px solid ${TONE_STYLES.amber.border}`,
                    color: TONE_STYLES.amber.main,
                  }}
                >
                  SCORE CHANGED
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 25,
                    fontWeight: 700,
                    letterSpacing: "-0.01em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  which variable moved?
                </span>
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1.5px solid ${TONE_STYLES.amber.border}`,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: TONE_STYLES.amber.main,
                  }}
                >
                  ?
                </span>
              </div>
            </div>
          ) : null}

          {/* Four ledger chips: fan out on "version", align into compact row on "upgrade" */}
          {frame >= versionCue ? (
            LEDGER_CHIPS.map((chip, idx) => {
              const chipSpring = springAt(frame, fps, versionCue + idx * 5, {
                damping: 15,
                stiffness: 190,
              });
              const left = interpolate(alignP, [0, 1], [FAN_LEFTS[idx], ALIGNED_LEFTS[idx]]);
              const top = interpolate(alignP, [0, 1], [FAN_TOPS[idx], 152]);
              const width = interpolate(alignP, [0, 1], [340, 382]);
              const rotation = interpolate(alignP, [0, 1], [FAN_ROTATIONS[idx], 0]);
              const t = TONE_STYLES[chip.tone];

              return (
                <div
                  key={chip.key}
                  style={{
                    position: "absolute",
                    left,
                    top,
                    width,
                    height: 150,
                    zIndex: 4 + idx,
                    opacity: Math.min(1, chipSpring),
                    transform: `translateY(${interpolate(chipSpring, [0, 1], [26, 0])}px) rotate(${rotation}deg)`,
                  }}
                >
                  <Card
                    tone={chip.tone}
                    padding={20}
                    style={{
                      height: "100%",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        letterSpacing: "0.1em",
                        color: t.main,
                      }}
                    >
                      {chip.label}
                    </div>

                    {chip.key === "model" ? (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          height: 46,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 27,
                          fontWeight: 800,
                          letterSpacing: "-0.02em",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <span style={{ color: TOKENS.colors.textPrimary }}>model-a</span>
                        {frame >= upgradeCue ? (
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              opacity: Math.min(1, arrowSpring),
                              transform: `translateX(${interpolate(arrowSpring, [0, 1], [-8, 0])}px)`,
                            }}
                          >
                            <ArrowRightIcon size={24} color={TONE_STYLES.amber.main} />
                          </span>
                        ) : null}
                        {frame >= upgradeCue ? (
                          <span
                            style={{
                              color: TOKENS.colors.accentWarm,
                              opacity: Math.min(1, modelBSpring),
                              transform: `translateX(${interpolate(modelBSpring, [0, 1], [12, 0])}px)`,
                            }}
                          >
                            model-b
                          </span>
                        ) : null}
                      </div>
                    ) : (
                      <div
                        style={{
                          height: 46,
                          display: "flex",
                          alignItems: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 34,
                          fontWeight: 800,
                          letterSpacing: "-0.02em",
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {chip.value}
                      </div>
                    )}

                    <div style={{ marginTop: "auto", fontSize: 14, color: TOKENS.colors.textSecondary }}>
                      {chip.key === "model" && frame >= upgradeCue + 10 ? "reset baseline" : chip.note}
                    </div>
                  </Card>
                </div>
              );
            })
          ) : null}

          {/* Deltas panel */}
          {frame >= deltasCue ? (
            <div
              style={{
                position: "absolute",
                left: 80,
                top: 380,
                width: 840,
                height: 300,
                opacity: Math.min(1, deltasSpring),
                transform: `translateY(${interpolate(deltasSpring, [0, 1], [26, 0])}px)`,
                zIndex: 3,
              }}
            >
              <Card
                tone="neutral"
                padding={26}
                style={{
                  height: "100%",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Pill tone="amber" size="sm">
                    RESET BASELINE
                  </Pill>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    old suite · new model
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 20, flex: 1 }}>
                  {/* Old score */}
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          fontWeight: 700,
                          letterSpacing: "0.06em",
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        OLD · model-a
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontVariantNumeric: "tabular-nums",
                          fontSize: 42,
                          fontWeight: 800,
                          letterSpacing: "-0.03em",
                          color: TONE_STYLES.rose.main,
                        }}
                      >
                        {oldPct}%
                      </span>
                    </div>
                    <div
                      style={{
                        height: 18,
                        borderRadius: 999,
                        backgroundColor: "rgba(255,255,255,0.08)",
                        border: `1px solid ${TOKENS.colors.border}`,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${interpolate(barProgress, [0, 1], [0, 91])}%`,
                          height: "100%",
                          borderRadius: 999,
                          backgroundColor: TONE_STYLES.rose.main,
                          boxShadow: `0 0 16px ${TONE_STYLES.rose.glow}`,
                        }}
                      />
                    </div>
                    <span style={{ fontSize: 14, color: TOKENS.colors.textSecondary }}>
                      above the 90% pass line
                    </span>
                  </div>

                  {/* Delta tag */}
                  <div
                    style={{
                      width: 148,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 4,
                      padding: "12px 10px",
                      borderRadius: 16,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      opacity: frame >= deltasCue + 14 ? Math.min(1, deltaSpring) : 0,
                      transform: `scale(${interpolate(deltaSpring, [0, 1], [0.7, 1])})`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 12,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      Δ SCORE
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 30,
                        fontWeight: 800,
                        letterSpacing: "-0.02em",
                        color: TONE_STYLES.amber.main,
                        whiteSpace: "nowrap",
                      }}
                    >
                      −3 pts
                    </span>
                  </div>

                  {/* New score */}
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          fontWeight: 700,
                          letterSpacing: "0.06em",
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        NEW · model-b
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontVariantNumeric: "tabular-nums",
                          fontSize: 42,
                          fontWeight: 800,
                          letterSpacing: "-0.03em",
                          color: TONE_STYLES.amber.main,
                        }}
                      >
                        {newPct}%
                      </span>
                    </div>
                    <div
                      style={{
                        height: 18,
                        borderRadius: 999,
                        backgroundColor: "rgba(255,255,255,0.08)",
                        border: `1px solid ${TOKENS.colors.border}`,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${interpolate(barProgress, [0, 1], [0, 88])}%`,
                          height: "100%",
                          borderRadius: 999,
                          backgroundColor: TONE_STYLES.amber.main,
                          boxShadow: `0 0 16px ${TONE_STYLES.amber.glow}`,
                        }}
                      />
                    </div>
                    <span style={{ fontSize: 14, color: TOKENS.colors.textSecondary }}>
                      below the 90% pass line
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 600,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  same dataset · same grader · only the model moved
                </div>
              </Card>
            </div>
          ) : null}

          {/* Human review card */}
          {frame >= humanCue ? (
            <div
              style={{
                position: "absolute",
                left: 960,
                top: 380,
                width: 680,
                height: 300,
                opacity: Math.min(1, humanSpring),
                transform: `translateX(${interpolate(humanSpring, [0, 1], [44, 0])}px)`,
                zIndex: 4,
              }}
            >
              <Card
                tone="cyan"
                glow
                padding={24}
                style={{
                  height: "100%",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Pill tone="cyan" size="sm">
                    HUMAN REVIEW
                  </Pill>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    3 flagged cases
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: "-0.01em",
                    lineHeight: 1.15,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Look at the cases that flipped
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 2 }}>
                  {FLAGGED_CASES.map((item, idx) => {
                    const rowP = springAt(frame, fps, humanCue + 4 + idx * 4, {
                      damping: 15,
                      stiffness: 200,
                    });
                    const tone = TONE_STYLES[item.tone];
                    return (
                      <div
                        key={item.name}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 12,
                          padding: "9px 13px",
                          borderRadius: 12,
                          backgroundColor: tone.bg,
                          border: `1px solid ${tone.border}`,
                          opacity: Math.min(1, rowP),
                          transform: `translateY(${interpolate(rowP, [0, 1], [10, 0])}px)`,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 15,
                            fontWeight: 700,
                            color: TOKENS.colors.textPrimary,
                          }}
                        >
                          {item.name}
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 14,
                            fontWeight: 800,
                            letterSpacing: "0.05em",
                            color: tone.main,
                          }}
                        >
                          {item.status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          ) : null}

          {/* Handwritten judgment note + pointer */}
          {frame >= humanCue + 10 ? (
            <>
              <svg
                width={1720}
                height={840}
                viewBox="0 0 1720 840"
                style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none", zIndex: 5 }}
              >
                <SvgPathDraw
                  d="M 1056 706 Q 1012 700 986 684"
                  progress={noteArrowProgress}
                  tone="amber"
                  strokeWidth={3}
                />
                {noteArrowProgress > 0.9 ? (
                  <polygon
                    points="1004,676 1000,690 990,680"
                    fill={TONE_STYLES.amber.main}
                    opacity={progressBetween(frame, humanCue + 24, humanCue + 30)}
                  />
                ) : null}
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: 1066,
                  top: 690,
                  width: 420,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 46,
                  fontWeight: 700,
                  lineHeight: 1.05,
                  color: TONE_STYLES.amber.main,
                  transform: `${noteStyle.transform} rotate(-3deg)`,
                  transformOrigin: "left center",
                  opacity: noteStyle.opacity,
                  zIndex: 6,
                }}
              >
                judgment lives here
              </div>
            </>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
