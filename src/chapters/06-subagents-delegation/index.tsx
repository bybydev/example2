import React from "react";
import { AlertTriangle, CheckCircle2, FileSearch, ShieldCheck, Terminal } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import type { ChapterComponentProps } from "../index";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { NodeBox, SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { MeterBar, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const NOISE_BLOCKS = [
  { label: "grep auth #1", w: 11, tone: "amber" as const },
  { label: "dead-end file", w: 12, tone: "rose" as const },
  { label: "40-file scan", w: 14, tone: "amber" as const },
  { label: "unrelated logs", w: 15, tone: "rose" as const },
  { label: "stale grep #9", w: 11, tone: "amber" as const },
  { label: "noise dump", w: 12, tone: "rose" as const },
];

export const SubagentsDelegationChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c18 = clips[0];
  const c19 = clips[1];
  const c20 = clips[2];

  const b18 = clipRange(c18, chapter.startFrame, 0, 860);
  const b19 = clipRange(c19, chapter.startFrame, b18.end, 860);
  const b20 = clipRange(c20, chapter.startFrame, b19.end, 880);

  const w18 = sceneWindow(frame, b18.start, b18.end);
  const w19 = sceneWindow(frame, b19.start, b19.end);
  const w20 = sceneWindow(frame, b20.start, b20.end, { keepAtEnd: true });

  // Beat 18 cues
  const b18Ceiling = cueFrame(c18, "ceiling", 120, chapter.startFrame);
  const b18Auth = cueFrame(c18, "authentication", 260, chapter.startFrame);
  const b18Unrelated = cueFrame(c18, "unrelated", 490, chapter.startFrame);
  const b18Distracting = cueFrame(c18, "distracting", 720, chapter.startFrame);

  // Beat 19 cues
  const b19Isolation = cueFrame(c19, "isolation", 90, chapter.startFrame);
  const b19Spawns = cueFrame(c19, "spawns", 260, chapter.startFrame);
  const b19Parallel = cueFrame(c19, "parallel", 520, chapter.startFrame);
  const b19Bubble = cueFrame(c19, "bubble", 670, chapter.startFrame);
  const b19Pollution = cueFrame(c19, "pollution", 790, chapter.startFrame);

  // Beat 20 cues
  const b20Upstream = cueFrame(c20, "upstream", 140, chapter.startFrame);
  const b20Handoff = cueFrame(c20, "handoff", 240, chapter.startFrame);
  const b20Synthesize = cueFrame(c20, "synthesize", 420, chapter.startFrame);
  const b20Latency = cueFrame(c20, "latency", 590, chapter.startFrame);
  const b20Coupled = cueFrame(c20, "coupled", 740, chapter.startFrame);

  // Beat 18 animations
  const noiseP = progressBetween(frame, b18Unrelated - 20, b18Distracting + 10);
  const squeezeAlert = fadeIn(frame, b18Distracting, 12);

  // Beat 19 animations
  const branchDraw = progressBetween(frame, b19Spawns, b19Spawns + 30);
  const workerPop = springAt(frame, fps, b19Parallel - 18, { damping: 16, stiffness: 130 });
  const bubbleFill = progressBetween(frame, b19Bubble, b19Pollution);

  // Beat 20 animations
  const handoffPkt = progressBetween(frame, b20Handoff, b20Synthesize);
  const synthLit = frame >= b20Synthesize;
  const tradeoffPop = springAt(frame, fps, b20Latency, { damping: 16, stiffness: 130 });

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 18 SFX */}
      <Sfx name="slide" from={b18Ceiling} durationInFrames={26} volume={0.22} />
      <Sfx name="pop-in" from={b18Auth} volume={0.24} />
      <Sfx name="typing-loop" from={b18Unrelated} durationInFrames={40} volume={0.14} />
      <Sfx name="thud-low" from={b18Distracting} volume={0.28} />

      {/* Beat 19 SFX */}
      <Sfx name="whoosh-soft" from={b19Isolation} durationInFrames={32} volume={0.22} />
      <Sfx name="magnetic-snap" from={b19Spawns} volume={0.28} />
      <Sfx name="pop-in" from={b19Parallel} volume={0.26} />
      <Sfx name="data-blip" from={b19Bubble} volume={0.26} />
      <Sfx name="chime-positive" from={b19Pollution} durationInFrames={40} volume={0.26} />

      {/* Beat 20 SFX */}
      <Sfx name="swish" from={b20Upstream} volume={0.26} />
      <Sfx name="data-blip" from={b20Handoff} volume={0.28} />
      <Sfx name="success-ding" from={b20Synthesize} durationInFrames={36} volume={0.28} />
      <Sfx name="click-subtle" from={b20Latency} volume={0.24} />
      <Sfx name="error-buzz" from={b20Coupled} volume={0.2} />

      {/* BEAT 18: Why One Giant Thread Collapses (Full-Canvas Polluted Timeline — No SectionTitle) */}
      <SceneBeat window={w18}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 44,
            justifyContent: "center",
            height: 820,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 700 }}>
              Single Monolithic Conversation Thread
            </div>
            <Pill tone={squeezeAlert > 0.3 ? "rose" : "amber"} size="md">
              {squeezeAlert > 0.3 ? "CONTEXT POLLUTED · 89% NOISE" : "TRACING 40 FILES..."}
            </Pill>
          </div>

          {/* Giant Single Horizontal Thread Bar */}
          <div
            style={{
              width: "100%",
              height: 220,
              borderRadius: 26,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `2.5px solid ${
                squeezeAlert > 0.3 ? TOKENS.colors.accentRose : TOKENS.colors.borderStrong
              }`,
              padding: 16,
              display: "flex",
              gap: 10,
              overflow: "hidden",
              boxShadow:
                squeezeAlert > 0.3 ? `0 0 40px ${TOKENS.colors.accentRoseGlow}` : "none",
            }}
          >
            {/* Task Goal */}
            <div
              style={{
                width: "12%",
                height: "100%",
                borderRadius: 16,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `2px solid ${TOKENS.colors.accent}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 10,
                textAlign: "center",
              }}
            >
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accent }}>
                GOAL
              </span>
              <span style={{ fontSize: 14, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                Auth bug fix
              </span>
            </div>

            {/* Swelling Exploration Noise Blocks */}
            {NOISE_BLOCKS.map((blk, idx) => {
              const showP = Math.max(0, Math.min(1, noiseP * NOISE_BLOCKS.length - idx));
              const wPct = interpolate(showP, [0, 1], [1.5, blk.w]);
              const t = TONE_STYLES[blk.tone];
              return (
                <div
                  key={blk.label}
                  style={{
                    width: `${wPct}%`,
                    height: "100%",
                    borderRadius: 14,
                    backgroundColor: t.bg,
                    border: `1.5px solid ${t.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 6px",
                    overflow: "hidden",
                    opacity: showP > 0.05 ? 1 : 0.15,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: t.main,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {blk.label}
                  </span>
                </div>
              );
            })}

            {/* Cramped Actual Refactor Block */}
            <div
              style={{
                flex: 1,
                minWidth: 150,
                height: "100%",
                borderRadius: 16,
                backgroundColor: "rgba(52, 211, 153, 0.1)",
                border: `2px dashed ${
                  squeezeAlert > 0.3 ? TOKENS.colors.accentRose : TOKENS.colors.accentEmerald
                }`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: 8,
              }}
            >
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                ACTUAL FIX
              </span>
              <span style={{ fontSize: 13, color: TOKENS.colors.accentRose, marginTop: 4 }}>
                Squeezed out
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              opacity: squeezeAlert,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 44,
                color: TOKENS.colors.accentRose,
              }}
            >
              Exploration clutter stays in the thread and distracts implementation
            </span>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 19: Forked Context Windows & Focused Workers (Full-Canvas Tree — No SectionTitle) */}
      <SceneBeat window={w19}>
        <div style={{ position: "relative", width: 1760, height: 860 }}>
          <svg
            width={1760}
            height={860}
            viewBox="0 0 1760 860"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <SvgLink x1={880} y1={245} x2={310} y2={425} progress={branchDraw} tone="cyan" strokeWidth={3.5} arrow />
            <SvgLink x1={880} y1={245} x2={880} y2={425} progress={branchDraw} tone="amber" strokeWidth={3.5} arrow />
            <SvgLink x1={880} y1={245} x2={1450} y2={425} progress={branchDraw} tone="emerald" strokeWidth={3.5} arrow />
          </svg>

          {/* Top: Clean Coordinator Agent */}
          <div
            style={{
              position: "absolute",
              left: 880 - 300,
              top: 32,
              width: 600,
              padding: "24px 30px",
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${
                frame >= b19Pollution ? TOKENS.colors.accentEmerald : TOKENS.colors.accent
              }`,
              boxShadow: `0 0 36px ${
                frame >= b19Pollution ? TOKENS.colors.accentEmeraldGlow : TOKENS.colors.accentGlow
              }`,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, color: TOKENS.colors.accent }}>
                  PARENT HARNESS
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                  Coordinator Agent
                </div>
              </div>
              <Pill tone="emerald" size="sm">
                CLEAN THREAD
              </Pill>
            </div>
            <MeterBar
              label="Parent Context Window"
              percent={18}
              tone="cyan"
              valueLabel="18% · UNTOUCHED"
              height={18}
            />
          </div>

          {/* 3 Isolated Worker Bubbles */}
          {[
            {
              left: 60,
              title: "Code Explorer",
              scope: "Read-Only Search Tools",
              tone: "cyan" as const,
              pct: Math.round(18 + bubbleFill * 62),
              icon: FileSearch,
              note: "Absorbs 40-file grep noise locally",
            },
            {
              left: 630,
              title: "Build Debugger",
              scope: "Sandboxed Test Runner",
              tone: "amber" as const,
              pct: Math.round(14 + bubbleFill * 54),
              icon: Terminal,
              note: "Isolates stack traces & retries",
            },
            {
              left: 1200,
              title: "Security Auditor",
              scope: "Diff & Policy Inspector",
              tone: "emerald" as const,
              pct: Math.round(12 + bubbleFill * 44),
              icon: ShieldCheck,
              note: "Checks auth edge cases in parallel",
            },
          ].map((w) => {
            const Icon = w.icon;
            const t = TONE_STYLES[w.tone];
            return (
              <div
                key={w.title}
                style={{
                  position: "absolute",
                  left: w.left,
                  top: 438,
                  width: 500,
                  padding: "26px 28px",
                  borderRadius: 26,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px dashed ${t.border}`,
                  opacity: Math.max(0.2, workerPop),
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Icon size={26} color={t.main} />
                    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 27, fontWeight: 700 }}>
                      {w.title}
                    </span>
                  </div>
                  <Pill tone={w.tone} size="sm">
                    FRESH CTX
                  </Pill>
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: t.main }}>
                  {w.scope}
                </div>
                <MeterBar
                  label="Isolated Worker Context"
                  percent={w.pct}
                  tone={w.pct > 65 ? "amber" : w.tone}
                  valueLabel={`${w.pct}%`}
                  height={16}
                />
                <div style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>{w.note}</div>
              </div>
            );
          })}
        </div>
      </SceneBeat>

      {/* BEAT 20: Clean Handoffs & Delegation Trade-Offs (Full-Canvas Synthesis, keepAtEnd) */}
      <SceneBeat window={w20}>
        <div style={{ position: "relative", width: 1760, height: 860 }}>
          <svg
            width={1760}
            height={610}
            viewBox="0 0 1760 610"
            style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
          >
            {/* Return arrows: Workers -> Parent */}
            <SvgLink x1={310} y1={430} x2={820} y2={215} progress={1} tone="emerald" strokeWidth={3.5} arrow />
            <SvgLink x1={880} y1={430} x2={880} y2={215} progress={1} tone="emerald" strokeWidth={3.5} arrow />
            <SvgLink x1={1450} y1={430} x2={940} y2={215} progress={1} tone="emerald" strokeWidth={3.5} arrow />

            <SvgPacket x1={310} y1={430} x2={820} y2={215} progress={handoffPkt} tone="emerald" label="450 tok" />
            <SvgPacket x1={880} y1={430} x2={880} y2={215} progress={handoffPkt} tone="emerald" label="tested diff" />
            <SvgPacket x1={1450} y1={430} x2={940} y2={215} progress={handoffPkt} tone="emerald" label="audit ✓" />
          </svg>

          {/* Top: Parent Synthesizing */}
          <div style={{ position: "absolute", left: 880 - 320, top: 28, width: 640 }}>
            <NodeBox
              tag={synthLit ? "CLEAN SYNTHESIS COMPLETE" : "COORDINATOR RECEIVING HANDOFFS"}
              title={synthLit ? "Clean Middleware Patch Ready ✓" : "Waiting for Verified Summaries"}
              subtitle="Only concise findings, exact file paths, and tested diffs enter parent context"
              tone={synthLit ? "emerald" : "cyan"}
              glow={synthLit}
            />
          </div>

          {/* Middle: 3 Dimmed Raw Worker Transcripts */}
          {[
            { left: 95, name: "Explorer", raw: "42k raw discarded", summary: "→ auth.ts:84 root cause" },
            { left: 665, name: "Debugger", raw: "31k logs discarded", summary: "→ repro test passes" },
            { left: 1235, name: "Auditor", raw: "19k scan discarded", summary: "→ 0 auth bypasses" },
          ].map((item) => (
            <div
              key={item.name}
              style={{
                position: "absolute",
                left: item.left,
                top: 435,
                width: 430,
                padding: "18px 22px",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 22, fontWeight: 700 }}>{item.name}</span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, color: TOKENS.colors.textMuted, textDecoration: "line-through" }}>
                  {item.raw}
                </span>
              </div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.accentEmerald, marginTop: 8 }}>
                {item.summary}
              </div>
            </div>
          ))}

          {/* Bottom: Delegation Trade-Off Strip */}
          <div
            style={{
              position: "absolute",
              left: 40,
              right: 40,
              bottom: 18,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 32,
              opacity: Math.max(0.2, tradeoffPop),
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "20px 26px",
                borderRadius: 18,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              }}
            >
              <CheckCircle2 size={30} color={TOKENS.colors.accentEmerald} />
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                  FAN OUT FOR INDEPENDENT WORK
                </div>
                <div style={{ fontSize: 19, color: TOKENS.colors.textPrimary, marginTop: 3 }}>
                  Parallel codebase search, audits, and isolated verification
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "20px 26px",
                borderRadius: 18,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
              }}
            >
              <AlertTriangle size={30} color={TOKENS.colors.accentWarm} />
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                  KEEP TIGHTLY COUPLED EDITS TOGETHER
                </div>
                <div style={{ fontSize: 19, color: TOKENS.colors.textPrimary, marginTop: 3 }}>
                  Avoid extra latency, duplicated prefixes, and merge collisions
                </div>
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
