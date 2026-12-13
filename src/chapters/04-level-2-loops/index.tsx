import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bot, CheckCircle2, Lock, MessageSquareWarning, User } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { CodePanel, NodeBox, SvgLink, SvgPacket } from "../../ui/diagrams";
import type { CodeLine } from "../../ui/diagrams";
import { clipRange, cueFrame, pulse, sceneWindow } from "../../ui/motion";
import { MeterBar, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { BOX_STYLE, easeBetween, glideX, Reveal, Tag } from "../shared";

const CONTEXT_LINES: CodeLine[] = [
  { text: "AGENTS.md        architecture rules", tone: "emerald" },
  { text: "rules/           style + lint policy", tone: "cyan" },
  { text: "skills/          recurring review fixes", tone: "cyan" },
  { text: "review-notes.md  tribal knowledge → rules", tone: "amber", highlight: true },
];

const MANUAL_PAIN_ROWS = [
  "catches lint errors by hand",
  "hunts broken edge cases",
  "checks missing test coverage",
];

export const Level2LoopsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipA = clips[0];
  const clipB = clips[1];
  const clipC = clips[2];
  const beatA = clipRange(clipA, chapter.startFrame, 0, chapter.durationInFrames);
  const beatB = clipRange(clipB, chapter.startFrame, beatA.end, chapter.durationInFrames);
  const beatC = clipRange(clipC, chapter.startFrame, beatB.end, chapter.durationInFrames);

  // P7 cues
  const payoffCue = cueFrame(clipA, "payoff", 148, chapter.startFrame);
  const replacesCue = cueFrame(clipA, "replaces", 216, chapter.startFrame);
  const manualLintCue = cueFrame(clipA, "lint", 418, chapter.startFrame, 0);
  const manualEdgeCue = cueFrame(clipA, "edge", 446, chapter.startFrame);
  const manualCovCue = cueFrame(clipA, "coverage", 480, chapter.startFrame);
  const feedbackCue = cueFrame(clipA, "feedback", 602, chapter.startFrame);
  const lintWordCue = cueFrame(clipA, "linters", 701, chapter.startFrame);
  const typeWordCue = cueFrame(clipA, "type", 716, chapter.startFrame);
  const securityWordCue = cueFrame(clipA, "security", 737, chapter.startFrame);
  const targetedWordCue = cueFrame(clipA, "targeted", 771, chapter.startFrame);
  const feedsCue = cueFrame(clipA, "feeds", 869, chapter.startFrame);
  const repairsCue = cueFrame(clipA, "repairs", 917, chapter.startFrame);

  // P8 cues
  const ephemeralCue = cueFrame(clipB, "ephemeral", 233, chapter.startFrame);
  const collideCue = cueFrame(clipB, "collide", 470, chapter.startFrame);
  const isolatedCue = cueFrame(clipB, "Isolated", 555, chapter.startFrame);
  const curatedCue = cueFrame(clipB, "curated", 792, chapter.startFrame);
  const tribalCue = cueFrame(clipB, "tribal", 1064, chapter.startFrame);

  // P9 cues
  const commentCue = cueFrame(clipC, "comment", 94, chapter.startFrame);
  const deprecatedCue = cueFrame(clipC, "deprecated", 256, chapter.startFrame);
  const promotedCue = cueFrame(clipC, "promoted", 359, chapter.startFrame);
  const tradeoffsCue = cueFrame(clipC, "tradeoffs", 641, chapter.startFrame);
  const boundedCue = cueFrame(clipC, "bounded", 755, chapter.startFrame);

  const windowA = sceneWindow(frame, beatA.start, beatA.end);
  const windowB = sceneWindow(frame, beatB.start, beatB.end);
  const windowC = sceneWindow(frame, beatC.start, beatC.end, { keepAtEnd: true });

  // P7 motion: centered banner glides smoothly straight up to top-center (balanced!)
  const bannerLift = easeBetween(frame, replacesCue, replacesCue + 36);
  const bannerY = interpolate(bannerLift, [0, 1], [0, -310]);
  const bannerScale = interpolate(bannerLift, [0, 1], [1, 0.78]);
  const leftCardFocus = interpolate(easeBetween(frame, feedbackCue, feedbackCue + 24), [0, 1], [1, 0.56]);
  const manualRowCues = [manualLintCue, manualEdgeCue, manualCovCue];
  const checkCues = [lintWordCue, typeWordCue, securityWordCue, targetedWordCue];
  const checkLabels = ["Lint", "Types", "Security", "Unit tests"];

  // P8 motion: centered Pillar 1 glides symmetrically left on "curated"
  const pillar1X = glideX(frame, curatedCue, curatedCue + 38, -410);
  const laptopRecede = interpolate(easeBetween(frame, isolatedCue, isolatedCue + 24), [0, 1], [1, 0.44]);
  const guardrailProgress = easeBetween(frame, tribalCue, tribalCue + 36);

  // P9 motion: centered comment stack (left: 480) glides smoothly to left: 90 on "promoted"
  const commentShiftX = glideX(frame, promotedCue, promotedCue + 38, -390);
  const promoLinkProgress = easeBetween(frame, promotedCue + 8, promotedCue + 34);
  const syntaxPercent = interpolate(
    easeBetween(frame, tradeoffsCue, tradeoffsCue + 64),
    [0, 1],
    [72, 18]
  );
  const designPercent = interpolate(
    easeBetween(frame, tradeoffsCue + 10, tradeoffsCue + 74),
    [0, 1],
    [28, 88]
  );

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="pop-in" from={payoffCue} volume={0.3} />
      <Sfx name="slide" from={replacesCue} volume={0.24} />
      <Sfx name="tick-digital" from={lintWordCue} volume={0.26} />
      <Sfx name="tick-digital" from={securityWordCue} volume={0.2} />
      <Sfx name="ping-radar" from={feedsCue} volume={0.26} />
      <Sfx name="pop-in" from={ephemeralCue} volume={0.3} />
      <Sfx name="error-buzz" from={collideCue} volume={0.28} />
      <Sfx name="scale-up" from={isolatedCue} volume={0.22} />
      <Sfx name="slide" from={curatedCue} volume={0.24} />
      <Sfx name="magnetic-snap" from={tribalCue} volume={0.3} />
      <Sfx name="click-subtle" from={deprecatedCue} volume={0.3} />
      <Sfx name="magnetic-snap" from={promotedCue} volume={0.3} />
      <Sfx name="scale-up" from={tradeoffsCue} volume={0.26} />
      <Sfx name="success-ding" from={boundedCue} volume={0.28} />

      {/* ---------- P7: gate -> loop (full-canvas) ---------- */}
      <SceneBeat window={windowA}>
        <div style={BOX_STYLE}>
          {/* Transition banner: centered opener, lifts smoothly to top-center on "replaces" */}
          <div
            style={{
              position: "absolute",
              left: 440,
              top: 335,
              width: 800,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              transform: `translateY(${bannerY}px) scale(${bannerScale})`,
              transformOrigin: "center top",
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 56,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: TOKENS.colors.accent,
              }}
            >
              LEVEL 1 <span style={{ color: TOKENS.colors.textMuted }}>→</span> LEVEL 2
            </div>
            <div style={{ height: 48, display: "flex", alignItems: "center" }}>
              {frame >= payoffCue ? (
                <Reveal frame={frame} fps={fps} start={payoffCue} distance={14}>
                  <Tag tone="cyan" size={22}>
                    Hardest jump · highest practical ROI
                  </Tag>
                </Reveal>
              ) : null}
            </div>
          </div>

          {frame >= replacesCue ? (
            <>
              {/* LEFT: Level 1 manual validation gate */}
              <Reveal
                frame={frame}
                fps={fps}
                start={replacesCue}
                distance={24}
                style={{ position: "absolute", left: 30, top: 205, width: 790, height: 595 }}
              >
                <div
                  style={{
                    height: "100%",
                    borderRadius: 24,
                    border: `2.5px solid ${TONE_STYLES.amber.border}`,
                    backgroundColor: TOKENS.colors.surface,
                    padding: "28px 32px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 20,
                    opacity: leftCardFocus,
                  }}
                >
                  <Tag tone="amber" size={20}>
                    LEVEL 1 · MANUAL VALIDATION GATE
                  </Tag>

                  <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 58, marginTop: 6 }}>
                    <NodeBox title="Agent" subtitle="one branch, prompted" tone="amber" style={{ flex: 1, height: 126 }} />
                    <NodeBox title="Human gate" subtitle="end of the branch" tone="amber" style={{ flex: 1, height: 126 }} />
                    <svg
                      width={726}
                      height={126}
                      viewBox="0 0 726 126"
                      style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
                    >
                      <SvgLink x1={336} y1={63} x2={388} y2={63} progress={1} tone="amber" strokeWidth={3.5} arrow />
                    </svg>
                  </div>

                  {/* Manual pain rows highlight progressively on exact spoken words */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 6 }}>
                    {MANUAL_PAIN_ROWS.map((line, i) => {
                      const lit = frame >= manualRowCues[i];
                      return (
                        <div
                          key={line}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 14,
                            padding: "14px 20px",
                            borderRadius: 14,
                            backgroundColor: lit ? "rgba(245,158,11,0.16)" : "rgba(245,158,11,0.05)",
                            border: `1.5px solid ${lit ? TOKENS.colors.accentWarm : TOKENS.colors.border}`,
                            fontSize: 22,
                            fontWeight: lit ? 700 : 500,
                            color: lit ? TOKENS.colors.textPrimary : TOKENS.colors.textSecondary,
                          }}
                        >
                          <User size={22} color={TOKENS.colors.accentWarm} />
                          <span>{line}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ marginTop: "auto", fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textMuted }}>
                    linear chain · human is the safety net
                  </div>
                </div>
              </Reveal>

              {/* RIGHT: Level 2 automated verification loop (flush SVG connectors on separated lanes!) */}
              <Reveal
                frame={frame}
                fps={fps}
                start={replacesCue + 22}
                distance={24}
                style={{ position: "absolute", left: 860, top: 205, width: 790, height: 595 }}
              >
                <div
                  style={{
                    height: "100%",
                    borderRadius: 24,
                    border: `2.5px solid ${frame >= feedbackCue ? TOKENS.colors.accentEmerald : TONE_STYLES.emerald.border}`,
                    backgroundColor: TOKENS.colors.surface,
                    boxShadow:
                      frame >= feedbackCue
                        ? `0 0 40px ${TOKENS.colors.accentEmeraldGlow}, 0 18px 40px rgba(0,0,0,0.4)`
                        : "0 14px 32px rgba(0,0,0,0.3)",
                    padding: "28px 32px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                  }}
                >
                  <Tag tone="emerald" size={20}>
                    LEVEL 2 · AUTOMATED VERIFICATION LOOP
                  </Tag>

                  {/* Flush geometry: both boxes span y=42..172 (height 130); forward y=78, return y=142 (64px apart) */}
                  <svg width={726} height={224} viewBox="0 0 726 224" style={{ overflow: "visible" }}>
                    <rect
                      x={12}
                      y={42}
                      width={194}
                      height={130}
                      rx={18}
                      fill={TOKENS.colors.surfaceElevated}
                      stroke={frame >= repairsCue ? TOKENS.colors.accentEmerald : TONE_STYLES.emerald.border}
                      strokeWidth={2.5}
                    />
                    <text
                      x={109}
                      y={100}
                      textAnchor="middle"
                      fill={TOKENS.colors.textPrimary}
                      fontFamily={TOKENS.fonts.display}
                      fontSize={28}
                      fontWeight={700}
                    >
                      Agent
                    </text>
                    <text
                      x={109}
                      y={132}
                      textAnchor="middle"
                      fill={frame >= repairsCue ? TOKENS.colors.accentEmerald : TOKENS.colors.textSecondary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={15}
                      fontWeight={700}
                    >
                      {frame >= repairsCue ? "auto-repairs" : "generates edit"}
                    </text>

                    <rect
                      x={520}
                      y={42}
                      width={194}
                      height={130}
                      rx={18}
                      fill={TOKENS.colors.surfaceElevated}
                      stroke={TOKENS.colors.accent}
                      strokeWidth={2.5}
                    />
                    <text
                      x={617}
                      y={100}
                      textAnchor="middle"
                      fill={TOKENS.colors.textPrimary}
                      fontFamily={TOKENS.fonts.display}
                      fontSize={28}
                      fontWeight={700}
                    >
                      Checks
                    </text>
                    <text
                      x={617}
                      y={132}
                      textAnchor="middle"
                      fill={TOKENS.colors.textSecondary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={15}
                    >
                      lint · types · tests
                    </text>

                    {/* Forward lane (y=78): flush x=208 -> x=518 */}
                    <SvgLink x1={208} y1={78} x2={516} y2={78} progress={1} tone="emerald" strokeWidth={4} arrow />
                    <text
                      x={363}
                      y={60}
                      textAnchor="middle"
                      fill={TOKENS.colors.accentEmerald}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={16}
                      fontWeight={700}
                    >
                      every edit runs checks
                    </text>

                    {/* Return lane (y=142): flush x=518 -> x=208 */}
                    <SvgLink
                      x1={518}
                      y1={142}
                      x2={210}
                      y2={142}
                      progress={1}
                      tone="rose"
                      strokeWidth={4}
                      arrow
                      opacity={frame >= feedsCue ? 1 : 0.65}
                    />
                    <text
                      x={363}
                      y={198}
                      textAnchor="middle"
                      fill={TOKENS.colors.accentRose}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={16}
                      fontWeight={700}
                    >
                      {frame >= feedsCue ? "error trace feeds straight back" : "failures loop back to agent"}
                    </text>

                    {/* Active packets along both separated lanes */}
                    {frame >= feedbackCue ? (
                      <SvgPacket
                        x1={212}
                        y1={78}
                        x2={512}
                        y2={78}
                        progress={pulse(frame, feedbackCue, 66)}
                        tone="emerald"
                        radius={9}
                      />
                    ) : null}
                    {frame >= feedsCue ? (
                      <SvgPacket
                        x1={512}
                        y1={142}
                        x2={212}
                        y2={142}
                        progress={pulse(frame, feedsCue, 56)}
                        tone="rose"
                        radius={10}
                      />
                    ) : null}
                  </svg>

                  {/* 4 sequential automated check pills synced to exact spoken words */}
                  <div style={{ display: "flex", gap: 12 }}>
                    {checkLabels.map((label, i) => {
                      const active = frame >= checkCues[i];
                      const t = TONE_STYLES[active ? "emerald" : "neutral"];
                      return (
                        <span
                          key={label}
                          style={{
                            flex: 1,
                            textAlign: "center",
                            padding: "13px 8px",
                            borderRadius: 12,
                            backgroundColor: active ? t.bg : "rgba(255,255,255,0.03)",
                            border: `2px solid ${active ? t.main : TOKENS.colors.border}`,
                            color: active ? t.main : TOKENS.colors.textMuted,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 19,
                            fontWeight: 700,
                          }}
                        >
                          {active ? "✓ " : ""}
                          {label}
                        </span>
                      );
                    })}
                  </div>

                  {frame >= repairsCue ? (
                    <Reveal frame={frame} fps={fps} start={repairsCue} distance={14} style={{ marginTop: "auto" }}>
                      <Tag tone="emerald" size={20}>
                        <CheckCircle2 size={20} /> clean result → human outcome review
                      </Tag>
                    </Reveal>
                  ) : (
                    <div style={{ marginTop: "auto", fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textMuted }}>
                      reviewer evaluates outcomes, not syntax bugs
                    </div>
                  )}
                </div>
              </Reveal>
            </>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---------- P8: sandboxes & shared context (full-canvas) ---------- */}
      <SceneBeat window={windowB}>
        <div style={BOX_STYLE}>
          {/* Pillar 1: ephemeral sandboxes — starts dead-center (left: 440), glides symmetrically left to left: 30 */}
          <div
            style={{
              position: "absolute",
              left: 440,
              top: 135,
              width: 800,
              height: 600,
              transform: `translateX(${pillar1X}px)`,
            }}
          >
            <div
              style={{
                height: "100%",
                borderRadius: 24,
                border: `2.5px solid ${TONE_STYLES.cyan.border}`,
                backgroundColor: TOKENS.colors.surface,
                padding: "28px 32px",
                boxShadow: `0 0 36px ${TOKENS.colors.accentGlow}`,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <Tag tone="cyan" size={21}>
                1 · EPHEMERAL SANDBOXES
              </Tag>

              {/* Single-laptop shared stack (recedes once isolated sandboxes take over) */}
              <div
                style={{
                  borderRadius: 16,
                  border: `1.5px solid ${frame >= collideCue ? TONE_STYLES.rose.border : TOKENS.colors.borderStrong}`,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  padding: "14px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 14,
                  height: 82,
                  opacity: laptopRecede,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Bot size={28} color={TOKENS.colors.accentWarm} />
                  <div>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                        textDecoration: frame >= isolatedCue ? "line-through" : "none",
                      }}
                    >
                      3 agents · 1 developer laptop
                    </div>
                    {frame >= ephemeralCue ? (
                      <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textMuted }}>
                        shared DB · shared ports · local credentials
                      </div>
                    ) : null}
                  </div>
                </div>
                {frame >= collideCue ? (
                  <Reveal frame={frame} fps={fps} start={collideCue} distance={10}>
                    <Tag tone="rose" size={17}>
                      ✕ collisions &amp; leaks
                    </Tag>
                  </Reveal>
                ) : null}
              </div>

              {/* 3 stacked isolated sandboxes (aligned precisely with right-hand guardrail arrows!) */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 8 }}>
                {[0, 1, 2].map((i) =>
                  frame >= isolatedCue + i * 16 ? (
                    <Reveal
                      key={i}
                      frame={frame}
                      fps={fps}
                      start={isolatedCue + i * 16}
                      distance={18}
                    >
                      <div
                        style={{
                          height: 82,
                          borderRadius: 16,
                          border: `2px solid ${frame >= tribalCue ? TOKENS.colors.accentEmerald : TOKENS.colors.accent}`,
                          backgroundColor:
                            frame >= tribalCue
                              ? "rgba(52,211,153,0.10)"
                              : "rgba(56,189,248,0.10)",
                          padding: "0 22px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 20,
                            fontWeight: 800,
                            color: frame >= tribalCue ? TOKENS.colors.accentEmerald : TOKENS.colors.accent,
                          }}
                        >
                          <Lock size={19} /> Sandbox {i + 1}
                        </span>
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                          isolated branch · own DB · own ports
                        </span>
                        {frame >= tribalCue ? (
                          <Tag tone="emerald" size={15}>
                            guardrails ✓
                          </Tag>
                        ) : null}
                      </div>
                    </Reveal>
                  ) : (
                    <div key={i} style={{ height: 82 }} />
                  )
                )}
              </div>

              <div style={{ marginTop: "auto", height: 42 }}>
                {frame >= isolatedCue + 52 ? (
                  <Reveal frame={frame} fps={fps} start={isolatedCue + 52} distance={10}>
                    <Tag tone="cyan" size={18}>
                      clean parallel runs · zero blast radius
                    </Tag>
                  </Reveal>
                ) : null}
              </div>
            </div>
          </div>

          {/* Pillar 2: versioned repo context on "curated" (symmetric right column x=920..1650) */}
          {frame >= curatedCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={curatedCue}
              distance={24}
              style={{ position: "absolute", left: 920, top: 135, width: 730, height: 600 }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: 24,
                  border: `2.5px solid ${TONE_STYLES.emerald.border}`,
                  backgroundColor: TOKENS.colors.surface,
                  boxShadow: `0 0 36px ${TOKENS.colors.accentEmeraldGlow}`,
                  padding: "28px 32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                <Tag tone="emerald" size={21}>
                  2 · VERSIONED REPO CONTEXT
                </Tag>
                <CodePanel
                  title="repo instructions"
                  badge="IN GIT"
                  tone="emerald"
                  lines={CONTEXT_LINES}
                  revealProgress={1}
                  fontSize={20}
                />
                <div style={{ fontSize: 22, color: TOKENS.colors.textSecondary, lineHeight: 1.45 }}>
                  Encoding architecture rules and recurring review feedback turns{" "}
                  <span style={{ color: TOKENS.colors.accentEmerald, fontWeight: 700 }}>
                    tribal knowledge into automatic guardrails
                  </span>
                  .
                </div>
              </div>
            </Reveal>
          ) : null}

          {/* 3 crisp parallel guardrail arrows flush from Pillar 2 left (x=918) to Pillar 1 right (x=834) aligned to Sandboxes 1..3 */}
          {frame >= tribalCue ? (
            <>
              <svg
                width={1680}
                height={880}
                viewBox="0 0 1680 880"
                style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
              >
                {[368, 464, 560].map((y, i) => (
                  <React.Fragment key={y}>
                    <SvgLink
                      x1={918}
                      y1={y}
                      x2={834}
                      y2={y}
                      progress={guardrailProgress}
                      tone="emerald"
                      strokeWidth={4}
                      arrow
                    />
                    <SvgPacket
                      x1={914}
                      y1={y}
                      x2={838}
                      y2={y}
                      progress={pulse(frame, tribalCue + i * 14, 48)}
                      tone="emerald"
                      radius={7}
                    />
                  </React.Fragment>
                ))}
              </svg>
              <Reveal
                frame={frame}
                fps={fps}
                start={tribalCue + 14}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 765,
                  width: 1680,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Tag tone="emerald" size={20}>
                  <CheckCircle2 size={20} /> Guardrails enforced automatically inside every sandbox
                </Tag>
              </Reveal>
            </>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---------- P9: comments -> rules (spacious thesis) ---------- */}
      <SceneBeat window={windowC}>
        <div style={BOX_STYLE}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1680 }}>
            <SectionTitle
              eyebrow="LEVEL 2 COMPOUNDING"
              title="Compound Quality: Comments → Rules"
              tone="emerald"
              style={{ marginBottom: 0 }}
            />
          </div>

          {/* PR comment stack: starts DEAD-CENTER (left: 480, w: 720), glides cleanly to left: 90 on "promoted" */}
          <div
            style={{
              position: "absolute",
              left: 480,
              top: 175,
              width: 720,
              height: 220,
              transform: `translateX(${commentShiftX}px)`,
            }}
          >
            {/* Duplicate stacked comment cards fan in on "deprecated" */}
            {frame >= deprecatedCue
              ? [2, 1].map((depth) => (
                  <Reveal
                    key={depth}
                    frame={frame}
                    fps={fps}
                    start={deprecatedCue + (2 - depth) * 10}
                    distance={10}
                    style={{
                      position: "absolute",
                      left: depth * 12,
                      top: depth * 14,
                      width: 720,
                      height: 185,
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        borderRadius: 18,
                        backgroundColor: TOKENS.colors.surfaceMuted,
                        border: `2px solid ${TOKENS.colors.border}`,
                        transform: `rotate(${depth === 2 ? -2.2 : 1.5}deg)`,
                      }}
                    />
                  </Reveal>
                ))
              : null}

            {/* Primary PR comment card enters right on "comment" */}
            {frame >= commentCue ? (
              <Reveal frame={frame} fps={fps} start={commentCue} distance={16} style={{ position: "absolute", left: 0, top: 0, width: 720 }}>
                <div
                  style={{
                    height: 185,
                    borderRadius: 18,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2.5px solid ${TOKENS.colors.accentWarm}`,
                    boxShadow: `0 14px 32px rgba(0,0,0,0.35)`,
                    padding: "26px 30px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      color: TOKENS.colors.accentWarm,
                      fontWeight: 700,
                    }}
                  >
                    <MessageSquareWarning size={20} /> PR COMMENT · SENIOR REVIEWER
                  </span>
                  <span style={{ fontSize: 28, fontWeight: 600, color: TOKENS.colors.textPrimary, lineHeight: 1.3 }}>
                    “Please don’t use oldAuthHelper()”
                  </span>
                </div>
              </Reveal>
            ) : null}

            {frame >= deprecatedCue ? (
              <Reveal frame={frame} fps={fps} start={deprecatedCue + 16} style={{ position: "absolute", right: -12, top: -18 }}>
                <Tag tone="amber" size={19}>
                  ×4 this week
                </Tag>
              </Reveal>
            ) : null}
          </div>

          {/* Flush connector + promoted CI rule card (symmetric x=1050..1590) */}
          {frame >= promotedCue ? (
            <>
              <svg
                width={1680}
                height={880}
                viewBox="0 0 1680 880"
                style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
              >
                <SvgLink
                  x1={834}
                  y1={268}
                  x2={1042}
                  y2={268}
                  progress={promoLinkProgress}
                  tone="cyan"
                  strokeWidth={4}
                  arrow
                />
                <SvgPacket
                  x1={838}
                  y1={268}
                  x2={1038}
                  y2={268}
                  progress={pulse(frame, promotedCue + 24, 58)}
                  tone="cyan"
                  radius={9}
                />
                <text
                  x={938}
                  y={246}
                  textAnchor="middle"
                  fill={TOKENS.colors.accent}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={16}
                  fontWeight={700}
                  opacity={promoLinkProgress}
                >
                  promote once
                </text>
              </svg>

              <Reveal
                frame={frame}
                fps={fps}
                start={promotedCue + 10}
                distance={20}
                style={{ position: "absolute", left: 1050, top: 175, width: 540, height: 185 }}
              >
                <NodeBox
                  tag="AUTOMATED GUARDRAIL"
                  title="CI Rule + Repo Skill"
                  subtitle="deprecated helper banned automatically on every run"
                  tone="cyan"
                  glow
                  style={{ height: "100%" }}
                />
              </Reveal>
            </>
          ) : null}

          {/* Reviewer focus shift bars */}
          {frame >= tradeoffsCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={tradeoffsCue}
              distance={20}
              style={{ position: "absolute", left: 240, top: 455, width: 1200, display: "flex", flexDirection: "column", gap: 28 }}
            >
              <MeterBar label="Syntax & lint hunting" percent={syntaxPercent} tone="amber" height={28} />
              <MeterBar label="Design & architecture tradeoffs" percent={designPercent} tone="emerald" height={28} />
            </Reveal>
          ) : null}

          {/* Final bounded-risk badge cleanly above bottom safe zone */}
          {frame >= boundedCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={boundedCue}
              distance={16}
              style={{
                position: "absolute",
                left: 0,
                top: 710,
                width: 1680,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Tag tone="emerald" size={23}>
                <CheckCircle2 size={23} /> Human-approved outcomes · bounded risk
              </Tag>
            </Reveal>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
