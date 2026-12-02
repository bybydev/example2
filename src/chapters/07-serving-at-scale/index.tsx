import React from "react";
import { ArrowRight, CheckCircle2, Coins, Cpu, Hash, Layers, ShieldAlert, Zap } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Card, MeterBar, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const PHYSICAL_SLOTS: Array<{ id: string; req: string; tone: "cyan" | "emerald" | "amber" }> = [
  { id: "#0", req: "A0", tone: "cyan" },
  { id: "#1", req: "B0", tone: "amber" },
  { id: "#2", req: "A1", tone: "cyan" },
  { id: "#3", req: "C0", tone: "emerald" },
  { id: "#4", req: "C1", tone: "emerald" },
  { id: "#5", req: "D0", tone: "cyan" },
  { id: "#6", req: "B1", tone: "amber" },
  { id: "#7", req: "D1", tone: "cyan" },
];

export const ServingAtScaleChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c18 = clips[0];
  const c19 = clips[1];
  const c20 = clips[2];

  const b18 = clipRange(c18, chapter.startFrame, 0, 1080);
  const b19 = clipRange(c19, chapter.startFrame, b18.end, 460);
  const b20 = clipRange(c20, chapter.startFrame, b19.end, Math.max(240, chapter.durationInFrames - b19.end));

  // Beat 1 (P18 — PagedAttention) Whisper cues
  const contigCue = cueFrame(c18, "contiguous", 220, chapter.startFrame);
  const fragCue = cueFrame(c18, "fragmentation", 470, chapter.startFrame);
  const virtualCue = cueFrame(c18, "virtual", 620, chapter.startFrame);
  const blocksCue = cueFrame(c18, "blocks", 760, chapter.startFrame);
  const multCue = cueFrame(c18, "multiplying", 960, chapter.startFrame);

  // Beat 2 (P19 — ~15s KV Quantization) Whisper cues
  const quantCue = cueFrame(c19, "quantize", 110, chapter.startFrame);
  const precCue = cueFrame(c19, "precision", 220, chapter.startFrame);
  const halfCue = cueFrame(c19, "half", 340, chapter.startFrame);

  // Beat 3 (P20 — Prefix / Prompt Caching) Whisper cues
  const prefixCue = cueFrame(c20, "prefix", 210, chapter.startFrame);
  const hashesCue = cueFrame(c20, "hashes", 620, chapter.startFrame);
  const linksCue = cueFrame(c20, "links", 720, chapter.startFrame);
  const plummetsCue = cueFrame(c20, "plummets", 910, chapter.startFrame);
  const discountsCue = cueFrame(c20, "discounts", 1040, chapter.startFrame);

  const w18 = sceneWindow(frame, b18.start, b18.end);
  const w19 = sceneWindow(frame, b19.start, b19.end);
  const w20 = sceneWindow(frame, b20.start, b20.end, { keepAtEnd: true });

  // Beat 1 state
  const fragLit = frame >= fragCue;
  const pagedLit = frame >= virtualCue;
  const blocksMapped = frame >= blocksCue;
  const batchMultiplied = frame >= multCue;

  // Beat 2 state
  const quantProgress = progressBetween(frame, quantCue, Math.max(quantCue + 30, precCue + 8));
  const halfProgress = progressBetween(frame, precCue, Math.max(precCue + 30, halfCue + 12));
  const memPct = Math.round(interpolate(halfProgress, [0, 1], [100, 50]));

  // Beat 3 state
  const prefixLit = frame >= prefixCue;
  const hashHit = frame >= hashesCue;
  const linksActive = frame >= linksCue;
  const ttftProgress = progressBetween(frame, plummetsCue, plummetsCue + 28);
  const ttftSec = interpolate(ttftProgress, [0, 1], [4.2, 0.2]);
  const discountSpring = springAt(frame, fps, discountsCue);
  const pPacket = pulse(frame, linksCue, 46);

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      {/* Beat 1 SFX */}
      <Sfx name="slide" from={contigCue} durationInFrames={28} volume={0.24} />
      <Sfx name="error-buzz" from={fragCue} durationInFrames={26} volume={0.22} />
      <Sfx name="pop-in" from={virtualCue} volume={0.3} />
      <Sfx name="magnetic-snap" from={blocksCue} volume={0.34} />
      <Sfx name="success-ding" from={multCue} durationInFrames={36} volume={0.28} />

      {/* Beat 2 SFX */}
      <Sfx name="toggle-on" from={quantCue} durationInFrames={34} volume={0.26} />
      <Sfx name="scale-down" from={precCue} durationInFrames={38} volume={0.28} />
      <Sfx name="chime-positive" from={halfCue} durationInFrames={38} volume={0.26} />

      {/* Beat 3 SFX */}
      <Sfx name="pop-in" from={prefixCue} volume={0.3} />
      <Sfx name="ping-radar" from={hashesCue} durationInFrames={36} volume={0.24} />
      <Sfx name="magnetic-snap" from={linksCue} volume={0.34} />
      <Sfx name="scale-down" from={plummetsCue} durationInFrames={36} volume={0.28} />
      <Sfx name="cash-chime" from={discountsCue} durationInFrames={42} volume={0.26} />

      {/* BEAT 1 (P18): Contiguous Fragmentation vs. PagedAttention Virtual Memory Blocks (No SectionTitle) */}
      <SceneBeat window={w18}>
        <div style={{ display: "grid", gridTemplateColumns: "0.95fr 1.15fr", gap: 32, height: "100%", alignItems: "stretch" }}>
          {/* Left: Naive Contiguous Allocation */}
          <Card
            tone={fragLit ? "rose" : "neutral"}
            glow={fragLit && !pagedLit}
            padding={30}
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                  NAIVE SERVING
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700 }}>
                  Contiguous Pre-Allocation
                </div>
              </div>
              <Pill tone="rose" size="sm">
                MAX-LEN SLABS
              </Pill>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20, margin: "18px 0" }}>
              {/* Req A Slab */}
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary, marginBottom: 8 }}>
                  Request A (50 tokens typed · 128K reserved)
                </div>
                <div style={{ display: "flex", height: 74, borderRadius: 14, overflow: "hidden", border: `2px solid ${TONE_STYLES.rose.border}` }}>
                  <div
                    style={{
                      width: "22%",
                      backgroundColor: TONE_STYLES.cyan.bg,
                      borderRight: `2px solid ${TOKENS.colors.accent}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                    }}
                  >
                    USED
                  </div>
                  <div
                    style={{
                      flex: 1,
                      background:
                        "repeating-linear-gradient(135deg, rgba(251,113,133,0.12), rgba(251,113,133,0.12) 12px, rgba(251,113,133,0.03) 12px, rgba(251,113,133,0.03) 24px)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 700,
                      color: TOKENS.colors.accentRose,
                    }}
                  >
                    INTERNAL FRAGMENTATION (RESERVED EMPTY)
                  </div>
                </div>
              </div>

              {/* Req B Slab */}
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary, marginBottom: 8 }}>
                  Request B (Short prompt · giant slab locked)
                </div>
                <div style={{ display: "flex", height: 74, borderRadius: 14, overflow: "hidden", border: `2px solid ${TONE_STYLES.rose.border}` }}>
                  <div
                    style={{
                      width: "16%",
                      backgroundColor: TONE_STYLES.amber.bg,
                      borderRight: `2px solid ${TOKENS.colors.accentWarm}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    USED
                  </div>
                  <div
                    style={{
                      flex: 1,
                      background:
                        "repeating-linear-gradient(135deg, rgba(251,113,133,0.12), rgba(251,113,133,0.12) 12px, rgba(251,113,133,0.03) 12px, rgba(251,113,133,0.03) 24px)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 700,
                      color: TOKENS.colors.accentRose,
                    }}
                  >
                    RESERVED EMPTY VRAM
                  </div>
                </div>
              </div>

              {/* External Fragmentation Gap */}
              <div
                style={{
                  height: 66,
                  borderRadius: 14,
                  border: `2px dashed ${TOKENS.colors.accentRose}`,
                  backgroundColor: "rgba(251,113,133,0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: TOKENS.colors.accentRose,
                }}
              >
                EXTERNAL FRAGMENTATION GAP (TOO SMALL FOR REQ C)
              </div>

              {/* Blocked Req C */}
              <div
                style={{
                  padding: "16px 20px",
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `2px solid ${TOKENS.colors.accentRose}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: fragLit ? 1 : 0.45,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <ShieldAlert size={22} color={TOKENS.colors.accentRose} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                    Request C → BLOCKED / QUEUED
                  </span>
                </div>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                  &gt;50% VRAM wasted
                </span>
              </div>
            </div>

            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary }}>
              Empty reserved space blocks new users from entering the batch.
            </div>
          </Card>

          {/* Right: PagedAttention Virtual Memory Block Table */}
          <Card
            tone={pagedLit ? "emerald" : "neutral"}
            glow={blocksMapped}
            padding={30}
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                  OS VIRTUAL MEMORY FOR LLMs
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 36, fontWeight: 700 }}>
                  PagedAttention
                </div>
              </div>
              <BrandChip name="vllm" label="Pioneered by vLLM" size={24} tone="emerald" />
            </div>

            {/* Logical Blocks -> Block Table -> Non-Contiguous Physical VRAM */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22, margin: "14px 0" }}>
              {/* Logical Requests */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[
                  { req: "Req A (Logical)", blocks: ["A0", "A1"], tone: "cyan" as const, show: true },
                  { req: "Req B (Logical)", blocks: ["B0", "B1"], tone: "amber" as const, show: true },
                  { req: "Req C (Unlocked!)", blocks: ["C0", "C1"], tone: "emerald" as const, show: batchMultiplied },
                  { req: "Req D (Unlocked!)", blocks: ["D0", "D1"], tone: "cyan" as const, show: batchMultiplied },
                ].map((r) => {
                  const t = TONE_STYLES[r.tone];
                  return (
                    <div
                      key={r.req}
                      style={{
                        padding: "14px 16px",
                        borderRadius: 14,
                        backgroundColor: "rgba(255,255,255,0.03)",
                        border: `1.5px solid ${r.show ? t.border : TOKENS.colors.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        opacity: r.show ? 1 : 0.28,
                      }}
                    >
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                        {r.req}
                      </span>
                      <div style={{ display: "flex", gap: 8 }}>
                        {r.blocks.map((b) => (
                          <span
                            key={b}
                            style={{
                              padding: "5px 12px",
                              borderRadius: 8,
                              backgroundColor: t.bg,
                              border: `1.5px solid ${t.main}`,
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 16,
                              fontWeight: 800,
                              color: t.main,
                            }}
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Lightweight Block Table Mapping Bar */}
              <div
                style={{
                  padding: "14px 20px",
                  borderRadius: 14,
                  backgroundColor: blocksMapped ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.04)",
                  border: `2px solid ${blocksMapped ? TOKENS.colors.accentEmerald : TOKENS.colors.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Layers size={22} color={TOKENS.colors.accentEmerald} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                    BLOCK TABLE
                  </span>
                </div>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textPrimary }}>
                  A0→#0 · B0→#1 · A1→#2 · C0→#3 · C1→#4 · D0→#5
                </span>
              </div>

              {/* Physical GPU VRAM Frames (Non-Contiguous, Densely Packed!) */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.textSecondary }}>
                    PHYSICAL GPU VRAM BLOCKS (NON-CONTIGUOUS · ZERO GAPS)
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                    ~96% UTILIZED
                  </span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 10 }}>
                  {PHYSICAL_SLOTS.map((slot, idx) => {
                    const isExtra = slot.req.startsWith("C") || slot.req.startsWith("D");
                    const active = blocksMapped && (!isExtra || batchMultiplied);
                    const t = TONE_STYLES[slot.tone];
                    return (
                      <div
                        key={slot.id}
                        style={{
                          height: 110,
                          borderRadius: 12,
                          backgroundColor: active ? t.bg : "rgba(255,255,255,0.03)",
                          border: `2px solid ${active ? t.main : TOKENS.colors.border}`,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          opacity: active ? 1 : 0.35 + idx * 0.02,
                        }}
                      >
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, color: TOKENS.colors.textMuted }}>
                          {slot.id}
                        </span>
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: active ? t.main : TOKENS.colors.textMuted }}>
                          {slot.req}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
                Near-zero waste → dramatically larger concurrent batches
              </span>
              <Pill tone="emerald" size="md">
                ON-DEMAND ALLOCATION
              </Pill>
            </div>
          </Card>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P19): Compact ~15-Second KV Cache Quantization Strip (No SectionTitle) */}
      <SceneBeat window={w19}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 36, height: "100%", maxWidth: 1480, margin: "0 auto", width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone="emerald" size="lg">
              KV CACHE QUANTIZATION
            </Pill>
            <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 40, fontWeight: 700 }}>
              16-Bit → 8-Bit Precision (FP8 / INT8)
            </span>
          </div>

          {/* Bit-Width Squeeze Visual */}
          <Card tone="emerald" glow={frame >= precCue} padding={36}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 32, alignItems: "center" }}>
              {/* FP16 */}
              <div
                style={{
                  padding: "26px 28px",
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `2px solid ${TONE_STYLES.amber.border}`,
                  opacity: interpolate(quantProgress, [0, 1], [1, 0.55]),
                }}
              >
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accentWarm, marginBottom: 14 }}>
                  BEFORE · FP16 (2 BYTES / VALUE)
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div style={{ height: 68, borderRadius: 12, backgroundColor: "rgba(245,158,11,0.22)", border: `2px solid ${TOKENS.colors.accentWarm}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800 }}>
                    16-bit K
                  </div>
                  <div style={{ height: 68, borderRadius: 12, backgroundColor: "rgba(245,158,11,0.22)", border: `2px solid ${TOKENS.colors.accentWarm}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800 }}>
                    16-bit V
                  </div>
                </div>
              </div>

              <ArrowRight size={44} color={TOKENS.colors.accentEmerald} />

              {/* FP8 / INT8 */}
              <div
                style={{
                  padding: "26px 28px",
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2.5px solid ${TOKENS.colors.accentEmerald}`,
                  boxShadow: frame >= precCue ? `0 0 30px ${TONE_STYLES.emerald.glow}` : "none",
                }}
              >
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accentEmerald, marginBottom: 14 }}>
                  AFTER · FP8 / INT8 (1 BYTE / VALUE)
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, maxWidth: "62%" }}>
                  <div style={{ height: 68, borderRadius: 12, backgroundColor: "rgba(52,211,153,0.28)", border: `2px solid ${TOKENS.colors.accentEmerald}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800 }}>
                    8b K
                  </div>
                  <div style={{ height: 68, borderRadius: 12, backgroundColor: "rgba(52,211,153,0.28)", border: `2px solid ${TOKENS.colors.accentEmerald}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800 }}>
                    8b V
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Dual 50% Halving Meters */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
            <Card tone="emerald" padding={28}>
              <MeterBar
                label="Remaining KV VRAM Capacity"
                percent={memPct}
                tone="emerald"
                valueLabel={memPct <= 55 ? "50% (−2× VRAM)" : `${memPct}%`}
                height={32}
              />
            </Card>
            <Card tone="cyan" padding={28}>
              <MeterBar
                label="Decode HBM Bandwidth Read / Token"
                percent={memPct}
                tone="cyan"
                valueLabel={memPct <= 55 ? "50% (2× Bandwidth)" : `${memPct}%`}
                height={32}
              />
            </Card>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3 (P20): Shared Prefix Tree & Instant TTFT Reuse / Prompt Caching (No SectionTitle, keepAtEnd) */}
      <SceneBeat window={w20}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
          {/* Top Header with Subtle Visual Provider Chips */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Pill tone="emerald" size="lg">
                PREFIX CACHING · PROMPT CACHING
              </Pill>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                Compute Shared Opening Once. Reuse Across Requests.
              </span>
            </div>
            <div style={{ display: "flex", gap: 10, opacity: prefixLit ? 1 : 0.45 }}>
              <BrandChip name="anthropic" size={20} tone="neutral" />
              <BrandChip name="openai" size={20} tone="neutral" />
              <BrandChip name="vllm" size={20} tone="emerald" />
            </div>
          </div>

          {/* Center Shared Prefix Tree SVG + Cards */}
          <div style={{ position: "relative", height: 560, width: "100%" }}>
            {/* Tree Links SVG */}
            <svg
              width={1760}
              height={560}
              viewBox="0 0 1760 560"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
            >
              {/* Trunk to 3 branching requests */}
              <SvgLink x1={960} y1={260} x2={1210} y2={105} tone="emerald" strokeWidth={4} arrow opacity={linksActive ? 1 : 0.3} />
              <SvgLink x1={960} y1={260} x2={1210} y2={265} tone="emerald" strokeWidth={4} arrow opacity={linksActive ? 1 : 0.3} />
              <SvgLink x1={960} y1={260} x2={1210} y2={425} tone="emerald" strokeWidth={4} arrow opacity={linksActive ? 1 : 0.3} />

              {linksActive ? (
                <>
                  <SvgPacket x1={960} y1={260} x2={1210} y2={105} progress={pPacket} tone="emerald" />
                  <SvgPacket x1={960} y1={260} x2={1210} y2={265} progress={pPacket} tone="emerald" />
                  <SvgPacket x1={960} y1={260} x2={1210} y2={425} progress={pPacket} tone="emerald" />
                </>
              ) : null}
            </svg>

            {/* Left Trunk: Shared Warm Prefix KV Blocks */}
            <Card
              tone={hashHit ? "emerald" : "cyan"}
              glow={hashHit}
              padding={30}
              style={{
                position: "absolute",
                left: 0,
                top: 90,
                width: 960,
                height: 345,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Hash size={24} color={TOKENS.colors.accentEmerald} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                    SHARED PREFIX KV BLOCKS (WARM IN VRAM)
                  </span>
                </div>
                <Pill tone={hashHit ? "emerald" : "neutral"} size="md">
                  {hashHit ? "BLOCK HASH HIT ✓" : "HASH LOOKUP"}
                </Pill>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
                {[
                  { title: "System Prompt", sub: "Hash #8a2f · 2K tok" },
                  { title: "Tool Schemas", sub: "Hash #4c91 · 8K tok" },
                  { title: "Repo / Docs", sub: "Hash #e7b3 · 40K tok" },
                ].map((blk) => (
                  <div
                    key={blk.title}
                    style={{
                      padding: "22px 18px",
                      borderRadius: 16,
                      backgroundColor: hashHit ? TONE_STYLES.emerald.bg : TONE_STYLES.cyan.bg,
                      border: `2px solid ${hashHit ? TOKENS.colors.accentEmerald : TOKENS.colors.accent}`,
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 24, fontWeight: 700 }}>
                        {blk.title}
                      </span>
                      {hashHit ? <CheckCircle2 size={20} color={TOKENS.colors.accentEmerald} /> : null}
                    </div>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                      {blk.sub}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                  50,000 opening tokens computed ONCE — zero duplicate prefill
                </span>
                <Pill tone="neutral" size="sm">
                  <span style={{ textDecoration: linksActive ? "line-through" : "none", opacity: linksActive ? 0.65 : 1 }}>
                    RE-RUN PREFILL
                  </span>
                </Pill>
              </div>
            </Card>

            {/* Right: 3 Branching Live Requests Reusing the Exact Same Blocks */}
            <div style={{ position: "absolute", right: 0, top: 34, width: 540, display: "flex", flexDirection: "column", gap: 22 }}>
              {[
                { title: "Turn 4 Follow-Up", sub: "Multi-turn chat · skips 50K prefill", tone: "cyan" as const },
                { title: "Coding Agent Loop", sub: "Back-to-back tool calls stay warm", tone: "emerald" as const },
                { title: "Concurrent User C", sub: "Shares same repo prefix blocks", tone: "amber" as const },
              ].map((req) => (
                <Card
                  key={req.title}
                  tone={linksActive ? req.tone : "neutral"}
                  glow={linksActive}
                  padding={22}
                  style={{ height: 146, display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 700 }}>
                      {req.title}
                    </span>
                    <Pill tone="emerald" size="sm">
                      CACHE HIT
                    </Pill>
                  </div>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                    {req.sub}
                  </span>
                </Card>
              ))}
            </div>
          </div>

          {/* Bottom 3-Metric Payoff Strip */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.35fr", gap: 24 }}>
            <Card tone="emerald" padding={24} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Cpu size={26} color={TOKENS.colors.accentEmerald} />
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                  PREFILL COMPUTE
                </span>
              </div>
              <Pill tone="emerald" size="lg">
                SKIPPED
              </Pill>
            </Card>

            <Card tone="cyan" glow={ttftProgress > 0.3} padding={24} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Zap size={26} color={TOKENS.colors.accent} />
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                  TIME TO FIRST TOKEN
                </span>
              </div>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 38, fontWeight: 800, color: TOKENS.colors.accent, fontVariantNumeric: "tabular-nums" }}>
                {ttftSec.toFixed(1)}s
              </span>
            </Card>

            <Card
              tone={frame >= discountsCue ? "emerald" : "neutral"}
              glow={frame >= discountsCue}
              padding={24}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `scale(${interpolate(discountSpring, [0, 1], [0.97, 1.02])})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Coins size={28} color={TOKENS.colors.accentEmerald} />
                <div>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                    PRODUCTION PAYOFF
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 700 }}>
                    Steep API Discounts on Cached Tokens
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
