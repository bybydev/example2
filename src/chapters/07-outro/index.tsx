import React from "react";
import { CircleCheck, Clock, ShieldCheck } from "lucide-react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  fadeIn,
  sceneWindow,
  slideUpStyle,
} from "../../ui/motion";
import { OutroScene } from "../../ui/OutroScene";
import { SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Paragraph 20 — 3-Point Visual Synthesis Recap
  const clip20 = clips[0];
  const b20 = clipRange(clip20, chapter.startFrame, 0, 860);
  const c20Coll = cueFrame(clip20, "collapse", Math.round(b20.duration * 0.14), chapter.startFrame);
  const c20Comp = cueFrame(clip20, "compressed", Math.round(b20.duration * 0.40), chapter.startFrame);
  const c20Adap = cueFrame(clip20, "adapt", Math.round(b20.duration * 0.72), chapter.startFrame);
  const c20Wake = cueFrame(clip20, "wake", Math.round(b20.duration * 0.88), chapter.startFrame);
  const w20 = sceneWindow(frame, b20.start, b20.end);

  // Paragraph 21 — Spokio Studio OutroScene (handles keepAtEnd & YouTube end-screen safe zone)
  const clip21 = clips[1];
  const b21 = clipRange(clip21, chapter.startFrame, b20.end, Math.max(240, chapter.durationInFrames - b20.end));
  const w21 = sceneWindow(frame, b21.start, b21.end, { fadeInFrames: 1, keepAtEnd: true });

  const takeaways = [
    {
      num: "01",
      icon: CircleCheck,
      title: "No Overnight Collapse Today",
      detail: "RSA wasn't broken, and Anthropic's structured-lattice quantum attack stays strictly in the galactic chalkboard zone.",
      tone: "emerald" as const,
      cue: c20Coll,
    },
    {
      num: "02",
      icon: Clock,
      title: "AI Compressed the Math Clock",
      detail: "Frontier reasoning + Lean 4 proved cryptanalytic surprises can happen fast — retiring legacy RSA & ECC cannot wait.",
      tone: "amber" as const,
      cue: c20Comp,
    },
    {
      num: "03",
      icon: ShieldCheck,
      title: "Hybrid PQC + Crypto-Agility Wins",
      detail: "Dual-lock TLS, hash/code non-lattice backups (SLH-DSA & HQC), and modular software keep the internet resilient.",
      tone: "cyan" as const,
      cue: c20Adap,
    },
  ];

  return (
    <Stage chapterIndex="07" chapterTitle="Recap & Outro" tone="emerald">
      {/* Beat 20 SFX */}
      <Sfx name="pop-in" from={c20Coll} volume={0.26} />
      <Sfx name="pop-in" from={c20Comp} volume={0.26} />
      <Sfx name="pop-in" from={c20Adap} volume={0.26} />
      <Sfx name="chime-positive" from={c20Wake} durationInFrames={42} volume={0.26} />

      {/* BEAT 20 — 3-Point Synthesis Recap (Open Canvas, Spacious Rows) */}
      <SceneBeat window={w20}>
        <SectionTitle
          title="The Real Story Behind the Headlines"
          tone="cyan"
          style={{ marginBottom: 42 }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
          {takeaways.map((item, idx) => {
            const active = frame >= item.cue;
            const t = TONE_STYLES[item.tone];
            const Icon = item.icon;

            return (
              <div key={item.num} style={slideUpStyle(frame, fps, b20.start + idx * 6, 16)}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 28,
                    padding: "24px 30px",
                    borderRadius: 22,
                    backgroundColor: active ? t.bg : "rgba(255,255,255,0.03)",
                    borderLeft: `6px solid ${active ? t.main : TOKENS.colors.border}`,
                    borderTop: `1px solid ${active ? t.border : TOKENS.colors.border}`,
                    borderRight: `1px solid ${active ? t.border : TOKENS.colors.border}`,
                    borderBottom: `1px solid ${active ? t.border : TOKENS.colors.border}`,
                    opacity: active ? 1 : 0.34,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 18,
                      backgroundColor: TOKENS.colors.surface,
                      border: `2px solid ${active ? t.main : TOKENS.colors.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={34} color={active ? t.main : TOKENS.colors.textMuted} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 34,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                        marginBottom: 4,
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontSize: 22,
                        lineHeight: 1.4,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      {item.detail}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 40,
            textAlign: "center",
            fontFamily: TOKENS.fonts.handwritten,
            fontSize: 44,
            fontWeight: 700,
            color: TOKENS.colors.accentWarm,
            opacity: fadeIn(frame, c20Wake, 14),
          }}
        >
          False alarm today — real wake-up call for the decade.
        </div>
      </SceneBeat>

      {/* BEAT 21 — Spokio Studio OutroScene (reserves right-side YouTube end-screen safe zone) */}
      <div style={{ position: "absolute", inset: 0, opacity: w21.opacity }}>
        <OutroScene
          clip={clip21}
          chapterStartFrame={chapter.startFrame}
          durationInFrames={b21.duration}
          likeWord="like"
          subscribeWord="subscribe"
          commentWord="comment"
          signoffWord="next"
          headline="Thanks for watching!"
          signoff="See you in the next one."
        />
      </div>
    </Stage>
  );
};
