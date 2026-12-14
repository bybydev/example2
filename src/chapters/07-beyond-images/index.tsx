import React from "react";
import { Atom, Film, FileText, Image as ImageIcon } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { BrandChip } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Card, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

const PARALLEL_TOKENS = [
  "Diffusion",
  "refines",
  "entire",
  "blocks",
  "of",
  "words",
  "in",
  "parallel.",
];

export const BeyondImagesChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0]; // P15
  const c2 = clips[1]; // P16

  const b1 = clipRange(c1, chapter.startFrame, 0, 953);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, chapter.durationInFrames - b1.end);

  // Beat 1 (P15) cues
  const photoCue = cueFrame(c1, "photographs", 220, chapter.startFrame);
  const cubesCue = cueFrame(c1, "cubes", 378, chapter.startFrame);
  const atomicCue = cueFrame(c1, "atomic", 637, chapter.startFrame);
  const dockCue = cueFrame(c1, "dock", 868, chapter.startFrame);

  // Beat 2 (P16) cues
  const leftCue = cueFrame(c2, "left", 140, chapter.startFrame);
  const maskedCue = cueFrame(c2, "masked", 304, chapter.startFrame);
  const parallelCue = cueFrame(c2, "parallel", 395, chapter.startFrame);
  const universalCue = cueFrame(c2, "universal", 566, chapter.startFrame);

  const win1 = sceneWindow(frame, b1.start, b1.end);
  const win2 = sceneWindow(frame, b2.start, b2.end, { keepAtEnd: true });

  // Beat 1 animation states
  const sPhoto = springAt(frame, fps, photoCue);
  const sCubes = springAt(frame, fps, cubesCue);
  const sAtomic = springAt(frame, fps, atomicCue);
  const dockP = progressBetween(frame, dockCue, dockCue + 34);

  // Beat 2 animation states
  const arProgress = progressBetween(frame, leftCue, maskedCue + 40);
  const arCount = Math.max(1, Math.min(8, Math.floor(arProgress * 8) + 1));
  const sMasked = springAt(frame, fps, maskedCue);
  const parallelWave = progressBetween(frame, parallelCue, parallelCue + 44);
  const sUniversal = springAt(frame, fps, universalCue);

  // Deterministic scattered 3D-projected atoms that coalesce & dock
  const atomCoords = [
    { sx: 92, sy: 68, tx: 220, ty: 150, color: TONE_STYLES.emerald.main },
    { sx: 480, sy: 54, tx: 268, ty: 122, color: TONE_STYLES.emerald.main },
    { sx: 144, sy: 332, tx: 320, ty: 152, color: TONE_STYLES.emerald.main },
    { sx: 534, sy: 318, tx: 368, ty: 196, color: TONE_STYLES.emerald.main },
    { sx: 78, sy: 214, tx: 274, ty: 204, color: TONE_STYLES.cyan.main },
    { sx: 580, sy: 170, tx: 324, ty: 244, color: TONE_STYLES.cyan.main },
    { sx: 240, sy: 48, tx: 420, ty: 162, color: TONE_STYLES.amber.main },
    { sx: 446, sy: 348, tx: 458, ty: 212, color: TONE_STYLES.amber.main },
    { sx: 598, sy: 274, tx: 416, ty: 254, color: TONE_STYLES.amber.main },
  ];
  const atomCoalesce = progressBetween(frame, atomicCue + 16, dockCue + 12);

  return (
    <Stage chapterIndex="07" chapterTitle="Beyond Images" tone="cyan">
      {/* Beat 1 SFX */}
      <Sfx name="click-subtle" from={photoCue} volume={0.22} />
      <Sfx name="slide" from={cubesCue} durationInFrames={26} volume={0.26} />
      <Sfx name="pop-in" from={atomicCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={dockCue} volume={0.3} />

      {/* Beat 2 SFX */}
      <Sfx name="pop-in" from={maskedCue} volume={0.26} />
      <Sfx name="data-blip" from={parallelCue} volume={0.28} />
      <Sfx name="chime-positive" from={universalCue} durationInFrames={36} volume={0.28} />

      {/* BEAT 1 (P15): Spacetime Video Cubes & AlphaFold 3 Atomic Clouds */}
      <SceneBeat window={win1}>
        <div
          style={{
            position: "relative",
            width: 1680,
            height: 760,
            margin: "0 auto",
          }}
        >
          {/* Left Panel: 2D Patches -> 3D Spacetime Video Cubes (starts centered, glides left on atomic) */}
          <div
            style={{
              position: "absolute",
              top: 56,
              left: interpolate(sAtomic, [0, 1], [440, 24]),
              width: 790,
            }}
          >
            <Card tone="cyan" glow={sCubes > 0.2} padding={32} style={{ height: 640, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Pill tone="cyan" size="md">
                  {sCubes > 0.2 ? "3D SPACETIME PATCHES" : "2D LATENT PATCHES"}
                </Pill>
                <div style={{ display: "flex", gap: 10 }}>
                  <BrandChip name="openai" label="Sora" size={20} tone="cyan" />
                  <BrandChip name="deepmind" label="Veo" size={20} tone="emerald" />
                </div>
              </div>

              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 700 }}>
                {sCubes > 0.2
                  ? "Coherent Video Diffusion"
                  : sPhoto > 0.2
                    ? "Not Limited to Flat Photos"
                    : "Patchified Visual Tokens"}
              </div>

              {/* Extruding 2D grid -> 3D time-stacked frames */}
              <svg width={724} height={360} viewBox="0 0 724 360">
                {[3, 2, 1, 0].map((slice) => {
                  const depth = sCubes * slice;
                  const ox = 154 + depth * 64;
                  const oy = 114 - depth * 28;
                  const op = slice === 0 ? 1 : sCubes * (0.9 - slice * 0.16);
                  if (op <= 0.01) return null;
                  return (
                    <g key={slice} opacity={op}>
                      <rect
                        x={ox}
                        y={oy}
                        width={240}
                        height={196}
                        rx={16}
                        fill="#0E1E38"
                        stroke={TONE_STYLES.cyan.main}
                        strokeWidth={2.5}
                      />
                      {/* 3×3 patches inside each spacetime slice */}
                      {Array.from({ length: 9 }).map((_, idx) => {
                        const r = Math.floor(idx / 3);
                        const c = idx % 3;
                        const active = (idx + slice + Math.floor(frame / 10)) % 9 === 0;
                        return (
                          <rect
                            key={idx}
                            x={ox + 18 + c * 70}
                            y={oy + 18 + r * 56}
                            width={60}
                            height={46}
                            rx={8}
                            fill={active ? TONE_STYLES.cyan.main : TONE_STYLES.cyan.bg}
                            stroke={TONE_STYLES.cyan.border}
                            strokeWidth={1.5}
                            opacity={active ? 0.85 : 0.7}
                          />
                        );
                      })}
                    </g>
                  );
                })}
                {sCubes > 0.3 ? (
                  <g opacity={sCubes}>
                    <line x1={426} y1={300} x2={618} y2={216} stroke={TONE_STYLES.emerald.main} strokeWidth={4} strokeDasharray="8 6" />
                    <text x={548} y={292} fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                      TIME AXIS (T) →
                    </text>
                  </g>
                ) : null}
              </svg>

              <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary }}>
                Same DiT backbone — simply tokenize width, height, and time together.
              </div>
            </Card>
          </div>

          {/* Right Panel: AlphaFold 3 Atomic Coordinate Cloud */}
          {sAtomic > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 56,
                right: 24,
                width: 790,
                opacity: sAtomic,
                transform: `translateX(${interpolate(sAtomic, [0, 1], [44, 0])}px)`,
              }}
            >
              <Card tone="emerald" glow={dockP > 0.2} padding={32} style={{ height: 640, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Pill tone="emerald" size="md">RAW 3D ATOMIC COORDINATES</Pill>
                  <BrandChip name="deepmind" label="AlphaFold 3 · Nature 2024" size={20} tone="emerald" />
                </div>

                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 700 }}>
                  Biomolecular Docking Diffusion
                </div>

                <svg width={724} height={360} viewBox="0 0 724 360">
                  {/* Bonds appear as atoms coalesce */}
                  {atomCoalesce > 0.45 ? (
                    <g opacity={(atomCoalesce - 0.45) / 0.55}>
                      {[
                        [0, 1],
                        [1, 2],
                        [2, 3],
                        [0, 4],
                        [4, 5],
                        [2, 5],
                        [6, 7],
                        [7, 8],
                        [8, 6],
                      ].map(([a, b], idx) => {
                        const ax = interpolate(atomCoalesce, [0, 1], [atomCoords[a].sx, atomCoords[a].tx]);
                        const ay = interpolate(atomCoalesce, [0, 1], [atomCoords[a].sy, atomCoords[a].ty]);
                        const bx = interpolate(atomCoalesce, [0, 1], [atomCoords[b].sx, atomCoords[b].tx]);
                        const by = interpolate(atomCoalesce, [0, 1], [atomCoords[b].sy, atomCoords[b].ty]);
                        return (
                          <line
                            key={idx}
                            x1={ax}
                            y1={ay}
                            x2={bx}
                            y2={by}
                            stroke="rgba(255,255,255,0.45)"
                            strokeWidth={3.5}
                          />
                        );
                      })}
                    </g>
                  ) : null}

                  {/* Glowing docking contact bridge on "dock" */}
                  {dockP > 0.05 ? (
                    <g opacity={dockP}>
                      <line
                        x1={368}
                        y1={196}
                        x2={420}
                        y2={162}
                        stroke={TONE_STYLES.emerald.main}
                        strokeWidth={5}
                        strokeDasharray="6 5"
                      />
                      <circle
                        cx={394}
                        cy={179}
                        r={36 + dockP * 14}
                        fill="none"
                        stroke={TONE_STYLES.emerald.main}
                        strokeWidth={3}
                        opacity={0.75}
                      />
                      <text
                        x={394}
                        y={334}
                        textAnchor="middle"
                        fill={TONE_STYLES.emerald.main}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={20}
                        fontWeight={800}
                      >
                        PROTEIN + DNA/RNA + DRUG LIGAND LOCKED
                      </text>
                    </g>
                  ) : null}

                  {/* Animated 3D atoms */}
                  {atomCoords.map((pt, idx) => {
                    const cx = interpolate(atomCoalesce, [0, 1], [pt.sx, pt.tx]);
                    const cy = interpolate(atomCoalesce, [0, 1], [pt.sy, pt.ty]);
                    return (
                      <g key={idx}>
                        <circle cx={cx} cy={cy} r={22} fill={pt.color} opacity={0.18} />
                        <circle cx={cx} cy={cy} r={12} fill={pt.color} stroke="#F8FAFC" strokeWidth={2.5} />
                      </g>
                    );
                  })}
                </svg>

                <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary }}>
                  Denoises raw (x, y, z) clouds directly — unifying proteins, RNA, and small molecules.
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* BEAT 2 (P16): Discrete Diffusion Language Models & Universal Primitive */}
      <SceneBeat window={win2}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            gap: 32,
            transform: `translateY(${interpolate(sUniversal, [0, 1], [56, 8])}px)`,
          }}
        >
          <SectionTitle title="A Universal Generative Primitive" tone="cyan" style={{ marginBottom: 4 }} />

          {/* Comparison Row 1: Classic Left-to-Right Autoregressive */}
          <Card tone="neutral" padding={24} style={{ width: 1520 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                AUTOREGRESSIVE LLMs · LEFT-TO-RIGHT (1 TOKEN / STEP)
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textMuted }}>
                Step {arCount} / 8
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 12 }}>
              {PARALLEL_TOKENS.map((word, idx) => {
                const shown = idx < arCount;
                return (
                  <div
                    key={word}
                    style={{
                      height: 62,
                      borderRadius: 12,
                      backgroundColor: shown ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)",
                      border: `1.5px solid ${shown ? TOKENS.colors.borderStrong : "rgba(255,255,255,0.06)"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 700,
                      color: shown ? TOKENS.colors.textPrimary : TOKENS.colors.textMuted,
                    }}
                  >
                    {shown ? word : "···"}
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Comparison Row 2: Discrete Parallel Diffusion Tokens */}
          <div style={{ minHeight: 156, width: 1520 }}>
            {sMasked > 0.01 ? (
              <div
                style={{
                  opacity: sMasked,
                  transform: `translateY(${interpolate(sMasked, [0, 1], [22, 0])}px)`,
                }}
              >
                <Card tone="emerald" glow={parallelWave > 0.4} padding={24}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TONE_STYLES.emerald.main }}>
                      DISCRETE DIFFUSION LANGUAGE MODELS · PARALLEL REFINEMENT
                    </span>
                    <Pill tone={parallelWave > 0.7 ? "emerald" : "amber"} size="sm">
                      {parallelWave > 0.7 ? "ALL BLOCKS REFINED IN PARALLEL" : "MASKED BLOCKS → DENOISE"}
                    </Pill>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 12 }}>
                    {PARALLEL_TOKENS.map((word, idx) => {
                      // Non-sequential parallel wave unlock order
                      const waveRank = [0.2, 0.55, 0.1, 0.75, 0.4, 0.85, 0.3, 0.65][idx];
                      const unlocked = parallelWave >= waveRank;
                      return (
                        <div
                          key={word}
                          style={{
                            height: 62,
                            borderRadius: 12,
                            backgroundColor: unlocked ? TONE_STYLES.emerald.bg : TONE_STYLES.amber.bg,
                            border: `2px solid ${unlocked ? TONE_STYLES.emerald.main : TONE_STYLES.amber.border}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 20,
                            fontWeight: 800,
                            color: unlocked ? TONE_STYLES.emerald.main : TONE_STYLES.amber.main,
                          }}
                        >
                          {unlocked ? word : "[MASK]"}
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>
            ) : null}
          </div>

          {/* 4-Domain Universal Engine Strip */}
          <div style={{ minHeight: 112 }}>
            {sUniversal > 0.01 ? (
              <div
                style={{
                  opacity: sUniversal,
                  transform: `translateY(${interpolate(sUniversal, [0, 1], [18, 0])}px)`,
                  display: "flex",
                  gap: 28,
                }}
              >
                {[
                  { label: "Images", icon: ImageIcon, tone: "cyan" as const },
                  { label: "Video", icon: Film, tone: "cyan" as const },
                  { label: "3D Molecules", icon: Atom, tone: "emerald" as const },
                  { label: "Parallel Text", icon: FileText, tone: "amber" as const },
                ].map((dom) => {
                  const Icon = dom.icon;
                  const t = TONE_STYLES[dom.tone];
                  return (
                    <div
                      key={dom.label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        padding: "18px 30px",
                        borderRadius: 18,
                        backgroundColor: t.bg,
                        border: `2px solid ${t.border}`,
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 26,
                        fontWeight: 700,
                        color: t.main,
                      }}
                    >
                      <Icon size={28} color={t.main} />
                      <span>{dom.label}</span>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
