import React from "react";
import { Award, CircleCheck, Cpu, Laptop, Search, Server, Smartphone } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { AnimatedNumber, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

export const LatticeMathChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Paragraph 9 — Post-Quantum Runs on Classical Hardware
  const clip9 = clips[0];
  const b9 = clipRange(clip9, chapter.startFrame, 0, 960);
  const c9Conf = cueFrame(clip9, "confusion", Math.round(b9.duration * 0.14), chapter.startFrame);
  const c9Soft = cueFrame(clip9, "software", Math.round(b9.duration * 0.44), chapter.startFrame);
  const c9Geom = cueFrame(clip9, "geometry", Math.round(b9.duration * 0.84), chapter.startFrame);
  const w9 = sceneWindow(frame, b9.start, b9.end);

  // Paragraph 10 — 2D Lattice Intuition (Good vs Bad Basis + Noise)
  const clip10 = clips[1];
  const b10 = clipRange(clip10, chapter.startFrame, b9.end, 1020);
  const c10End = cueFrame(clip10, "endless", Math.round(b10.duration * 0.18), chapter.startFrame);
  const c10Perp = cueFrame(clip10, "perpendicular", Math.round(b10.duration * 0.34), chapter.startFrame);
  const c10Tang = cueFrame(clip10, "tangled", Math.round(b10.duration * 0.56), chapter.startFrame);
  const c10Noise = cueFrame(clip10, "noise", Math.round(b10.duration * 0.80), chapter.startFrame);
  const c10Eff = cueFrame(clip10, "effortless", Math.round(b10.duration * 0.92), chapter.startFrame);
  const w10 = sceneWindow(frame, b10.start, b10.end);

  // Paragraph 11 — 768D & NIST Standards (ML-KEM & ML-DSA)
  const clip11 = clips[2];
  const b11 = clipRange(clip11, chapter.startFrame, b10.end, 1060);
  const c11Stretch = cueFrame(clip11, "stretch", Math.round(b11.duration * 0.14), chapter.startFrame);
  const c11Comp = cueFrame(clip11, "competition", Math.round(b11.duration * 0.50), chapter.startFrame);
  const c11Exch = cueFrame(clip11, "exchange", Math.round(b11.duration * 0.66), chapter.startFrame);
  const c11Sig = cueFrame(clip11, "signatures", Math.round(b11.duration * 0.76), chapter.startFrame);
  const c11Kb = cueFrame(clip11, "kilobyte", Math.round(b11.duration * 0.88), chapter.startFrame);
  const w11 = sceneWindow(frame, b11.start, b11.end);

  // Paragraph 12 — Structured vs Unstructured Lattices (Anthropic Loop Closure)
  const clip12 = clips[3];
  const b12 = clipRange(clip12, chapter.startFrame, b11.end, 1000);
  const c12Mb = cueFrame(clip12, "megabyte", Math.round(b12.duration * 0.24), chapter.startFrame);
  const c12Shrink = cueFrame(clip12, "shrink", Math.round(b12.duration * 0.42), chapter.startFrame);
  const c12Seam = cueFrame(clip12, "seam", Math.round(b12.duration * 0.74), chapter.startFrame);
  const c12Conf = cueFrame(clip12, "confidence", Math.round(b12.duration * 0.90), chapter.startFrame);
  const w12 = sceneWindow(frame, b12.start, b12.end, { keepAtEnd: true });

  // Beat 9 helpers
  const softActive = frame >= c9Soft;
  const geomOpacity = fadeIn(frame, c9Geom, 16);

  // Beat 10 lattice geometry helpers
  const dotReveal = fadeIn(frame, c10End, 14);
  const goodBasisDraw = progressBetween(frame, c10Perp, c10Perp + 20);
  const badBasisDraw = progressBetween(frame, c10Tang, c10Tang + 24);
  const noiseSpring = springAt(frame, fps, c10Noise, { damping: 14, stiffness: 180 });
  const snapProgress = progressBetween(frame, c10Eff, c10Eff + 22);

  // Lattice grid origin at (360, 460), spacing 96px
  const originX = 360;
  const originY = 460;
  const step = 96;
  const targetGridX = originX + step * 3; // (648, 268)
  const targetGridY = originY - step * 2;
  const noisyOffsetX = 30;
  const noisyOffsetY = 26;
  const currentDotX = interpolate(snapProgress, [0, 1], [targetGridX + noisyOffsetX, targetGridX]);
  const currentDotY = interpolate(snapProgress, [0, 1], [targetGridY + noisyOffsetY, targetGridY]);

  // Beat 11 3D wireframe hypercube projection
  const dimProg = progressBetween(frame, c11Stretch, c11Stretch + 45);
  const spinAngle = (frame - b11.start) * 0.025;
  const kbBar = progressBetween(frame, c11Kb, c11Kb + 24);

  const project3D = (x: number, y: number, z: number, scale: number) => {
    const cosY = Math.cos(spinAngle);
    const sinY = Math.sin(spinAngle);
    const rx = x * cosY - z * sinY;
    const rz = x * sinY + z * cosY;
    const cosX = Math.cos(0.42);
    const sinX = Math.sin(0.42);
    const ry = y * cosX - rz * sinX;
    const fz = y * sinX + rz * cosX;
    const persp = 460 / (460 + fz * 90);
    return {
      x: 280 + rx * scale * persp,
      y: 250 + ry * scale * persp,
    };
  };

  const cubeVerts = [
    [-1, -1, -1],
    [1, -1, -1],
    [1, 1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1],
  ];
  const cubeEdges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];

  // Beat 12 Structured vs Unstructured matrices (8x8 visual grids)
  const shrinkProg = progressBetween(frame, c12Shrink, c12Shrink + 28);
  const seamScan = progressBetween(frame, c12Seam, c12Seam + 34);
  const unstructConf = fadeIn(frame, c12Conf, 16);
  const palette = ["#38BDF8", "#34D399", "#F59E0B", "#FB7185", "#818CF8", "#2DD4BF", "#FBBF24", "#A78BFA"];

  return (
    <Stage chapterIndex="04" chapterTitle="Inside Lattice Math" tone="cyan">
      {/* Beat 9 SFX */}
      <Sfx name="pop-in" from={c9Conf} volume={0.26} />
      <Sfx name="toggle-on" from={c9Soft} durationInFrames={32} volume={0.26} />
      <Sfx name="chime-positive" from={c9Geom} durationInFrames={40} volume={0.26} />

      {/* Beat 10 SFX */}
      <Sfx name="pop-in" from={c10End} volume={0.26} />
      <Sfx name="marker-draw" from={c10Perp} volume={0.26} />
      <Sfx name="slide" from={c10Tang} durationInFrames={26} volume={0.26} />
      <Sfx name="data-blip" from={c10Noise} volume={0.28} />
      <Sfx name="magnetic-snap" from={c10Eff} volume={0.30} />

      {/* Beat 11 SFX */}
      <Sfx name="scale-up" from={c11Stretch} volume={0.26} />
      <Sfx name="pop-in" from={c11Comp} volume={0.26} />
      <Sfx name="magnetic-snap" from={c11Exch} volume={0.26} />
      <Sfx name="magnetic-snap" from={c11Sig} volume={0.26} />
      <Sfx name="click-subtle" from={c11Kb} volume={0.26} />

      {/* Beat 12 SFX */}
      <Sfx name="pop-in" from={c12Mb} volume={0.26} />
      <Sfx name="scale-down" from={c12Shrink} volume={0.26} />
      <Sfx name="ping-radar" from={c12Seam} durationInFrames={36} volume={0.26} />
      <Sfx name="chime-positive" from={c12Conf} durationInFrames={40} volume={0.28} />

      {/* BEAT 9 — Post-Quantum Runs on Classical Chips (Spacious Myth-Bust Beat) */}
      <SceneBeat window={w9}>
        <SectionTitle
          title="Post-Quantum = Pure Classical Software"
          tone="cyan"
          style={{ marginBottom: 42 }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.9fr 1.1fr",
            gap: 64,
            alignItems: "center",
          }}
        >
          {/* Left: Stylized Quantum Dilution Fridge (NOT NEEDED) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              opacity: softActive ? 0.42 : 0.95,
            }}
          >
            <svg width={380} height={360} viewBox="0 0 380 360">
              {/* Chandelier tiers */}
              <rect x={115} y={24} width={150} height={24} rx={8} fill="#334155" stroke={TOKENS.colors.borderStrong} />
              <line x1={140} y1={48} x2={140} y2={265} stroke="#94A3B8" strokeWidth={2.5} />
              <line x1={240} y1={48} x2={240} y2={265} stroke="#94A3B8" strokeWidth={2.5} />
              <line x1={190} y1={48} x2={190} y2={290} stroke="#F59E0B" strokeWidth={3} />
              {[90, 148, 204, 258].map((y, idx) => (
                <rect
                  key={y}
                  x={124 + idx * 8}
                  y={y}
                  width={132 - idx * 16}
                  height={16}
                  rx={6}
                  fill="rgba(245, 158, 11, 0.25)"
                  stroke={TOKENS.colors.accentWarm}
                  strokeWidth={1.8}
                />
              ))}
              <rect x={168} y={288} width={44} height={34} rx={8} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2} />

              {/* Clean diagonal cross-out when softActive */}
              {softActive ? (
                <g>
                  <line x1={65} y1={45} x2={315} y2={315} stroke={TOKENS.colors.accentRose} strokeWidth={7} strokeLinecap="round" />
                  <line x1={315} y1={45} x2={65} y2={315} stroke={TOKENS.colors.accentRose} strokeWidth={7} strokeLinecap="round" />
                </g>
              ) : null}
            </svg>
            <Pill tone={softActive ? "rose" : "amber"} size="lg">
              {softActive ? "QUANTUM HARDWARE NOT REQUIRED" : "DILUTION FRIDGE / QUBITS?"}
            </Pill>
          </div>

          {/* Right: Everyday Classical Devices running Lattice Math */}
          <div
            style={{
              position: "relative",
              padding: "46px 42px",
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${softActive ? TOKENS.colors.accent : TOKENS.colors.border}`,
              boxShadow: softActive ? `0 0 44px ${TOKENS.colors.accentGlow}` : "none",
              display: "flex",
              flexDirection: "column",
              gap: 32,
              overflow: "hidden",
            }}
          >
            {/* Subtle background geometric grid fading in on "geometry" */}
            <svg
              width={860}
              height={460}
              viewBox="0 0 860 460"
              style={{
                position: "absolute",
                inset: 0,
                opacity: geomOpacity * 0.22,
                pointerEvents: "none",
              }}
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={`g1-${i}`}
                  x1={i * 90 - 120}
                  y1={0}
                  x2={i * 90 + 140}
                  y2={460}
                  stroke={TOKENS.colors.accent}
                  strokeWidth={1.5}
                />
              ))}
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={`g2-${i}`}
                  x1={i * 90 + 140}
                  y1={0}
                  x2={i * 90 - 120}
                  y2={460}
                  stroke={TOKENS.colors.accentEmerald}
                  strokeWidth={1.5}
                />
              ))}
            </svg>

            <div style={{ display: "flex", justifyContent: "space-around", position: "relative", zIndex: 2 }}>
              {[
                { icon: Smartphone, label: "Phones" },
                { icon: Laptop, label: "Browsers" },
                { icon: Server, label: "Cloud Servers" },
                { icon: Cpu, label: "Standard CPUs" },
              ].map((dev) => {
                const Icon = dev.icon;
                return (
                  <div
                    key={dev.label}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 12,
                      opacity: softActive ? 1 : 0.35,
                    }}
                  >
                    <div
                      style={{
                        width: 84,
                        height: 84,
                        borderRadius: 22,
                        backgroundColor: TONE_STYLES.cyan.bg,
                        border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={40} color={TOKENS.colors.accent} strokeWidth={1.9} />
                    </div>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      {dev.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                position: "relative",
                zIndex: 2,
                textAlign: "center",
                fontFamily: TOKENS.fonts.display,
                fontSize: 32,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
                lineHeight: 1.3,
              }}
            >
              “Post-Quantum” ={" "}
              <span style={{ color: TOKENS.colors.accent }}>
                Classical Math That Survives Quantum Computers
              </span>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 10 — 2D Lattice Intuition (Full-Canvas Interactive Geometry SVG, No SectionTitle) */}
      <SceneBeat window={w10}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.32fr 0.68fr",
            gap: 44,
            alignItems: "center",
            height: "100%",
          }}
        >
          {/* Left: Full-Height 2D Lattice Coordinate Field */}
          <div style={{ position: "relative", width: 1120, height: 820 }}>
            <svg width={1120} height={820} viewBox="0 0 1120 820" style={{ overflow: "visible" }}>
              {/* Subtle coordinate lines */}
              {Array.from({ length: 11 }).map((_, col) => {
                const x = originX + (col - 3) * step;
                return (
                  <line
                    key={`vl-${col}`}
                    x1={x}
                    y1={40}
                    x2={x}
                    y2={780}
                    stroke="rgba(56, 189, 248, 0.12)"
                    strokeWidth={1.2}
                    opacity={dotReveal}
                  />
                );
              })}
              {Array.from({ length: 8 }).map((_, row) => {
                const y = originY + (row - 4) * step;
                return (
                  <line
                    key={`hl-${row}`}
                    x1={30}
                    y1={y}
                    x2={1080}
                    y2={y}
                    stroke="rgba(56, 189, 248, 0.12)"
                    strokeWidth={1.2}
                    opacity={dotReveal}
                  />
                );
              })}

              {/* Lattice Grid Dots */}
              {Array.from({ length: 11 }).map((_, col) =>
                Array.from({ length: 8 }).map((__, row) => {
                  const x = originX + (col - 3) * step;
                  const y = originY + (row - 4) * step;
                  const isOrigin = x === originX && y === originY;
                  const isTarget = x === targetGridX && y === targetGridY;
                  return (
                    <circle
                      key={`pt-${col}-${row}`}
                      cx={x}
                      cy={y}
                      r={isOrigin || (isTarget && snapProgress > 0.5) ? 8 : 5}
                      fill={
                        isTarget && snapProgress > 0.5
                          ? TOKENS.colors.accentEmerald
                          : isOrigin
                            ? TOKENS.colors.textPrimary
                            : TOKENS.colors.accent
                      }
                      opacity={0.25 + dotReveal * 0.7}
                    />
                  );
                })
              )}

              {/* 1. GOOD BASIS (Short Orthogonal Emerald Vectors = Private Key) */}
              <SvgLink
                x1={originX}
                y1={originY}
                x2={originX + step}
                y2={originY}
                progress={goodBasisDraw}
                tone="emerald"
                strokeWidth={5}
                arrow
              />
              <SvgLink
                x1={originX}
                y1={originY}
                x2={originX}
                y2={originY - step}
                progress={goodBasisDraw}
                tone="emerald"
                strokeWidth={5}
                arrow
              />
              {goodBasisDraw > 0.5 ? (
                <text
                  x={originX + 44}
                  y={originY - 108}
                  fill={TOKENS.colors.accentEmerald}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={20}
                  fontWeight={800}
                >
                  GOOD BASIS (PRIVATE)
                </text>
              ) : null}

              {/* 2. BAD BASIS (Long Skewed Nearly-Parallel Amber Vectors = Public Key) */}
              <SvgLink
                x1={originX}
                y1={originY}
                x2={originX + step * 3}
                y2={originY - step}
                progress={badBasisDraw}
                tone="amber"
                strokeWidth={4.5}
                dashed
                arrow
              />
              <SvgLink
                x1={originX}
                y1={originY}
                x2={originX + step * 4}
                y2={originY - step * 1 - 96}
                progress={badBasisDraw}
                tone="amber"
                strokeWidth={4.5}
                dashed
                arrow
              />
              {badBasisDraw > 0.5 ? (
                <text
                  x={originX + step * 3.1}
                  y={originY - step * 0.55}
                  fill={TOKENS.colors.accentWarm}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={19}
                  fontWeight={800}
                >
                  BAD BASIS (PUBLIC)
                </text>
              ) : null}

              {/* 3. Noisy Target Dot (Learning With Errors) snapping back on "effortless" */}
              {frame >= c10Noise ? (
                <g opacity={noiseSpring}>
                  {/* Dashed radius around target vertex */}
                  <circle
                    cx={targetGridX}
                    cy={targetGridY}
                    r={44}
                    fill="none"
                    stroke={snapProgress > 0.6 ? TOKENS.colors.accentEmerald : TOKENS.colors.accentRose}
                    strokeWidth={2}
                    strokeDasharray="6 6"
                  />
                  {/* Offset vector line */}
                  <line
                    x1={targetGridX}
                    y1={targetGridY}
                    x2={currentDotX}
                    y2={currentDotY}
                    stroke={TOKENS.colors.accentRose}
                    strokeWidth={3}
                  />
                  {/* Glowing message dot */}
                  <circle
                    cx={currentDotX}
                    cy={currentDotY}
                    r={22}
                    fill={
                      snapProgress > 0.7
                        ? TOKENS.colors.accentEmeraldGlow
                        : TOKENS.colors.accentRoseGlow
                    }
                  />
                  <circle
                    cx={currentDotX}
                    cy={currentDotY}
                    r={10}
                    fill={
                      snapProgress > 0.7
                        ? TOKENS.colors.accentEmerald
                        : TOKENS.colors.accentRose
                    }
                    stroke={TOKENS.colors.textPrimary}
                    strokeWidth={2.5}
                  />
                  <text
                    x={currentDotX + 22}
                    y={currentDotY + 6}
                    fill={
                      snapProgress > 0.7
                        ? TOKENS.colors.accentEmerald
                        : TOKENS.colors.accentRose
                    }
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={19}
                    fontWeight={800}
                  >
                    {snapProgress > 0.7 ? "SNAPPED TO SECRET!" : "SECRET + NOISE (LWE)"}
                  </text>
                </g>
              ) : null}
            </svg>
          </div>

          {/* Right: 3 Clean Legend Steps (Open Typography + Subtle Left Accent) */}
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {[
              {
                num: "01",
                title: "Good Basis = Private Key",
                desc: "Short, perpendicular arrows snap any noisy point straight to the nearest dot.",
                tone: "emerald" as const,
                active: frame >= c10Perp,
              },
              {
                num: "02",
                title: "Bad Basis = Public Key",
                desc: "Long, skewed arrows define the exact same grid — safe to share openly.",
                tone: "amber" as const,
                active: frame >= c10Tang,
              },
              {
                num: "03",
                title: "Add Small Random Noise",
                desc: "Learning With Errors nudges the secret slightly off-grid so attackers get lost.",
                tone: "rose" as const,
                active: frame >= c10Noise,
              },
            ].map((stepItem) => {
              const t = TONE_STYLES[stepItem.tone];
              return (
                <div
                  key={stepItem.num}
                  style={{
                    paddingLeft: 22,
                    borderLeft: `4px solid ${stepItem.active ? t.main : TOKENS.colors.border}`,
                    opacity: stepItem.active ? 1 : 0.3,
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: t.main,
                      marginBottom: 4,
                    }}
                  >
                    STEP {stepItem.num}
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 28,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                      marginBottom: 6,
                    }}
                  >
                    {stepItem.title}
                  </div>
                  <div
                    style={{
                      fontSize: 20,
                      lineHeight: 1.4,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    {stepItem.desc}
                  </div>
                </div>
              );
            })}

            <div
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 36,
                color: TOKENS.colors.accent,
                opacity: fadeIn(frame, c10Eff, 14),
                paddingLeft: 22,
              }}
            >
              Easy in 2D... a nightmare in 768D!
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 11 — Scaling to 768D & NIST Standards (Full-Canvas Split, No SectionTitle) */}
      <SceneBeat window={w11}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.86fr 1.14fr",
            gap: 56,
            alignItems: "center",
            height: "100%",
          }}
        >
          {/* Left: Spinning Hyper-Lattice Projection + Dimension Counter */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
            }}
          >
            <svg width={560} height={480} viewBox="0 0 560 480">
              {/* Outer cube */}
              {cubeEdges.map(([a, b], i) => {
                const pa = project3D(cubeVerts[a][0], cubeVerts[a][1], cubeVerts[a][2], 145);
                const pb = project3D(cubeVerts[b][0], cubeVerts[b][1], cubeVerts[b][2], 145);
                return (
                  <line
                    key={`oe-${i}`}
                    x1={pa.x}
                    y1={pa.y}
                    x2={pb.x}
                    y2={pb.y}
                    stroke={TOKENS.colors.accent}
                    strokeWidth={2.5}
                    opacity={0.75}
                  />
                );
              })}
              {/* Inner tesseract cube growing on "stretch" */}
              {cubeEdges.map(([a, b], i) => {
                const pa = project3D(
                  cubeVerts[a][0],
                  cubeVerts[a][1],
                  cubeVerts[a][2],
                  74 * (0.4 + dimProg * 0.6)
                );
                const pb = project3D(
                  cubeVerts[b][0],
                  cubeVerts[b][1],
                  cubeVerts[b][2],
                  74 * (0.4 + dimProg * 0.6)
                );
                return (
                  <line
                    key={`ie-${i}`}
                    x1={pa.x}
                    y1={pa.y}
                    x2={pb.x}
                    y2={pb.y}
                    stroke={TOKENS.colors.accentEmerald}
                    strokeWidth={2}
                    opacity={0.25 + dimProg * 0.65}
                  />
                );
              })}
              {/* Connecting hypercube struts */}
              {cubeVerts.map((v, i) => {
                const p1 = project3D(v[0], v[1], v[2], 145);
                const p2 = project3D(v[0], v[1], v[2], 74 * (0.4 + dimProg * 0.6));
                return (
                  <g key={`st-${i}`}>
                    <line
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={TOKENS.colors.accentWarm}
                      strokeWidth={1.6}
                      strokeDasharray="4 4"
                      opacity={0.2 + dimProg * 0.6}
                    />
                    <circle cx={p1.x} cy={p1.y} r={5} fill={TOKENS.colors.accent} />
                    <circle cx={p2.x} cy={p2.y} r={4} fill={TOKENS.colors.accentEmerald} opacity={dimProg} />
                  </g>
                );
              })}
            </svg>

            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: TOKENS.colors.textSecondary,
                  letterSpacing: "0.08em",
                }}
              >
                LATTICE DIMENSIONS
              </div>
              <AnimatedNumber
                from={2}
                to={768}
                progress={dimProg}
                suffix="D"
                tone="cyan"
                size={84}
              />
              <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary, marginTop: 6 }}>
                Shortest / Closest Vector Problem → Shor-Proof
              </div>
            </div>
          </div>

          {/* Right: NIST Standardized Workhorses + Key Size Comparison */}
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Pill tone={frame >= c11Comp ? "amber" : "neutral"} size="lg">
                <Award size={20} /> NIST 8-YEAR GLOBAL STANDARDIZATION
              </Pill>
            </div>

            {/* ML-KEM & ML-DSA spec cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
              <div
                style={{
                  padding: "24px 26px",
                  borderRadius: 22,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${frame >= c11Exch ? TOKENS.colors.accent : TOKENS.colors.border}`,
                  boxShadow: frame >= c11Exch ? `0 0 32px ${TOKENS.colors.accentGlow}` : "none",
                }}
              >
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accent }}>
                  FIPS 203 · KEY EXCHANGE
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 40, fontWeight: 700, marginTop: 6 }}>
                  ML-KEM
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textMuted }}>
                  (formerly CRYSTALS-Kyber)
                </div>
                <div style={{ marginTop: 14, fontSize: 19, color: TOKENS.colors.textSecondary }}>
                  Replaces ECDH / RSA key agreement across TLS &amp; VPNs.
                </div>
              </div>

              <div
                style={{
                  padding: "24px 26px",
                  borderRadius: 22,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${
                    frame >= c11Sig ? TOKENS.colors.accentEmerald : TOKENS.colors.border
                  }`,
                  boxShadow:
                    frame >= c11Sig ? `0 0 32px ${TOKENS.colors.accentEmeraldGlow}` : "none",
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  FIPS 204 · DIGITAL SIGNATURES
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 40, fontWeight: 700, marginTop: 6 }}>
                  ML-DSA
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textMuted }}>
                  (formerly CRYSTALS-Dilithium)
                </div>
                <div style={{ marginTop: 14, fontSize: 19, color: TOKENS.colors.textSecondary }}>
                  Replaces RSA / ECDSA for certificates &amp; software signing.
                </div>
              </div>
            </div>

            {/* Proportional Key Size Comparison inside 1,500 B Ethernet/TCP Packet */}
            <div
              style={{
                padding: "24px 28px",
                borderRadius: 22,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TOKENS.colors.border}`,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                  PUBLIC KEY SIZE vs. SINGLE TCP PACKET (1,500 B)
                </span>
                <Pill tone="emerald" size="sm">
                  STILL BLAZINGLY FAST
                </Pill>
              </div>

              {/* X25519 */}
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ width: 170, fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                  X25519 (Classic)
                </span>
                <div style={{ flex: 1, height: 26, borderRadius: 99, backgroundColor: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                  <div style={{ width: "3%", height: "100%", borderRadius: 99, backgroundColor: TOKENS.colors.textSecondary }} />
                </div>
                <span style={{ width: 110, textAlign: "right", fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700 }}>
                  32 B
                </span>
              </div>

              {/* ML-KEM-768 */}
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ width: 170, fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.accent, fontWeight: 700 }}>
                  ML-KEM-768
                </span>
                <div style={{ flex: 1, height: 26, borderRadius: 99, backgroundColor: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${Math.max(6, 79 * kbBar)}%`,
                      height: "100%",
                      borderRadius: 99,
                      backgroundColor: TOKENS.colors.accent,
                      boxShadow: `0 0 14px ${TOKENS.colors.accentGlow}`,
                    }}
                  />
                </div>
                <span style={{ width: 110, textAlign: "right", fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.accent }}>
                  1,184 B
                </span>
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 12 — Structured vs. Unstructured Lattices (Closing the Anthropic Loop!) */}
      <SceneBeat window={w12}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 56,
            alignItems: "center",
            height: "100%",
          }}
        >
          {/* Left: UNSTRUCTURED LATTICE */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accentEmerald, letterSpacing: "0.08em" }}>
                PURE RANDOM MATRIX
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 40, fontWeight: 700 }}>
                Unstructured Lattice
              </div>
            </div>

            <svg width={440} height={440} viewBox="0 0 440 440">
              {Array.from({ length: 8 }).map((_, r) =>
                Array.from({ length: 8 }).map((__, c) => {
                  // Deterministic pseudo-random color per cell
                  const colorIdx = (r * 17 + c * 31 + r * c * 7) % palette.length;
                  return (
                    <rect
                      key={`u-${r}-${c}`}
                      x={24 + c * 50}
                      y={24 + r * 50}
                      width={42}
                      height={42}
                      rx={8}
                      fill={palette[colorIdx]}
                      opacity={0.72}
                    />
                  );
                })
              )}
              <rect
                x={14}
                y={14}
                width={412}
                height={412}
                rx={18}
                fill="none"
                stroke={frame >= c12Conf ? TOKENS.colors.accentEmerald : TOKENS.colors.borderStrong}
                strokeWidth={frame >= c12Conf ? 3.5 : 2}
              />
            </svg>

            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <Pill tone="amber" size="md">
                Key Size: ~1 MB (Too Heavy)
              </Pill>
              <Pill
                tone="emerald"
                size="md"
                style={{ opacity: 0.3 + unstructConf * 0.7 }}
              >
                <CircleCheck size={18} /> Papers 2–4: STRONGER
              </Pill>
            </div>
          </div>

          {/* Right: STRUCTURED / MODULE LATTICE */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accent, letterSpacing: "0.08em" }}>
                CYCLIC POLYNOMIAL SYMMETRY (ML-KEM / ML-DSA)
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 40, fontWeight: 700 }}>
                Structured Lattice
              </div>
            </div>

            <div style={{ position: "relative" }}>
              <svg width={440} height={440} viewBox="0 0 440 440">
                {Array.from({ length: 8 }).map((_, r) =>
                  Array.from({ length: 8 }).map((__, c) => {
                    // Cyclic shift symmetry: row r shifts row 0 by r columns
                    const colorIdx = (c - r + 8) % 8;
                    const rowVisible = r === 0 ? 1 : progressBetween(shrinkProg, (r - 1) / 8, r / 7);
                    const isSeam = seamScan > 0 && Math.abs(c - r) <= 1;
                    return (
                      <rect
                        key={`s-${r}-${c}`}
                        x={24 + c * 50}
                        y={24 + r * 50}
                        width={42}
                        height={42}
                        rx={8}
                        fill={palette[colorIdx]}
                        opacity={(r === 0 ? 0.95 : 0.25 + rowVisible * 0.55) * (isSeam ? 1 : 0.85)}
                        stroke={r === 0 ? TOKENS.colors.textPrimary : isSeam ? TOKENS.colors.accentWarm : "none"}
                        strokeWidth={r === 0 ? 2 : isSeam ? 2.5 : 0}
                      />
                    );
                  })
                )}

                {/* Highlight bracket around seed Row 0 */}
                <rect
                  x={18}
                  y={18}
                  width={404}
                  height={54}
                  rx={12}
                  fill="none"
                  stroke={TOKENS.colors.accent}
                  strokeWidth={3}
                />

                {/* Diagonal Symmetry Scanner Line on "seam" */}
                {seamScan > 0 ? (
                  <line
                    x1={32}
                    y1={32}
                    x2={32 + 376 * seamScan}
                    y2={32 + 376 * seamScan}
                    stroke={TOKENS.colors.accentWarm}
                    strokeWidth={5}
                    strokeLinecap="round"
                    strokeDasharray="10 8"
                  />
                ) : null}
              </svg>

              {frame >= c12Seam ? (
                <div
                  style={{
                    position: "absolute",
                    right: -24,
                    bottom: 42,
                    padding: "10px 16px",
                    borderRadius: 14,
                    backgroundColor: TOKENS.colors.surfaceElevated,
                    border: `2px solid ${TOKENS.colors.accentWarm}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: TOKENS.colors.accentWarm,
                    boxShadow: `0 0 28px ${TOKENS.colors.accentWarmGlow}`,
                  }}
                >
                  <Search size={18} /> Seam Probed by Paper 1
                </div>
              ) : null}
            </div>

            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <Pill tone="cyan" size="md">
                1 Row → Full Grid (~1.2 KB!)
              </Pill>
              <Pill tone="amber" size="md">
                Galactic Quantum Target
              </Pill>
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
