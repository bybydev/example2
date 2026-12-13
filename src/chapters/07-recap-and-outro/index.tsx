import React from "react";
import { CircleCheck, FlaskConical, GitBranch, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { clipRange, cueFrame, progressBetween, sceneWindow, slideUpStyle, springAt } from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

type PlaybookRow = {
  num: string;
  title: string;
  sub: string;
  badge: string;
  tone: SemanticTone;
  enterWord: string;
  enterFallback: number;
  enterNth?: number;
  checkWord: string;
  checkFallback: number;
  icon: React.ReactNode;
};

const ROWS: PlaybookRow[] = [
  {
    num: "1",
    title: "Risk-Tiered Review Routing",
    sub: "Route by blast radius & reversibility — never uniform ceremony",
    badge: "3 RISK LANES",
    tone: "emerald",
    enterWord: "First",
    enterFallback: 128,
    enterNth: 1,
    checkWord: "tier",
    checkFallback: 193,
    icon: <GitBranch size={26} color={TOKENS.colors.accentEmerald} />,
  },
  {
    num: "2",
    title: "Dual-Pass Pre-PR AI Review + Base-Branch REVIEW.md",
    sub: "Shift checks left inside the agent, governed strictly from base branch",
    badge: "TAMPER-PROOF",
    tone: "cyan",
    enterWord: "Second",
    enterFallback: 281,
    checkWord: "policy",
    checkFallback: 421,
    icon: <ShieldCheck size={26} color={TOKENS.colors.accent} />,
  },
  {
    num: "3",
    title: "Small Stacked Diffs (<400 LOC) + Execution Evidence",
    sub: "Protect the Cisco cognitive ceiling and verify observed behavior",
    badge: "<400 LOC CAP",
    tone: "cyan",
    enterWord: "Third",
    enterFallback: 459,
    checkWord: "stacked",
    checkFallback: 514,
    icon: <Layers size={26} color={TOKENS.colors.accent} />,
  },
  {
    num: "4",
    title: "Review Specs & Test Diffs First",
    sub: "Align intent before generation and inspect assertions before code",
    badge: "UPSTREAM FIRST",
    tone: "emerald",
    enterWord: "Fourth",
    enterFallback: 611,
    checkWord: "test",
    checkFallback: 703,
    icon: <FlaskConical size={26} color={TOKENS.colors.accentEmerald} />,
  },
];

export const RecapOutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const recapClip = clips[0];
  const beat = clipRange(recapClip, chapter.startFrame, 0, chapter.durationInFrames);
  const window = sceneWindow(frame, beat.start, beat.end, {});

  const enterCues = ROWS.map((r) => cueFrame(recapClip, r.enterWord, r.enterFallback, chapter.startFrame, r.enterNth ?? 0));
  const checkCues = ROWS.map((r) => cueFrame(recapClip, r.checkWord, r.checkFallback, chapter.startFrame));
  const cappedCue = cueFrame(recapClip, "capped", 889, chapter.startFrame);
  const rowsLiftP = springAt(frame, fps, enterCues[0], { damping: 20, stiffness: 120 });
  const bannerP = springAt(frame, fps, cappedCue);
  const spineProgress = progressBetween(frame, enterCues[0], enterCues[3] + 18);
  const blockOffsetY = interpolate(rowsLiftP, [0, 1], [248, 54]) - interpolate(bannerP, [0, 1], [0, 54]);

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="pop-in" from={enterCues[0]} volume={0.28} />
      <Sfx name="pop-in" from={enterCues[1]} volume={0.28} />
      <Sfx name="pop-in" from={enterCues[2]} volume={0.28} />
      <Sfx name="pop-in" from={enterCues[3]} volume={0.28} />
      <Sfx name="success-ding" from={cappedCue} volume={0.3} />

      <SceneBeat window={window}>
        <div style={{ width: 1460, margin: "0 auto", transform: `translateY(${blockOffsetY}px)` }}>
          <div style={slideUpStyle(frame, fps, beat.start + 6, 16)}>
            <SectionTitle title="The Modern Review Playbook" tone="emerald" align="center" style={{ marginBottom: 26 }} />
          </div>

          <div style={{ position: "relative", minHeight: 516 }}>
            {/* Centered opening sub-beat tightly grouped below the title before Row 1 enters on "First" (4.3s) */}
            {frame < enterCues[0] ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 8,
                  display: "flex",
                  justifyContent: "center",
                  opacity: 1 - progressBetween(frame, enterCues[0] - 16, enterCues[0]),
                }}
              >
                <div style={slideUpStyle(frame, fps, beat.start + 12, 18)}>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "26px 42px",
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.surface,
                      border: `2px solid ${TONE_STYLES.emerald.border}`,
                      boxShadow: `0 0 36px ${TONE_STYLES.emerald.glow}`,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 38,
                      fontWeight: 800,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    <Sparkles size={32} color={TOKENS.colors.accentEmerald} />
                    4 Moves to Unblock Code Review in an AI-First Team
                  </div>
                </div>
              </div>
            ) : null}

            {/* Subtle connecting vertical spine behind the numbered circles */}
            {frame >= enterCues[0] ? (
              <div
                style={{
                  position: "absolute",
                  left: 58,
                  top: 56,
                  width: 3,
                  height: `${388 * spineProgress}px`,
                  background: `linear-gradient(180deg, ${TOKENS.colors.accentEmerald}, ${TOKENS.colors.accent})`,
                  opacity: 0.45,
                  borderRadius: 999,
                }}
              />
            ) : null}

            <div style={{ display: "flex", flexDirection: "column", gap: 18, justifyContent: "flex-start" }}>
              {ROWS.map((row, idx) => {
                const p = springAt(frame, fps, enterCues[idx]);
                const checkedP = springAt(frame, fps, checkCues[idx]);
                const isLatest =
                  frame >= enterCues[idx] &&
                  (idx === ROWS.length - 1 ? frame < cappedCue : frame < enterCues[idx + 1]);
                const t = TONE_STYLES[row.tone];
                return (
                  <div
                    key={row.num}
                    style={{
                      height: 114,
                      opacity: p,
                      transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px)`,
                      borderRadius: 20,
                      backgroundColor: isLatest ? t.bg : TOKENS.colors.surface,
                      border: `2px solid ${isLatest ? t.main : t.border}`,
                      boxShadow: isLatest ? `0 0 32px ${t.glow}` : "none",
                      padding: "0 28px",
                      display: "flex",
                      alignItems: "center",
                      gap: 22,
                    }}
                  >
                    <span
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        backgroundColor: TOKENS.colors.surfaceMuted,
                        border: `2px solid ${t.main}`,
                        color: t.main,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 28,
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      {row.num}
                    </span>

                    <div style={{ flexShrink: 0 }}>{row.icon}</div>

                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 31, fontWeight: 800, color: TOKENS.colors.textPrimary, lineHeight: 1.15 }}>
                        {row.title}
                      </div>
                      <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary, marginTop: 4 }}>{row.sub}</div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
                      <Pill tone={row.tone} size="sm">{row.badge}</Pill>
                      <span style={{ opacity: checkedP, transform: `scale(${interpolate(checkedP, [0, 1], [0.7, 1])})`, display: "inline-flex" }}>
                        <CircleCheck size={30} color={t.main} />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Final Takeaway Banner */}
          <div style={{ minHeight: 108, marginTop: 22, display: "flex", justifyContent: "center", alignItems: "center" }}>
            {bannerP > 0.01 ? (
              <div
                style={{
                  opacity: bannerP,
                  transform: `scale(${interpolate(bannerP, [0, 1], [0.92, 1])})`,
                  padding: "22px 40px",
                  borderRadius: 20,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TONE_STYLES.emerald.main}`,
                  boxShadow: `0 0 38px ${TONE_STYLES.emerald.glow}`,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 33,
                  fontWeight: 800,
                  color: TOKENS.colors.textPrimary,
                  textAlign: "center",
                }}
              >
                Delivery speed = how intelligently you protect &amp; allocate{" "}
                <span style={{ color: TOKENS.colors.accentEmerald }}>human review attention</span>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      <OutroScene clip={clips[1]} chapterStartFrame={chapter.startFrame} durationInFrames={chapter.durationInFrames} />
    </Stage>
  );
};
