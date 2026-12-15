import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink } from "../../ui/diagrams";
import { progressBetween, springAt } from "../../ui/motion";
import { Card, SectionTitle } from "../../ui/primitives";
import type { OutroCues } from "./index";

const clamp01 = (value: number): number => Math.max(0, Math.min(1, value));

const HUB_X_CENTER = 610;
const HUB_X_LEFT = 80;
const HUB_TOP = 252;
const HUB_W = 540;
const HUB_H = 364;

const DATA_BOX = { x: 720, y: 160, w: 420, h: 218 };
const SCALE_BOX = { x: 1180, y: 160, w: 500, h: 218 };
const TRANSFORMER_BOX = { x: 720, y: 410, w: 960, h: 260 };

const GPU_COLUMNS = 18;
const GPU_ROWS = 2;
const GPU_TOTAL = GPU_COLUMNS * GPU_ROWS;

const SPARK_DOTS: Array<{ x: number; y: number; hot: boolean }> = Array.from(
  { length: 24 },
  (_, index) => {
    const col = index % 8;
    const row = Math.floor(index / 8);
    return {
      x: 118 + col * 36,
      y: 34 + row * 26,
      hot: (col + row) % 3 === 0,
    };
  }
);

export const RecapPhase: React.FC<{ frame: number; cues: OutroCues }> = ({ frame, cues }) => {
  const { fps } = useVideoConfig();

  const headerP = progressBetween(frame, 0, 12);
  const hubEnter = springAt(frame, fps, Math.max(0, cues.whole - 16), {
    damping: 17,
    stiffness: 155,
    mass: 0.85,
  });
  const picP = progressBetween(frame, cues.picture, cues.picture + 14);

  const moveP = springAt(frame, fps, cues.built, { damping: 19, stiffness: 145, mass: 0.9 });
  const hubX = interpolate(moveP, [0, 1], [HUB_X_CENTER, HUB_X_LEFT]);
  const hubTop = interpolate(moveP, [0, 1], [286, HUB_TOP]);

  const compP = progressBetween(frame, cues.compression, cues.built + 10);
  const engineP = progressBetween(frame, cues.engine, cues.engine + 12);
  const predictionP = progressBetween(frame, cues.prediction, cues.prediction + 14);

  const dataEnter = springAt(frame, fps, cues.fuel, { damping: 15, stiffness: 165, mass: 0.8 });
  const filteredP = progressBetween(frame, cues.carefully, cues.carefully + 12);
  const filteredHitP = progressBetween(frame, cues.filtered, cues.filtered + 12);
  const dataHitP = progressBetween(frame, cues.data, cues.data + 12);

  const scaleEnter = springAt(frame, fps, cues.budget, { damping: 15, stiffness: 165, mass: 0.8 });
  const setP = progressBetween(frame, cues.set, cues.set + 12);
  const scaleHitP = progressBetween(frame, cues.scaling, cues.scaling + 12);
  const lawsHitP = progressBetween(frame, cues.laws, cues.laws + 12);

  const transEnter = springAt(frame, fps, cues.room, { damping: 15, stiffness: 160, mass: 0.82 });
  const trainedP = progressBetween(frame, cues.trained, cues.trained + 14);
  const rackP = progressBetween(frame, cues.thousands, cues.gpus + 6);
  const gpusP = springAt(frame, fps, cues.gpus, { damping: 15, stiffness: 165, mass: 0.8 });

  const postEnter = springAt(frame, fps, cues.everything, { damping: 16, stiffness: 155, mass: 0.85 });
  const buildsP = progressBetween(frame, cues.builds, cues.builds + 14);
  const sftP = springAt(frame, fps, cues.instruction, { damping: 15, stiffness: 170, mass: 0.8 });
  const sftDetailP = progressBetween(frame, cues.tuning, cues.tuning + 12);
  const rlP = springAt(frame, fps, cues.reinforcement, { damping: 15, stiffness: 170, mass: 0.8 });
  const rlDetailP = progressBetween(frame, cues.learning, cues.learning + 12);
  const producesP = progressBetween(frame, cues.produces, cues.produces + 14);

  const caveatP = progressBetween(frame, cues.modern, cues.modern + 16);
  const lookP = progressBetween(frame, cues.look, cues.look + 12);
  const lessP = progressBetween(frame, cues.less, cues.less + 12);
  const magicP = progressBetween(frame, cues.magic, cues.magic + 12);
  const moreP = progressBetween(frame, cues.more, cues.more + 12);
  const oneP = progressBetween(frame, cues.one, cues.one + 12);
  const veryP = progressBetween(frame, cues.very, cues.very + 12);
  const wellP = progressBetween(frame, cues.well, cues.well + 12);
  const prediction2P = progressBetween(frame, cues.prediction2, cues.prediction2 + 12);
  const machineP = progressBetween(frame, cues.machine, cues.machine + 12);

  const dataLinkP = progressBetween(frame, cues.fuel + 6, cues.fuel + 22);
  const scaleLinkP = progressBetween(frame, cues.budget + 6, cues.budget + 22);
  const transLinkP = progressBetween(frame, cues.room + 6, cues.room + 22);

  const squeezedSpread = 1 - 0.36 * compP;
  const leftPlateX = 40 + compP * 88;
  const rightPlateX = 436 - compP * 88;
  const gaugeWidth = 368 * compP;

  const litGpus = Math.floor(clamp01(rackP) * GPU_TOTAL);
  const magicGlow = Math.max(0, Math.min(1, magicP * 0.7 + machineP * 0.3));

  return (
    <div style={{ position: "absolute", inset: 0, width: 1760, height: 972 }}>
      {/* Header */}
      <div style={{ position: "absolute", top: 26, left: 0, width: 1760, opacity: headerP }}>
        <SectionTitle
          eyebrow="THE WHOLE PICTURE"
          title="Pretraining Is a Compression Engine"
          align="center"
          tone="cyan"
          style={{ marginBottom: 0 }}
        />
      </div>

      {/* Connectors */}
      <svg
        width={1760}
        height={972}
        viewBox="0 0 1760 972"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <SvgLink
          x1={HUB_X_LEFT + HUB_W}
          y1={294}
          x2={DATA_BOX.x}
          y2={DATA_BOX.y + DATA_BOX.h / 2}
          progress={dataLinkP}
          tone="amber"
          strokeWidth={2.5}
          arrow
          opacity={0.85}
        />
        <SvgLink
          x1={DATA_BOX.x + DATA_BOX.w}
          y1={DATA_BOX.y + DATA_BOX.h / 2}
          x2={SCALE_BOX.x}
          y2={SCALE_BOX.y + SCALE_BOX.h / 2}
          progress={scaleLinkP}
          tone="emerald"
          strokeWidth={2.5}
          arrow
          opacity={0.85}
        />
        <SvgLink
          x1={HUB_X_LEFT + HUB_W}
          y1={540}
          x2={TRANSFORMER_BOX.x}
          y2={540}
          progress={transLinkP}
          tone="cyan"
          strokeWidth={2.5}
          arrow
          opacity={0.85}
        />
        <SvgLink
          x1={DATA_BOX.x + DATA_BOX.w / 2}
          y1={DATA_BOX.y + DATA_BOX.h}
          x2={DATA_BOX.x + DATA_BOX.w / 2}
          y2={TRANSFORMER_BOX.y}
          progress={transLinkP}
          tone="amber"
          strokeWidth={2}
          opacity={0.65}
        />
        <SvgLink
          x1={SCALE_BOX.x + SCALE_BOX.w / 2}
          y1={SCALE_BOX.y + SCALE_BOX.h}
          x2={SCALE_BOX.x + SCALE_BOX.w / 2}
          y2={TRANSFORMER_BOX.y}
          progress={transLinkP + 0.15}
          tone="emerald"
          strokeWidth={2}
          opacity={0.65}
        />
      </svg>

      {/* Post-training chip above the base */}
      {frame >= cues.everything - 2 ? (
        <div
          style={{
            position: "absolute",
            left: HUB_X_LEFT,
            top: 142,
            width: HUB_W,
            height: 84,
            opacity: clamp01(postEnter),
            transform: `translateY(${interpolate(postEnter, [0, 1], [14, 0])}px)`,
          }}
        >
          <Card
            tone="emerald"
            glow={producesP > 0.05}
            padding={0}
            style={{
              width: "100%",
              height: "100%",
              boxSizing: "border-box",
              padding: "12px 16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.09em",
                  color: TONE_STYLES.emerald.main,
                }}
              >
                POST-TRAINING
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                  opacity: clamp01(buildsP),
                }}
              >
                builds on the base model
              </span>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <span
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "5px 8px",
                  borderRadius: 10,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${
                    sftDetailP > 0.05 ? TONE_STYLES.emerald.main : TONE_STYLES.emerald.border
                  }`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: TONE_STYLES.emerald.main,
                  whiteSpace: "nowrap",
                  opacity: clamp01(sftP),
                  transform: `translateY(${interpolate(sftP, [0, 1], [8, 0])}px)`,
                }}
              >
                instruction tuning
              </span>
              <span
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "5px 8px",
                  borderRadius: 10,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${
                    rlDetailP > 0.05 ? TONE_STYLES.emerald.main : TONE_STYLES.emerald.border
                  }`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: TONE_STYLES.emerald.main,
                  whiteSpace: "nowrap",
                  opacity: clamp01(rlP),
                  transform: `translateY(${interpolate(rlP, [0, 1], [8, 0])}px)`,
                }}
              >
                reinforcement learning
              </span>
            </div>
          </Card>
        </div>
      ) : null}

      {/* Central PRETRAINING hub */}
      <div
        style={{
          position: "absolute",
          left: hubX,
          top: hubTop,
          width: HUB_W,
          height: HUB_H,
          opacity: clamp01(hubEnter),
          transform: `translateY(${interpolate(hubEnter, [0, 1], [20, 0])}px)`,
        }}
      >
        <Card
          tone="cyan"
          glow={engineP > 0.05 || magicGlow > 0.05}
          padding={0}
          style={{
            width: "100%",
            height: "100%",
            boxSizing: "border-box",
            padding: 24,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.cyan.main,
                  boxShadow: `0 0 ${8 + engineP * 12}px ${TONE_STYLES.cyan.glow}`,
                }}
              />
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  color: TONE_STYLES.cyan.main,
                }}
              >
                PRETRAINING
              </span>
            </div>
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1px solid ${TONE_STYLES.cyan.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: TONE_STYLES.cyan.main,
                opacity: clamp01(picP),
              }}
            >
              CORE ENGINE
            </span>
          </div>

          {/* Compression piston emblem */}
          <svg
            width={492}
            height={140}
            viewBox="0 0 492 140"
            style={{ display: "block", marginTop: 8 }}
          >
            <rect
              x={10}
              y={8}
              width={472}
              height={104}
              rx={16}
              fill="rgba(56, 189, 248, 0.05)"
              stroke="rgba(56, 189, 248, 0.32)"
              strokeWidth={1.5}
            />
            {SPARK_DOTS.map((dot, index) => {
              const sx = 244 + (dot.x - 244) * squeezedSpread;
              return (
                <circle
                  key={index}
                  cx={sx}
                  cy={dot.y}
                  r={dot.hot ? 5 : 4}
                  fill={dot.hot ? TONE_STYLES.cyan.main : TOKENS.colors.textSecondary}
                  opacity={dot.hot ? 0.65 + compP * 0.35 : 0.35 + compP * 0.25}
                />
              );
            })}
            <rect
              x={leftPlateX}
              y={20}
              width={12}
              height={80}
              rx={6}
              fill={TONE_STYLES.cyan.main}
              opacity={0.9}
            />
            <rect
              x={rightPlateX}
              y={20}
              width={12}
              height={80}
              rx={6}
              fill={TONE_STYLES.cyan.main}
              opacity={0.9}
            />
            <rect
              x={62}
              y={124}
              width={368}
              height={7}
              rx={999}
              fill="rgba(255, 255, 255, 0.09)"
            />
            <rect
              x={62}
              y={124}
              width={gaugeWidth}
              height={7}
              rx={999}
              fill={TONE_STYLES.cyan.main}
            />
          </svg>

          <div
            style={{
              marginTop: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                padding: "5px 14px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1.5px solid ${
                  engineP > 0.05 ? TONE_STYLES.cyan.main : TONE_STYLES.cyan.border
                }`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: TONE_STYLES.cyan.main,
                opacity: clamp01(engineP),
                transform: `scale(${interpolate(engineP, [0, 1], [0.94, 1])})`,
                transformOrigin: "left center",
              }}
            >
              compression engine
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                color: TOKENS.colors.textMuted,
                opacity: clamp01(compP),
              }}
            >
              predict → squeeze patterns
            </span>
          </div>

          <div style={{ flex: 1 }} />

          {/* Next-token prediction strip */}
          <div
            style={{
              padding: "11px 16px",
              borderRadius: 16,
              backgroundColor: "rgba(56, 189, 248, 0.07)",
              border: `1.5px solid ${
                predictionP > 0.05 ? TONE_STYLES.cyan.main : TOKENS.colors.border
              }`,
              boxShadow: predictionP > 0.05 ? `0 0 22px ${TONE_STYLES.cyan.glow}` : undefined,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.09em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                BUILT ON
              </div>
              <div
                style={{
                  marginTop: 2,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 26,
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                next-token{" "}
                <span
                  style={{
                    color: predictionP > 0.05 ? TONE_STYLES.cyan.main : TOKENS.colors.textPrimary,
                  }}
                >
                  prediction
                </span>
              </div>
            </div>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 700,
                color: TONE_STYLES.cyan.main,
                opacity: clamp01(predictionP),
                whiteSpace: "nowrap",
              }}
            >
              self-supervised
            </span>
          </div>
        </Card>
      </div>

      {/* Fuel · Data card */}
      {frame >= cues.fuel - 2 ? (
        <div
          style={{
            position: "absolute",
            left: DATA_BOX.x,
            top: DATA_BOX.y,
            width: DATA_BOX.w,
            height: DATA_BOX.h,
            opacity: clamp01(dataEnter),
            transform: `translateY(${interpolate(dataEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <Card
            tone="amber"
            glow={filteredHitP > 0.05 || dataHitP > 0.05}
            padding={0}
            style={{
              width: "100%",
              height: "100%",
              boxSizing: "border-box",
              padding: "20px 22px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TONE_STYLES.amber.main,
                }}
              >
                FUEL · DATA
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  color: TOKENS.colors.textMuted,
                  opacity: clamp01(dataHitP),
                }}
              >
                trillions of tokens
              </span>
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.display,
                fontSize: 34,
                fontWeight: 700,
                lineHeight: 1.05,
                color: TOKENS.colors.textPrimary,
              }}
            >
              Data
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 600,
                lineHeight: 1.3,
                color: TOKENS.colors.textSecondary,
              }}
            >
              <span
                style={{
                  color: filteredP > 0.05 ? TONE_STYLES.amber.main : TOKENS.colors.textSecondary,
                }}
              >
                carefully
              </span>{" "}
              <span
                style={{
                  color: filteredHitP > 0.05 ? TONE_STYLES.amber.main : TOKENS.colors.textSecondary,
                }}
              >
                filtered
              </span>{" "}
              web{" "}
              <span
                style={{
                  color: dataHitP > 0.05 ? TONE_STYLES.amber.main : TOKENS.colors.textSecondary,
                }}
              >
                tokens
              </span>
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ display: "flex", gap: 10 }}>
              <span
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "6px 8px",
                  borderRadius: 10,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `1px solid ${TONE_STYLES.amber.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: TONE_STYLES.amber.main,
                }}
              >
                FineWeb · 15T
              </span>
              <span
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "6px 8px",
                  borderRadius: 10,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1px solid ${TOKENS.colors.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                FineWeb-Edu · 1.3T
              </span>
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 12,
                fontWeight: 600,
                color: TOKENS.colors.textMuted,
                opacity: dataHitP,
              }}
            >
              Llama 3 mix · 50% web · 25% code · 17% multilingual · 8% math
            </div>
          </Card>
        </div>
      ) : null}

      {/* Budget · Scaling laws card */}
      {frame >= cues.budget - 2 ? (
        <div
          style={{
            position: "absolute",
            left: SCALE_BOX.x,
            top: SCALE_BOX.y,
            width: SCALE_BOX.w,
            height: SCALE_BOX.h,
            opacity: clamp01(scaleEnter),
            transform: `translateY(${interpolate(scaleEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <Card
            tone="emerald"
            glow={scaleHitP > 0.05 || lawsHitP > 0.05}
            padding={0}
            style={{
              width: "100%",
              height: "100%",
              boxSizing: "border-box",
              padding: "20px 22px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TONE_STYLES.emerald.main,
                }}
              >
                BUDGET · SCALING LAWS
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  color: TOKENS.colors.textMuted,
                  opacity: clamp01(setP),
                }}
              >
                compute-optimal
              </span>
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.display,
                fontSize: 34,
                fontWeight: 700,
                lineHeight: 1.05,
                color: TOKENS.colors.textPrimary,
              }}
            >
              Scaling laws
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 600,
                lineHeight: 1.3,
                color: TOKENS.colors.textSecondary,
              }}
            >
              <span
                style={{
                  color: setP > 0.05 ? TONE_STYLES.emerald.main : TOKENS.colors.textSecondary,
                }}
              >
                set
              </span>{" "}
              the token{" "}
              <span
                style={{
                  color: scaleHitP > 0.05 ? TONE_STYLES.emerald.main : TOKENS.colors.textSecondary,
                }}
              >
                budget
              </span>{" "}
              from compute
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ display: "flex", gap: 10 }}>
              <span
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "6px 8px",
                  borderRadius: 10,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1px solid ${TONE_STYLES.emerald.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: TONE_STYLES.emerald.main,
                }}
              >
                Chinchilla · 70B / 1.4T
              </span>
              <span
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "6px 8px",
                  borderRadius: 10,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1px solid ${TOKENS.colors.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                ~20 tokens / param
              </span>
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 12,
                fontWeight: 600,
                color: TOKENS.colors.textMuted,
                opacity: lawsHitP,
              }}
            >
              Kaplan 2020 · Chinchilla 2022 · L(N, D) = E + A/N^0.34 + B/D^0.28
            </div>
          </Card>
        </div>
      ) : null}

      {/* Engine room · Transformer card */}
      {frame >= cues.room - 2 ? (
        <div
          style={{
            position: "absolute",
            left: TRANSFORMER_BOX.x,
            top: TRANSFORMER_BOX.y,
            width: TRANSFORMER_BOX.w,
            height: TRANSFORMER_BOX.h,
            opacity: clamp01(transEnter),
            transform: `translateY(${interpolate(transEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <Card
            tone="cyan"
            glow={magicGlow > 0.05 || gpusP > 0.05}
            padding={0}
            style={{
              width: "100%",
              height: "100%",
              boxSizing: "border-box",
              padding: "20px 24px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TONE_STYLES.cyan.main,
                }}
              >
                ENGINE ROOM · ARCHITECTURE + SYSTEMS
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  color: TOKENS.colors.textMuted,
                  opacity: clamp01(trainedP),
                }}
              >
                4D parallelism · FP8 · checkpointing
              </span>
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.display,
                fontSize: 28,
                fontWeight: 700,
                lineHeight: 1.15,
                color: TOKENS.colors.textPrimary,
              }}
            >
              A{" "}
              <span style={{ color: TONE_STYLES.cyan.main }}>Transformer</span> trained across{" "}
              <span
                style={{
                  color: gpusP > 0.05 ? TONE_STYLES.amber.main : TOKENS.colors.textPrimary,
                }}
              >
                thousands of GPUs
              </span>
            </div>

            {/* GPU rack */}
            <div
              style={{
                marginTop: 12,
                display: "grid",
                gridTemplateColumns: `repeat(${GPU_COLUMNS}, 1fr)`,
                gap: 8,
              }}
            >
              {Array.from({ length: GPU_TOTAL }, (_, index) => {
                const lit = index < litGpus;
                return (
                  <span
                    key={index}
                    style={{
                      height: 18,
                      borderRadius: 4,
                      backgroundColor: lit ? TONE_STYLES.cyan.bg : "rgba(255, 255, 255, 0.04)",
                      border: `1px solid ${
                        lit ? TONE_STYLES.cyan.border : "rgba(255, 255, 255, 0.08)"
                      }`,
                      boxShadow: lit ? `0 0 8px ${TONE_STYLES.cyan.glow}` : undefined,
                    }}
                  />
                );
              })}
            </div>

            <div
              style={{
                marginTop: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", gap: 8, opacity: clamp01(gpusP) }}>
                {["DATA", "TENSOR", "PIPELINE", "CONTEXT"].map((label) => (
                  <span
                    key={label}
                    style={{
                      padding: "4px 11px",
                      borderRadius: 8,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1px solid ${TONE_STYLES.cyan.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.05em",
                      color: TONE_STYLES.cyan.main,
                    }}
                  >
                    {label}
                  </span>
                ))}
              </div>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                  opacity: clamp01(gpusP),
                }}
              >
                Llama 3 · 405B params · 15.6T tokens · 16K H100s
              </span>
            </div>
          </Card>
        </div>
      ) : null}

      {/* Handwritten caveat line */}
      {frame >= cues.modern - 2 ? (
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 712,
            width: 1640,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            opacity: clamp01(caveatP),
            transform: `translateY(${interpolate(caveatP, [0, 1], [14, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 42,
              fontWeight: 700,
              lineHeight: 1.1,
              color: TOKENS.colors.textPrimary,
              textAlign: "center",
              whiteSpace: "nowrap",
              textShadow: "0 2px 18px rgba(0, 0, 0, 0.45)",
            }}
          >
            <span style={{ opacity: clamp01(lookP) }}>look </span>
            <span style={{ opacity: clamp01(lessP) }}>less like </span>
            <span
              style={{
                color: magicP > 0.05 ? TONE_STYLES.rose.main : TOKENS.colors.textPrimary,
                opacity: clamp01(magicP),
              }}
            >
              magic
            </span>
            <span style={{ opacity: clamp01(moreP) }}>, more like </span>
            <span style={{ opacity: clamp01(oneP) }}>one </span>
            <span style={{ opacity: clamp01(veryP) }}>very </span>
            <span
              style={{
                color: wellP > 0.05 ? TONE_STYLES.cyan.main : TOKENS.colors.textPrimary,
                opacity: clamp01(wellP),
              }}
            >
              well-engineered{" "}
            </span>
            <span
              style={{
                color: prediction2P > 0.05 ? TONE_STYLES.cyan.main : TOKENS.colors.textPrimary,
                opacity: clamp01(prediction2P),
              }}
            >
              prediction{" "}
            </span>
            <span
              style={{
                color: machineP > 0.05 ? TONE_STYLES.cyan.main : TOKENS.colors.textPrimary,
                opacity: clamp01(machineP),
              }}
            >
              machine.
            </span>
          </div>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.03em",
              color: TOKENS.colors.textMuted,
              opacity: 0.9,
            }}
          >
            Sources · Kaplan / Chinchilla · FineWeb · Llama 3 · DeepSeek-V3
          </div>
        </div>
      ) : null}
    </div>
  );
};
