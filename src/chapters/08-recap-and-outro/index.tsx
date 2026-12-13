import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ArrowDownRight, CheckCircle2 } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { clipRange, cueFrame, pulse, sceneWindow } from "../../ui/motion";
import { SceneBeat, SectionTitle } from "../../ui/primitives";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { BOX_STYLE, easeBetween, Reveal, Tag } from "../shared";

const ROWS: {
  level: string;
  name: string;
  detail: string;
  badge: string;
  tone: SemanticTone;
}[] = [
  {
    level: "L1",
    name: "Assisted Coding",
    detail: "Typing speeds up while human reviewers get buried",
    badge: "Fix: Review Wall",
    tone: "amber",
  },
  {
    level: "L2",
    name: "Verification Loops",
    detail: "Parallel agents paired with sandboxed automated checks",
    badge: "Win: Automated Polish",
    tone: "cyan",
  },
  {
    level: "L3",
    name: "Event Pipelines",
    detail: "Operational signals trigger deterministic blueprints",
    badge: "Win: Org-Wide Scale",
    tone: "cyan",
  },
  {
    level: "L4",
    name: "Dark Factory",
    detail: "Autonomous delivery guarded by holdouts & digital twins",
    badge: "Need: Holdouts + Twins",
    tone: "emerald",
  },
];

export const RecapOutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipA = clips[0];
  const clipB = clips[1];
  const beatA = clipRange(clipA, chapter.startFrame, 0, chapter.durationInFrames);
  const beatB = clipRange(clipB, chapter.startFrame, beatA.end, chapter.durationInFrames);

  // Anchor each scorecard row to the START of its Level mention (eliminates 7.3s opening dead void!)
  const l1Cue = cueFrame(clipA, "Level", 131, chapter.startFrame, 0);
  const buriedCue = cueFrame(clipA, "buried", 220, chapter.startFrame);
  const l2Cue = cueFrame(clipA, "Two", 302, chapter.startFrame, 0);
  const noiseCue = cueFrame(clipA, "noise", 409, chapter.startFrame);
  const l3Cue = cueFrame(clipA, "Three", 459, chapter.startFrame);
  const blueprintsCue = cueFrame(clipA, "blueprints", 547, chapter.startFrame);
  const l4Cue = cueFrame(clipA, "Four", 662, chapter.startFrame);
  const twinsCue = cueFrame(clipA, "twins", 809, chapter.startFrame);
  const startMoveCue = cueFrame(clipA, "Start", 940, chapter.startFrame);
  const sandboxCue = cueFrame(clipA, "sandbox", 987, chapter.startFrame, 0);

  const windowA = sceneWindow(frame, beatA.start, beatA.end);
  const rowCues = [l1Cue, l2Cue, l3Cue, l4Cue];
  const badgeCues = [buriedCue, noiseCue, blueprintsCue, twinsCue];

  // Title starts vertically centered with framing prompt, glides smoothly to top: 0 when L1 enters
  const headerLift = easeBetween(frame, l1Cue - 10, l1Cue + 24);
  const headerY = interpolate(headerLift, [0, 1], [215, 0]);
  const promptOpacity = interpolate(headerLift, [0, 0.7], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dimLaterRows = interpolate(easeBetween(frame, startMoveCue, startMoveCue + 28), [0, 1], [1, 0.42]);

  return (
    <Stage chapterIndex="08" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="pop-in" from={l1Cue} volume={0.28} />
      <Sfx name="pop-in" from={l2Cue} volume={0.26} />
      <Sfx name="pop-in" from={l3Cue} volume={0.26} />
      <Sfx name="pop-in" from={l4Cue} volume={0.28} />
      <Sfx name="success-ding" from={sandboxCue} volume={0.3} />

      {/* ---------- P18: diagnostic recap scorecard (spacious thesis) ---------- */}
      <SceneBeat window={windowA}>
        <div style={BOX_STYLE}>
          {/* Title starts grouped in vertical center with prompt, lifts cleanly as Row 1 mounts */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 1680,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              transform: `translateY(${headerY}px)`,
            }}
          >
            <SectionTitle
              eyebrow="DIAGNOSTIC SCORECARD"
              title="Diagnostic Recap & First Step"
              tone="emerald"
              style={{ marginBottom: 0 }}
            />
            {promptOpacity > 0.02 ? (
              <div style={{ opacity: promptOpacity }}>
                <Tag tone="cyan" size={20}>
                  Where does your engineering team sit today?
                </Tag>
              </div>
            ) : null}
          </div>

          {/* Fixed-height rows, flex-start so earlier rows NEVER jump */}
          <div
            style={{
              position: "absolute",
              left: 190,
              top: 155,
              width: 1300,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            {ROWS.map((row, i) => {
              const t = TONE_STYLES[row.tone];
              const rowOpacity = i >= 2 ? dimLaterRows : 1;
              const spotlight = frame >= startMoveCue && i < 2;
              return (
                <div key={row.level} style={{ height: 102 }}>
                  {frame >= rowCues[i] ? (
                    <Reveal frame={frame} fps={fps} start={rowCues[i]} distance={18} style={{ height: "100%" }}>
                      <div
                        style={{
                          height: "100%",
                          borderRadius: 18,
                          border: `2px solid ${spotlight ? t.main : t.border}`,
                          backgroundColor: TOKENS.colors.surface,
                          boxShadow: spotlight ? `0 0 32px ${t.glow}` : `0 10px 24px rgba(0,0,0,0.28)`,
                          padding: "0 28px",
                          display: "flex",
                          alignItems: "center",
                          gap: 22,
                          opacity: rowOpacity,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 36,
                            fontWeight: 800,
                            color: t.main,
                            width: 72,
                            flexShrink: 0,
                          }}
                        >
                          {row.level}
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.display,
                            fontSize: 27,
                            fontWeight: 700,
                            color: TOKENS.colors.textPrimary,
                            width: 280,
                            flexShrink: 0,
                          }}
                        >
                          {row.name}
                        </span>
                        <span style={{ fontSize: 21, color: TOKENS.colors.textSecondary, flex: 1 }}>
                          {row.detail}
                        </span>
                        {frame >= badgeCues[i] ? (
                          <Reveal frame={frame} fps={fps} start={badgeCues[i]} distance={8}>
                            <Tag tone={row.tone} size={16}>
                              {row.badge}
                            </Tag>
                          </Reveal>
                        ) : (
                          <span
                            style={{
                              width: 14,
                              height: 14,
                              borderRadius: "50%",
                              backgroundColor: t.main,
                              opacity: 0.4 + 0.6 * pulse(frame, rowCues[i] + 20, 52),
                              flexShrink: 0,
                            }}
                          />
                        )}
                      </div>
                    </Reveal>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Left L1 -> L2 "NEXT LEAP" bracket callout on "Start" */}
          {frame >= startMoveCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={startMoveCue}
              distance={12}
              style={{
                position: "absolute",
                left: 34,
                top: 196,
                width: 138,
                height: 140,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                borderRadius: 16,
                border: `2px solid ${TONE_STYLES.emerald.border}`,
                backgroundColor: "rgba(52,211,153,0.10)",
              }}
            >
              <ArrowDownRight size={28} color={TOKENS.colors.accentEmerald} />
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                  textAlign: "center",
                  lineHeight: 1.25,
                }}
              >
                L1 → L2
                <br />
                NEXT LEAP
              </span>
            </Reveal>
          ) : null}

          {/* First-step action banner cleanly positioned at top: 660..780 (well clear of bottom safe zone) */}
          {frame >= sandboxCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={sandboxCue}
              distance={20}
              style={{ position: "absolute", left: 190, top: 660, width: 1300, height: 118 }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: 20,
                  border: `2.5px solid ${TOKENS.colors.accentEmerald}`,
                  backgroundColor: "rgba(52,211,153,0.13)",
                  boxShadow: `0 0 42px ${TOKENS.colors.accentEmeraldGlow}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 18,
                  padding: "0 36px",
                  textAlign: "center",
                }}
              >
                <CheckCircle2 size={34} color={TOKENS.colors.accentEmerald} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: 27, fontWeight: 700, color: TOKENS.colors.textPrimary, lineHeight: 1.3 }}>
                  First move: 1 reproducible sandbox + promote recurring review comments → CI rules
                </span>
              </div>
            </Reveal>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---------- P19: CTA-only outro ---------- */}
      <OutroScene
        clip={clipB}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
        startFrame={beatB.start}
      />
    </Stage>
  );
};
