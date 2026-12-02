import React from "react";
import { GitBranch, Trash2, Zap } from "lucide-react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import type { ChapterComponentProps } from "../index";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { CheckRow, NodeBox, SvgLink, SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
  stagger,
} from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const DAG_NODES = [
  "1. Classify Intent",
  "2. Force Plan JSON",
  "3. Regex Extract",
  "4. Hardcoded Router",
  "5. Template Guard",
  "6. Forced Retry #2",
  "7. Schema Patch",
  "8. Format Wrapper",
];

const TIMELESS_PRIMITIVES = [
  { label: "Fast Isolated Sandboxes", detail: "Instant containers & git worktrees", status: "KEEP" },
  { label: "Ergonomic Tool Interfaces", detail: "Small surgical kit with clear errors", status: "KEEP" },
  { label: "Deterministic Verifiers", detail: "Type checkers, linters, fast tests", status: "KEEP" },
  { label: "Cache-Friendly Context", detail: "Append-only prefixes & compaction", status: "KEEP" },
  { label: "Honest Benchmark Evals", detail: "Measure real end-to-end reliability", status: "KEEP" },
];

const REMOVABLE_SCAFFOLDS = [
  { label: "Hardcoded 12-Step DAGs", detail: "Model plans better natively" },
  { label: "Fragile Regex Extractors", detail: "Replaced by native tool calling" },
  { label: "Forced Prompt-Hack Wrappers", detail: "Often slow down frontier reasoning" },
];

export const BitterLessonChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c21 = clips[0];
  const c22 = clips[1];
  const c23 = clips[2];

  const b21 = clipRange(c21, chapter.startFrame, 0, 880);
  const b22 = clipRange(c22, chapter.startFrame, b21.end, 880);
  const b23 = clipRange(c23, chapter.startFrame, b22.end, 900);

  const w21 = sceneWindow(frame, b21.start, b21.end);
  const w22 = sceneWindow(frame, b22.start, b22.end);
  const w23 = sceneWindow(frame, b23.start, b23.end, { keepAtEnd: true });

  // Beat 21 cues
  const b21Scaffolding = cueFrame(c21, "scaffolding", 130, chapter.startFrame);
  const b21Rigid = cueFrame(c21, "rigid", 240, chapter.startFrame);
  const b21Essential = cueFrame(c21, "essential", 460, chapter.startFrame);
  const b21Prescriptive = cueFrame(c21, "prescriptive", 590, chapter.startFrame);
  const b21Flowchart = cueFrame(c21, "flowchart", 790, chapter.startFrame);

  // Beat 22 cues
  const b22Bitter = cueFrame(c22, "Bitter", 60, chapter.startFrame);
  const b22Heuristics = cueFrame(c22, "heuristics", 230, chapter.startFrame);
  const b22Reinforcement = cueFrame(c22, "reinforcement", 460, chapter.startFrame);
  const b22Ceiling = cueFrame(c22, "ceiling", 650, chapter.startFrame);
  const b22Delete = cueFrame(c22, "delete", 800, chapter.startFrame);

  // Beat 23 cues
  const b23Timeless = cueFrame(c23, "timeless", 110, chapter.startFrame);
  const b23Obsolete = cueFrame(c23, "obsolete", 200, chapter.startFrame);
  const b23Evaluations = cueFrame(c23, "evaluations", 440, chapter.startFrame);
  const b23Modular = cueFrame(c23, "modular", 650, chapter.startFrame);
  const b23Truth = cueFrame(c23, "truth", 860, chapter.startFrame);

  // Beat 21 animations
  const jamLit = frame >= b21Prescriptive;
  const thinLit = frame >= b21Flowchart;

  // Beat 22 animations
  const thickCurveDraw = progressBetween(frame, b22Heuristics - 10, b22Heuristics + 55);
  const thinCurveDraw = progressBetween(frame, b22Reinforcement - 15, b22Ceiling + 25);
  const ceilingNoteOp = fadeIn(frame, b22Ceiling, 14);
  const deleteStrike = springAt(frame, fps, b22Delete, { damping: 16, stiffness: 140 });

  // Beat 23 animations
  const modularLit = frame >= b23Modular;
  const truthPop = springAt(frame, fps, b23Truth, { damping: 15, stiffness: 140 });

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="amber">
      {/* Beat 21 SFX */}
      <Sfx name="slide" from={b21Scaffolding} durationInFrames={26} volume={0.22} />
      <Sfx name="click-subtle" from={b21Rigid} volume={0.24} />
      <Sfx name="pop-in" from={b21Essential} volume={0.24} />
      <Sfx name="thud-low" from={b21Prescriptive} volume={0.28} />
      <Sfx name="whoosh-soft" from={b21Flowchart} durationInFrames={34} volume={0.26} />

      {/* Beat 22 SFX */}
      <Sfx name="pop-in" from={b22Bitter} volume={0.26} />
      <Sfx name="slide" from={b22Heuristics} durationInFrames={26} volume={0.22} />
      <Sfx name="scale-up" from={b22Reinforcement} durationInFrames={44} volume={0.28} />
      <Sfx name="marker-draw" from={b22Ceiling} volume={0.26} />
      <Sfx name="swish" from={b22Delete} volume={0.28} />

      {/* Beat 23 SFX */}
      <Sfx name="slide" from={b23Timeless} durationInFrames={26} volume={0.22} />
      <Sfx name="pop-in" from={b23Obsolete} volume={0.24} />
      <Sfx name="success-ding" from={b23Evaluations} durationInFrames={34} volume={0.26} />
      <Sfx name="click-subtle" from={b23Modular} volume={0.24} />
      <Sfx name="chime-positive" from={b23Truth} durationInFrames={42} volume={0.28} />

      {/* BEAT 21: Over-Scaffolding Trap (Full-Canvas Rigid DAG vs Thin Loop — No SectionTitle) */}
      <SceneBeat window={w21}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.18fr 0.82fr",
            gap: 54,
            alignItems: "center",
            height: 860,
          }}
        >
          {/* Left: Cramped Hardcoded 8-Node DAG */}
          <div
            style={{
              padding: "30px 32px",
              borderRadius: 26,
              backgroundColor: "rgba(245, 158, 11, 0.05)",
              border: `2px solid ${jamLit ? TOKENS.colors.accentRose : TONE_STYLES.amber.border}`,
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <GitBranch size={26} color={TOKENS.colors.accentWarm} />
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                  Thick Rigid Scaffolding
                </span>
              </div>
              <Pill tone={jamLit ? "rose" : "amber"} size="sm">
                {jamLit ? "HANDCUFFS FRONTIER MODELS" : "BUILT FOR 2023–2024"}
              </Pill>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              }}
            >
              {DAG_NODES.map((node, idx) => {
                const blocked = jamLit && idx >= 4;
                return (
                  <div
                    key={node}
                    style={{
                      padding: "16px 18px",
                      borderRadius: 14,
                      backgroundColor: blocked
                        ? TONE_STYLES.rose.bg
                        : frame >= b21Rigid
                          ? TONE_STYLES.amber.bg
                          : TOKENS.colors.surfaceMuted,
                      border: `1.5px solid ${
                        blocked ? TOKENS.colors.accentRose : TONE_STYLES.amber.border
                      }`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 700,
                      color: blocked ? TOKENS.colors.accentRose : TOKENS.colors.textPrimary,
                    }}
                  >
                    {node}
                  </div>
                );
              })}
            </div>

            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: jamLit ? TOKENS.colors.accentRose : TOKENS.colors.textSecondary }}>
              {jamLit
                ? "✕ Fails whenever a real task deviates from the hardcoded flowchart"
                : "Essential when older models could not plan or format reliably"}
            </div>
          </div>

          {/* Right: Thin Fluid Runtime */}
          <div
            style={{
              padding: "36px 34px",
              borderRadius: 26,
              backgroundColor: thinLit ? "rgba(52, 211, 153, 0.06)" : "rgba(255,255,255,0.025)",
              border: `2px solid ${
                thinLit ? TOKENS.colors.accentEmerald : TOKENS.colors.border
              }`,
              boxShadow: thinLit ? `0 0 38px ${TOKENS.colors.accentEmeraldGlow}` : "none",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Zap size={26} color={TOKENS.colors.accentEmerald} />
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                Thin General Harness
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <NodeBox
                tag="OPEN LOOP"
                title="Model Charts Its Own Path"
                subtitle="Adapts dynamically to unexpected repo edge cases"
                tone="cyan"
                glow={thinLit}
                compact
              />
              <NodeBox
                tag="STRONG ENVIRONMENT"
                title="Sharp Tools + Fast Verifier"
                subtitle="Let deterministic feedback steer instead of rigid rails"
                tone="emerald"
                glow={thinLit}
                compact
              />
            </div>

            <Pill tone="emerald" size="md" style={{ alignSelf: "flex-start" }}>
              SCALES WITH EVERY MODEL JUMP ↑
            </Pill>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 22: The Bitter Lesson Crossover Chart (Full-Canvas SVG — No SectionTitle) */}
      <SceneBeat window={w22}>
        <div style={{ position: "relative", width: 1760, height: 860 }}>
          <svg width={1760} height={860} viewBox="0 0 1760 860">
            {/* Gridlines */}
            {[160, 310, 460, 610].map((y) => (
              <line key={y} x1={150} y1={y} x2={1640} y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth={1.5} />
            ))}
            {/* Axes */}
            <line x1={150} y1={95} x2={150} y2={745} stroke={TOKENS.colors.borderStrong} strokeWidth={3} />
            <line x1={150} y1={745} x2={1660} y2={745} stroke={TOKENS.colors.borderStrong} strokeWidth={3} />

            {/* Axis Labels */}
            <text x={165} y={84} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={26} fontWeight={700}>
              Real-World Task Reliability
            </text>
            <text x={1650} y={796} textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={700}>
              Model Capability &amp; RL Generation →
            </text>

            {[
              { x: 240, label: "Early LLMs" },
              { x: 890, label: "Mid-Gen Models" },
              { x: 1520, label: "Frontier Models" },
            ].map((tick) => (
              <text key={tick.label} x={tick.x} y={786} textAnchor="middle" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                {tick.label}
              </text>
            ))}

            {/* Amber Curve: Thick Heuristic Harness (starts higher, flattens early at Heuristic Ceiling) */}
            <SvgPathDraw
              d="M 180 540 C 440 430, 680 390, 960 375 C 1220 365, 1420 360, 1620 358"
              progress={Math.max(0.12, thickCurveDraw)}
              tone="amber"
              strokeWidth={5.5}
            />

            {/* Emerald Curve: Thin General Harness (starts lower, crosses decisively above) */}
            <SvgPathDraw
              d="M 180 680 C 480 615, 760 475, 960 375 C 1180 265, 1380 185, 1620 135"
              progress={Math.max(0.08, thinCurveDraw)}
              tone="emerald"
              strokeWidth={6.5}
            />

            {/* Crossover Highlight Point */}
            <g opacity={ceilingNoteOp}>
              <circle cx={960} cy={375} r={22} fill="rgba(52, 211, 153, 0.22)" />
              <circle cx={960} cy={375} r={10} fill={TOKENS.colors.accentEmerald} stroke={TOKENS.colors.textPrimary} strokeWidth={2.5} />
              <SvgLink x1={960} y1={350} x2={960} y2={252} progress={ceilingNoteOp} tone="emerald" strokeWidth={2.5} dashed />
            </g>
          </svg>

          {/* Chart Badge */}
          <div style={{ position: "absolute", right: 110, top: 44 }}>
            <Pill tone="amber" size="md">
              RICH SUTTON&apos;S BITTER LESSON
            </Pill>
          </div>

          {/* Curve Labels */}
          <div style={{ position: "absolute", left: 1320, top: 158, opacity: fadeIn(frame, b22Reinforcement + 20, 14) }}>
            <Pill tone="emerald" size="md">
              THIN GENERAL HARNESS ↑
            </Pill>
          </div>

          <div style={{ position: "absolute", left: 1270, top: 382, opacity: fadeIn(frame, b22Heuristics + 15, 14) }}>
            <Pill tone="amber" size="md">
              THICK HARNESS · HEURISTIC CEILING
            </Pill>
          </div>

          {/* Handwritten Crossover Note */}
          <div style={{ position: "absolute", left: 660, top: 185, opacity: ceilingNoteOp }}>
            <div style={{ fontFamily: TOKENS.fonts.handwritten, fontSize: 44, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
              &ldquo;Yesterday&apos;s crutch becomes tomorrow&apos;s ceiling&rdquo;
            </div>
          </div>

          {/* Bottom Delete Prompt Badge */}
          <div
            style={{
              position: "absolute",
              left: 200,
              top: 145,
              display: "flex",
              alignItems: "center",
              gap: 12,
              opacity: deleteStrike,
            }}
          >
            <Pill tone="rose" size="sm">
              <Trash2 size={16} /> AUDIT &amp; DELETE OLD SCAFFOLDING
            </Pill>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 23: Build Harnesses Meant to Shrink (Spacious Principle Beat, keepAtEnd) */}
      <SceneBeat window={w23}>
        <SectionTitle title="Build Harnesses Meant to Shrink" tone="emerald" />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: 56,
            alignItems: "start",
            flex: 1,
          }}
        >
          {/* Left: Timeless Runtime Primitives */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: TOKENS.colors.accentEmerald,
                marginBottom: 4,
              }}
            >
              INVEST DEEPLY · TIMELESS PRIMITIVES
            </div>
            {TIMELESS_PRIMITIVES.map((item, idx) => {
              const trigger = idx < 3 ? stagger(b23Obsolete, idx, 10) : stagger(b23Evaluations, idx - 3, 12);
              return (
                <CheckRow
                  key={item.label}
                  label={item.label}
                  detail={item.detail}
                  status={item.status}
                  tone="emerald"
                  active={frame >= trigger}
                />
              );
            })}
          </div>

          {/* Right: Thin & Removable Orchestration */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: TOKENS.colors.accentRose,
                marginBottom: 4,
              }}
            >
              KEEP THIN &amp; EASY TO RIP OUT
            </div>
            {REMOVABLE_SCAFFOLDS.map((item) => (
              <div
                key={item.label}
                style={{
                  padding: "20px 22px",
                  borderRadius: 16,
                  backgroundColor: modularLit ? "rgba(251, 113, 133, 0.07)" : "rgba(255,255,255,0.025)",
                  border: `1.5px dashed ${modularLit ? TONE_STYLES.rose.border : TOKENS.colors.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 21,
                      fontWeight: 700,
                      textDecoration: modularLit ? "line-through" : "none",
                      color: modularLit ? TOKENS.colors.textSecondary : TOKENS.colors.textPrimary,
                    }}
                  >
                    {item.label}
                  </div>
                  <div style={{ fontSize: 16, color: TOKENS.colors.textMuted, marginTop: 4 }}>
                    {item.detail}
                  </div>
                </div>
                <Trash2 size={22} color={modularLit ? TOKENS.colors.accentRose : TOKENS.colors.textMuted} />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Mantra */}
        <div
          style={{
            marginTop: 26,
            paddingTop: 22,
            borderTop: `1px solid ${TOKENS.colors.border}`,
            display: "flex",
            justifyContent: "center",
            gap: 28,
            alignItems: "center",
            opacity: Math.max(0.25, truthPop),
          }}
        >
          <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, color: TOKENS.colors.accent }}>
            Clean Workspace
          </span>
          <span style={{ color: TOKENS.colors.textMuted, fontSize: 28 }}>·</span>
          <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
            Sharp Tools
          </span>
          <span style={{ color: TOKENS.colors.textMuted, fontSize: 28 }}>·</span>
          <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
            Immediate Truth
          </span>
        </div>
      </SceneBeat>
    </Stage>
  );
};
