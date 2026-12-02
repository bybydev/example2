import React from "react";
import { AlertOctagon, Cpu, HardDrive, Lock, Server, Users } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { AnimatedNumber, Card, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const FORMULA_FACTORS: Array<{
  value: string;
  label: string;
  sub: string;
  tone: "cyan" | "amber" | "emerald";
}> = [
  { value: "2", label: "K & V", sub: "Two tensors", tone: "cyan" },
  { value: "80", label: "Layers", sub: "70B-class depth", tone: "cyan" },
  { value: "64", label: "KV Heads", sub: "Standard MHA", tone: "amber" },
  { value: "128", label: "Head Dim", sub: "Vector width", tone: "cyan" },
  { value: "2 B", label: "FP16", sub: "16-bit float", tone: "emerald" },
];

export const MemoryWallChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c12 = clips[0];
  const c13 = clips[1];
  const c14 = clips[2];

  const b12 = clipRange(c12, chapter.startFrame, 0, 900);
  const b13 = clipRange(c13, chapter.startFrame, b12.end, 940);
  const b14 = clipRange(c14, chapter.startFrame, b13.end, Math.max(240, chapter.durationInFrames - b13.end));

  // Beat 1 (P12) Whisper cues
  const tensorsCue = cueFrame(c12, "tensors", 350, chapter.startFrame);
  const eightyCue = cueFrame(c12, "eighty", 430, chapter.startFrame);
  const headsCue = cueFrame(c12, "heads", 510, chapter.startFrame);
  const bytesCue = cueFrame(c12, "bytes", 660, chapter.startFrame);
  const megabytesCue = cueFrame(c12, "megabytes", 820, chapter.startFrame);

  // Beat 2 (P13) Whisper cues
  const stretchCue = cueFrame(c13, "stretch", 120, chapter.startFrame);
  const explodesCue = cueFrame(c13, "explodes", 350, chapter.startFrame);
  const compareCue = cueFrame(c13, "compare", 550, chapter.startFrame);
  const twiceCue = cueFrame(c13, "twice", 800, chapter.startFrame);

  // Beat 3 (P14) Whisper cues
  const batchingCue = cueFrame(c14, "batching", 130, chapter.startFrame);
  const privateCue = cueFrame(c14, "private", 410, chapter.startFrame);
  const terabytesCue = cueFrame(c14, "terabytes", 620, chapter.startFrame);
  const crashCue = cueFrame(c14, "crash", 790, chapter.startFrame);

  const w12 = sceneWindow(frame, b12.start, b12.end);
  const w13 = sceneWindow(frame, b13.start, b13.end);
  const w14 = sceneWindow(frame, b14.start, b14.end, { keepAtEnd: true });

  // Beat 1 state
  const factorCues = [tensorsCue, eightyCue, headsCue, bytesCue - 20, bytesCue];
  const resultSpring = springAt(frame, fps, megabytesCue);

  // Beat 2 state
  const barGrow = progressBetween(frame, stretchCue, Math.max(stretchCue + 40, explodesCue + 12));
  const kvGb = interpolate(barGrow, [0, 1], [10, 320]);
  const kvPct = interpolate(barGrow, [0, 1], [3.2, 100]);
  const compareFade = fadeIn(frame, compareCue, 14);
  const twiceSpring = springAt(frame, fps, twiceCue);

  // Beat 3 state
  const batchProgress = progressBetween(frame, batchingCue, Math.max(batchingCue + 45, privateCue));
  const tbProgress = progressBetween(frame, terabytesCue - 15, Math.max(terabytesCue + 30, crashCue));
  const crashed = frame >= crashCue;
  const visibleUsers = Math.round(
    interpolate(batchProgress, [0, 1], [1, 8]) + interpolate(tbProgress, [0, 1], [0, 24])
  );

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="rose">
      {/* Beat 1 SFX */}
      <Sfx name="tick-digital" from={tensorsCue} volume={0.32} />
      <Sfx name="tick-digital" from={eightyCue} volume={0.32} />
      <Sfx name="tick-digital" from={headsCue} volume={0.34} />
      <Sfx name="tick-digital" from={bytesCue} volume={0.32} />
      <Sfx name="magnetic-snap" from={megabytesCue} volume={0.34} />
      <Sfx name="pop-in" from={megabytesCue + 4} volume={0.28} />

      {/* Beat 2 SFX */}
      <Sfx name="riser-short" from={stretchCue} durationInFrames={55} volume={0.2} />
      <Sfx name="bass-drop" from={explodesCue} durationInFrames={45} volume={0.26} />
      <Sfx name="click-subtle" from={compareCue} volume={0.26} />
      <Sfx name="thud-low" from={twiceCue} volume={0.36} />

      {/* Beat 3 SFX */}
      <Sfx name="pop-in" from={batchingCue} volume={0.3} />
      <Sfx name="click-subtle" from={privateCue} volume={0.28} />
      <Sfx name="scale-up" from={terabytesCue} durationInFrames={42} volume={0.28} />
      <Sfx name="error-buzz" from={crashCue} durationInFrames={28} volume={0.26} />
      <Sfx name="glitch-short" from={crashCue + 3} volume={0.26} />

      {/* BEAT 1 (P12): Exact Per-Token KV Formula on 70B-Class MHA (No SectionTitle) */}
      <SceneBeat window={w12}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", padding: "12px 0" }}>
          {/* Context Header Strip */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Pill tone="cyan" size="lg">
                70B-CLASS MODEL
              </Pill>
              <Pill tone="amber" size="lg">
                STANDARD MHA BASELINE · 64 KV HEADS
              </Pill>
            </div>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textSecondary }}>
              KV Bytes Per Token = 2 × L × H_kv × D × Bytes
            </span>
          </div>

          {/* 5-Tile Interactive Multiplier Row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
            {FORMULA_FACTORS.map((f, idx) => {
              const active = frame >= factorCues[idx];
              const pop = springAt(frame, fps, factorCues[idx]);
              const t = TONE_STYLES[f.tone];
              return (
                <React.Fragment key={f.label}>
                  <Card
                    tone={active ? f.tone : "neutral"}
                    glow={active && f.label === "KV Heads"}
                    padding={28}
                    style={{
                      flex: 1,
                      height: 290,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      textAlign: "center",
                      transform: `scale(${active ? interpolate(pop, [0, 1], [0.92, 1]) : 0.96})`,
                    }}
                  >
                    <div style={{ opacity: active ? 1 : 0.35 }}>
                      <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: t.main, letterSpacing: "0.08em" }}>
                        {f.label.toUpperCase()}
                      </div>
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 74,
                          fontWeight: 800,
                          lineHeight: 1.05,
                          color: active ? TOKENS.colors.textPrimary : TOKENS.colors.textMuted,
                          margin: "10px 0",
                        }}
                      >
                        {f.value}
                      </div>
                      <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                        {f.sub}
                      </div>
                    </div>
                  </Card>
                  {idx < FORMULA_FACTORS.length - 1 ? (
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 40, fontWeight: 800, color: TOKENS.colors.textMuted }}>
                      ×
                    </span>
                  ) : null}
                </React.Fragment>
              );
            })}
          </div>

          {/* Hero Result Banner */}
          <Card
            tone={frame >= megabytesCue ? "amber" : "neutral"}
            glow={frame >= megabytesCue}
            padding={34}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `scale(${interpolate(resultSpring, [0, 1], [0.96, 1])})`,
            }}
          >
            <div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accentWarm, letterSpacing: "0.08em" }}>
                MEMORY COST PER SINGLE TOKEN
              </div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, color: TOKENS.colors.textSecondary, marginTop: 6 }}>
                2 × 80 × 64 × 128 × 2 bytes = 2,621,440 bytes
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 44, color: TOKENS.colors.textMuted }}>=</span>
              <AnimatedNumber
                from={0}
                to={2.5}
                decimals={1}
                progress={resultSpring}
                suffix=" MB"
                tone="amber"
                size={84}
              />
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                / token
              </span>
            </div>
          </Card>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P13): Proportional VRAM Showdown — 140 GB Weights vs. 320 GB Single 128K Cache (No SectionTitle) */}
      <SceneBeat window={w13}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", padding: "12px 0" }}>
          {/* Header Row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Pill tone="rose" size="lg">
                128K CONTEXT WINDOW
              </Pill>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 36, fontWeight: 700 }}>
                Single Request VRAM Footprint (70B-Class · MHA)
              </span>
            </div>
            <Pill tone="amber" size="md">
              131,072 tokens × 2.5 MB
            </Pill>
          </div>

          {/* Proportional Bars Container with 140 GB Reference Line */}
          <Card tone="neutral" padding={38} style={{ position: "relative", display: "flex", flexDirection: "column", gap: 42 }}>
            {/* Dashed 140 GB comparison reference line at 43.75% of track */}
            <div
              style={{
                position: "absolute",
                top: 28,
                bottom: 28,
                left: "calc(38px + (100% - 76px) * 0.4375)",
                borderLeft: `3px dashed ${TOKENS.colors.accent}`,
                opacity: compareFade,
                pointerEvents: "none",
                zIndex: 5,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: -8,
                  left: 12,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                  whiteSpace: "nowrap",
                }}
              >
                1× Model Weights (~140 GB)
              </span>
            </div>

            {/* Bar 1: Model Weights (~140 GB) */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Cpu size={24} color={TOKENS.colors.accent} />
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                    Model Weights (70B FP16 · Shared Once)
                  </span>
                </div>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 42, fontWeight: 800, color: TOKENS.colors.accent }}>
                  ~140 GB
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 78,
                  borderRadius: 16,
                  backgroundColor: "rgba(255,255,255,0.05)",
                  border: `1.5px solid ${TOKENS.colors.border}`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "43.75%",
                    height: "100%",
                    borderRadius: 14,
                    background: `linear-gradient(90deg, rgba(56,189,248,0.45), ${TOKENS.colors.accent})`,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 24,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: TOKENS.colors.background,
                  }}
                >
                  70B PARAMETERS · STATIC
                </div>
              </div>
            </div>

            {/* Bar 2: Single 128K KV Cache (~320 GB) */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <HardDrive size={24} color={TOKENS.colors.accentRose} />
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                    1× KV Cache (128K Context · Standard MHA, 64 KV Heads)
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  {frame >= twiceCue ? (
                    <Pill tone="rose" size="md">
                      &gt; 2.2× WEIGHTS
                    </Pill>
                  ) : null}
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 52, fontWeight: 800, color: TOKENS.colors.accentRose, fontVariantNumeric: "tabular-nums" }}>
                    ~{Math.round(kvGb)} GB
                  </span>
                </div>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 92,
                  borderRadius: 16,
                  backgroundColor: "rgba(255,255,255,0.05)",
                  border: `2px solid ${frame >= explodesCue ? TOKENS.colors.accentRose : TOKENS.colors.border}`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${kvPct}%`,
                    height: "100%",
                    borderRadius: 14,
                    background: `linear-gradient(90deg, ${TOKENS.colors.accentWarm}, ${TOKENS.colors.accentRose})`,
                    boxShadow: frame >= explodesCue ? `0 0 36px ${TONE_STYLES.rose.glow}` : "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 26px",
                    overflow: "hidden",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: TOKENS.colors.background, whiteSpace: "nowrap" }}>
                    SINGLE CONVERSATION KV CACHE
                  </span>
                  {kvPct > 60 ? (
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: TOKENS.colors.background, whiteSpace: "nowrap" }}>
                      320 GB
                    </span>
                  ) : null}
                </div>
              </div>

              {/* 4x 80 GB GPU Partition Outlines underneath the 320 GB bar */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 16 }}>
                {["GPU 1 · 80 GB", "GPU 2 · 80 GB", "GPU 3 · 80 GB", "GPU 4 · 80 GB"].map((gpu, idx) => {
                  const filled = kvGb >= (idx + 1) * 75;
                  return (
                    <div
                      key={gpu}
                      style={{
                        padding: "12px 16px",
                        borderRadius: 12,
                        backgroundColor: filled ? TONE_STYLES.rose.bg : "rgba(255,255,255,0.03)",
                        border: `1.5px dashed ${filled ? TOKENS.colors.accentRose : TOKENS.colors.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 17,
                        fontWeight: 700,
                        color: filled ? TOKENS.colors.accentRose : TOKENS.colors.textMuted,
                      }}
                    >
                      <Server size={18} />
                      {gpu}
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Bottom Punchline Callout */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary }}>
              4 entire 80 GB datacenter GPUs consumed by just ONE user&apos;s cache.
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 44,
                fontWeight: 700,
                color: TOKENS.colors.accentRose,
                opacity: 0.2 + twiceSpring * 0.8,
              }}
            >
              1 prompt &gt; 2× the model weights!
            </span>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3 (P14): Multi-User Concurrency Explosion & GPU Rack Overflow (No SectionTitle, keepAtEnd) */}
      <SceneBeat window={w14}>
        <div style={{ display: "grid", gridTemplateColumns: "0.72fr 1.28fr", gap: 36, height: "100%", alignItems: "stretch" }}>
          {/* Left: Static Shared Weights Base */}
          <Card
            tone="cyan"
            padding={32}
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div>
              <Pill tone="cyan" size="md">
                SHARED ACROSS BATCH
              </Pill>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 700, marginTop: 16 }}>
                Model Weights
              </div>
              <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary, marginTop: 8, lineHeight: 1.4 }}>
                Loaded into VRAM once. Every concurrent user shares the exact same copy.
              </div>
            </div>

            <div
              style={{
                padding: "36px 28px",
                borderRadius: 20,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `2.5px solid ${TOKENS.colors.accent}`,
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.accent }}>
                STATIC FOOTPRINT
              </div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 66, fontWeight: 800, color: TOKENS.colors.textPrimary, margin: "8px 0" }}>
                140 GB
              </div>
              <Pill tone="emerald" size="sm">
                1× COST FOR ALL USERS
              </Pill>
            </div>
          </Card>

          {/* Right: Private Per-User KV Stack Bursting Through VRAM Ceiling */}
          <Card
            tone={crashed ? "rose" : "amber"}
            glow={crashed}
            padding={32}
            style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", overflow: "hidden" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Users size={26} color={crashed ? TOKENS.colors.accentRose : TOKENS.colors.accentWarm} />
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700 }}>
                  Private KV Cache × Concurrent Users
                </span>
              </div>
              <Pill tone={crashed ? "rose" : "amber"} size="md">
                {crashed ? "MULTI-TB · OOM!" : `${visibleUsers} ACTIVE SESSIONS`}
              </Pill>
            </div>

            {/* Stack Grid + Ceiling Line */}
            <div style={{ position: "relative", flex: 1, marginTop: 24, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              {/* Cluster VRAM Ceiling Dashed Line */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: "38%",
                  borderTop: `3px dashed ${TOKENS.colors.accentRose}`,
                  zIndex: 6,
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                <span
                  style={{
                    marginTop: -18,
                    padding: "4px 14px",
                    borderRadius: 999,
                    backgroundColor: TOKENS.colors.background,
                    border: `1.5px solid ${TOKENS.colors.accentRose}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                  }}
                >
                  HARD CLUSTER VRAM CEILING
                </span>
              </div>

              {/* 4 rows x 8 cols of private user KV blocks */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 12 }}>
                {Array.from({ length: 32 }).map((_, idx) => {
                  // Fill bottom-to-top visually
                  const rowFromBottom = 3 - Math.floor(idx / 8);
                  const col = idx % 8;
                  const order = rowFromBottom * 8 + col;
                  const active = order < visibleUsers;
                  const overflowed = rowFromBottom >= 2 && active;
                  const showPrivateLock = frame >= privateCue && active;
                  return (
                    <div
                      key={idx}
                      style={{
                        height: 112,
                        borderRadius: 12,
                        backgroundColor: overflowed
                          ? TONE_STYLES.rose.bg
                          : active
                            ? TONE_STYLES.amber.bg
                            : "rgba(255,255,255,0.03)",
                        border: `2px solid ${
                          overflowed
                            ? TOKENS.colors.accentRose
                            : active
                              ? TOKENS.colors.accentWarm
                              : "rgba(255,255,255,0.07)"
                        }`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                        opacity: active ? 1 : 0.25,
                      }}
                    >
                      {showPrivateLock ? (
                        <Lock size={16} color={overflowed ? TOKENS.colors.accentRose : TOKENS.colors.accentWarm} />
                      ) : null}
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 800,
                          color: overflowed
                            ? TOKENS.colors.accentRose
                            : active
                              ? TOKENS.colors.textPrimary
                              : TOKENS.colors.textMuted,
                        }}
                      >
                        U{order + 1} KV
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Alert Strip */}
            <div
              style={{
                marginTop: 22,
                padding: "16px 22px",
                borderRadius: 14,
                backgroundColor: crashed ? TONE_STYLES.rose.bg : "rgba(255,255,255,0.04)",
                border: `2px solid ${crashed ? TOKENS.colors.accentRose : TOKENS.colors.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <AlertOctagon size={24} color={crashed ? TOKENS.colors.accentRose : TOKENS.colors.accentWarm} />
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: crashed ? TOKENS.colors.accentRose : TOKENS.colors.textPrimary }}>
                  {crashed
                    ? "THROTTLED BATCHES · CAPPED CONTEXT · CUDA OOM"
                    : "50 concurrent sessions × giant KV cache → Terabytes of VRAM"}
                </span>
              </div>
              <Pill tone="rose" size="sm">
                MEMORY WALL
              </Pill>
            </div>
          </Card>
        </div>
      </SceneBeat>
    </Stage>
  );
};
