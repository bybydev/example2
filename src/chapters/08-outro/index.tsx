import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
import { Sfx } from "../../lib/audio";
import { TOKENS } from "../../theme/tokens";
import { CheckRow } from "../../ui/diagrams";
import { clipRange, cueFrame, fadeIn, sceneWindow, springAt } from "../../ui/motion";
import { OutroScene } from "../../ui/OutroScene";
import { SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const TAKEAWAYS = [
  {
    num: "01",
    label: "Asymmetric Quantum Threat",
    detail: "Shor's algorithm breaks RSA & ECC; AES-256 and SHA-256 survive Grover's square-root dent.",
    status: "PUBLIC-KEY PRIORITY",
    tone: "rose" as const,
  },
  {
    num: "02",
    label: "A Multi-Family Portfolio, Not One Winner",
    detail: "Lattices bring daily speed, error-correcting codes back up key exchange, and hash trees fortify signatures.",
    status: "3 INDEPENDENT FAMILIES",
    tone: "cyan" as const,
  },
  {
    num: "03",
    label: "Hybrid Mode & Diversity Guard Today",
    detail: "SIKE proved young math can surprise us — hybrid handshakes (X25519 + ML-KEM) protect traffic right now.",
    status: "ALREADY SHIPPING",
    tone: "emerald" as const,
  },
];

export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = chapter.startFrame;

  const [p24, p25] = clips;
  const r24 = clipRange(p24, c0, 0, 920);
  const r25 = clipRange(p25, c0, r24.end, Math.max(240, chapter.durationInFrames - r24.end));

  const firstCue = cueFrame(p24, "First", 90, c0);
  const secondCue = cueFrame(p24, "Second", 360, c0);
  const thirdCue = cueFrame(p24, "Third", 630, c0);
  const diversityCue = cueFrame(p24, "diversity", 760, c0);

  const win24 = sceneWindow(frame, r24.start, r24.end);
  const win25 = sceneWindow(frame, r25.start, r25.end, { keepAtEnd: true });
  const cues = [firstCue, secondCue, thirdCue];
  const divGlow = fadeIn(frame, diversityCue, 16);

  return (
    <Stage chapterIndex="08" chapterTitle={chapter.title} tone="emerald">
      {/* Beat 24 Recap SFX */}
      <Sfx name="pop-in" from={firstCue} volume={0.3} />
      <Sfx name="pop-in" from={secondCue} volume={0.3} />
      <Sfx name="success-ding" from={thirdCue} durationInFrames={32} volume={0.3} />
      <Sfx name="chime-positive" from={diversityCue} durationInFrames={38} volume={0.28} />

      {/* BEAT 24 (P24): Three-Pillar Recap Checklist */}
      <SceneBeat window={win24}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "center",
            gap: 36,
          }}
        >
          <SectionTitle title="Three Takeaways to Keep" tone="emerald" />

          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            {TAKEAWAYS.map((item, idx) => {
              const active = frame >= cues[idx];
              const s = springAt(frame, fps, cues[idx]);
              return (
                <div
                  key={item.num}
                  style={{
                    opacity: active ? 0.55 + s * 0.45 : 0.34,
                    transform: active ? `scale(${0.99 + s * 0.01})` : "scale(0.99)",
                  }}
                >
                  <CheckRow
                    icon={active ? "✓" : item.num}
                    label={item.label}
                    detail={item.detail}
                    status={item.status}
                    tone={item.tone}
                    active={active}
                    style={{
                      padding: "28px 34px",
                      borderRadius: 22,
                      boxShadow:
                        divGlow > 0.2
                          ? `0 0 ${Math.round(divGlow * 28)}px ${TOKENS.colors.accentEmeraldGlow}`
                          : "none",
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 25 (P25): Reusable Spokio Studio Outro (keeps right-side YouTube end-screen clear) */}
      {win25.visible ? (
        <OutroScene
          clip={p25}
          chapterStartFrame={c0}
          durationInFrames={r25.duration}
          likeWord="like"
          subscribeWord="subscribe"
          commentWord="comment"
          signoffWord="next"
          headline="Thanks for watching!"
          signoff="See you in the next one!"
        />
      ) : null}
    </Stage>
  );
};
