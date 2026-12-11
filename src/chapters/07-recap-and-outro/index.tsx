import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat, SectionTitle } from "../../ui/primitives";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const ROWS: { title: string; detail: string; tone: SemanticTone }[] = [
  { title: "Machine-readable done conditions", detail: "goals on disk · feature_list.json gates every flip", tone: "cyan" },
  { title: "Decoupled Brain / Hands / Session", detail: "clean context resets · Git commit per feature", tone: "cyan" },
  { title: "Independent context verifiers", detail: "separate-context checks + real environment probes", tone: "emerald" },
  { title: "Circuit breakers + plan-aware rollbacks", detail: "retry budgets · invalidate the plan, not just disk", tone: "amber" },
  { title: "Write-ahead intent & idempotency keys", detail: "replays never duplicate real-world damage", tone: "emerald" },
];

export const RecapOutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip17 = clips[0];
  const clip18 = clips[1];
  const b17 = clipRange(clip17, chapter.startFrame, 0, chapter.durationInFrames);
  const b18 = clipRange(clip18, chapter.startFrame, 0, chapter.durationInFrames);

  const anchorCue = cueFrame(clip17, "anchor", 445, chapter.startFrame);
  const decoupleCue = cueFrame(clip17, "decouple", 536, chapter.startFrame);
  const verifiersCue = cueFrame(clip17, "verifiers", 711, chapter.startFrame);
  const breakersCue = cueFrame(clip17, "breakers", 796, chapter.startFrame);
  const keysCue = cueFrame(clip17, "keys", 915, chapter.startFrame);

  const w17 = sceneWindow(frame, b17.start, b17.end);
  const cues = [anchorCue, decoupleCue, verifiersCue, breakersCue, keysCue];
  const railP = progressBetween(frame, anchorCue, keysCue + 30);

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="pop-in" from={anchorCue} volume={0.3} />
      <Sfx name="pop-in" from={decoupleCue} volume={0.3} />
      <Sfx name="pop-in" from={verifiersCue} volume={0.3} />
      <Sfx name="pop-in" from={breakersCue} volume={0.3} />
      <Sfx name="success-ding" from={keysCue} durationInFrames={45} volume={0.32} />

      <SceneBeat window={w17}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 60, top: 20, right: 60 }}>
            <SectionTitle title="The 5-Layer Agent Reliability Blueprint" tone="emerald" align="left" style={{ marginBottom: 0 }} />
          </div>

          {/* vertical rail */}
          <div style={{ position: "absolute", left: 96, top: 240, width: 6, height: 560, borderRadius: 3, backgroundColor: "rgba(255,255,255,0.08)" }}>
            <div
              style={{
                width: "100%",
                height: `${railP * 100}%`,
                borderRadius: 3,
                backgroundColor: TONE_STYLES.emerald.main,
                boxShadow: `0 0 18px ${TONE_STYLES.emerald.glow}`,
              }}
            />
          </div>

          <div style={{ position: "absolute", left: 160, top: 230, right: 60, height: 580 }}>
            {ROWS.map((row, i) => {
              const p = springAt(frame, fps, cues[i]);
              const tone = TONE_STYLES[row.tone];
              return (
                <div
                  key={row.title}
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: i * 116,
                    height: 100,
                    borderRadius: 18,
                    backgroundColor: p > 0.01 ? TOKENS.colors.surface : "rgba(255,255,255,0.02)",
                    border: `2px solid ${p > 0.01 ? tone.border : TOKENS.colors.border}`,
                    padding: "0 28px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 24,
                      opacity: p,
                      transform: `translateX(${interpolate(p, [0, 1], [44, 0])}px)`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 26,
                        fontWeight: 900,
                        color: TOKENS.colors.background,
                        backgroundColor: tone.main,
                        borderRadius: 12,
                        padding: "6px 14px",
                        flexShrink: 0,
                      }}
                    >
                      L{i + 1}
                    </span>
                    <span>
                      <span style={{ display: "block", fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                        {row.title}
                      </span>
                      <span style={{ display: "block", fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                        {row.detail}
                      </span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {railP > 0.85 ? (
            <div
              style={{
                position: "absolute",
                right: 60,
                bottom: 8,
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 36,
                fontWeight: 700,
                color: TONE_STYLES.emerald.main,
              }}
            >
              treat long agents like distributed systems →
            </div>
          ) : null}
        </div>
      </SceneBeat>

      <SceneBeat window={sceneWindow(frame, b18.start, b18.end, { keepAtEnd: true })}>
        <OutroScene
          clip={clip18}
          chapterStartFrame={chapter.startFrame}
          durationInFrames={chapter.durationInFrames}
          startFrame={b18.start}
        />
      </SceneBeat>
    </Stage>
  );
};
