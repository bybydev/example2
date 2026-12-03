import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const CHAIN_ROWS = [
  { label: "s₁", revealIdx: 2, y: 210 },
  { label: "s₂", revealIdx: 1, y: 390 },
  { label: "s₃", revealIdx: 3, y: 570 },
];

export const HashBasedChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = chapter.startFrame;

  const [p10, p11, p12, p13] = clips;
  const r10 = clipRange(p10, c0, 0, 860);
  const r11 = clipRange(p11, c0, r10.end, 850);
  const r12 = clipRange(p12, c0, r11.end, 850);
  const r13 = clipRange(p13, c0, r12.end, 850);

  // P10 cues
  const exoticCue = cueFrame(p10, "exotic", 170, c0);
  const endpointsCue = cueFrame(p10, "endpoints", 480, c0);
  const revealCue = cueFrame(p10, "reveal", 610, c0);
  const forwardCue = cueFrame(p10, "forward", 710, c0);
  const invertCue = cueFrame(p10, "invert", 790, c0);

  // P11 cues
  const onceCue = cueFrame(p11, "once", 160, c0);
  const stackingCue = cueFrame(p11, "stacking", 420, c0);
  const upwardCue = cueFrame(p11, "upward", 610, c0);
  const rootCue = cueFrame(p11, "root", 720, c0);

  // P12 cues
  const flawCue = cueFrame(p12, "flaw", 110, c0);
  const eliminatesCue = cueFrame(p12, "eliminates", 420, c0);
  const enormousCue = cueFrame(p12, "enormous", 540, c0);
  const freshCue = cueFrame(p12, "fresh", 740, c0);

  // P13 cues
  const insuranceCue = cueFrame(p13, "insurance", 130, c0);
  const eightCue = cueFrame(p13, "eight", 490, c0);
  const seventeenCue = cueFrame(p13, "seventeen", 590, c0);
  const firmwareCue = cueFrame(p13, "firmware", 770, c0);

  const win10 = sceneWindow(frame, r10.start, r10.end);
  const win11 = sceneWindow(frame, r11.start, r11.end);
  const win12 = sceneWindow(frame, r12.start, r12.end);
  const win13 = sceneWindow(frame, r13.start, r13.end, { keepAtEnd: true });

  // Beat 10 states
  const exoticSpring = springAt(frame, fps, exoticCue);
  const chainDraw = progressBetween(frame, endpointsCue - 40, endpointsCue + 20);
  const revealSpring = springAt(frame, fps, revealCue);
  const fwdPkt = pulse(frame, forwardCue, 36);
  const forwardActive = frame >= forwardCue;
  const invertSpring = springAt(frame, fps, invertCue);

  // Beat 11 Merkle tree states
  const reuseWarn = fadeIn(frame, onceCue, 12) * (1 - fadeIn(frame, stackingCue, 16));
  const leavesReveal = fadeIn(frame, stackingCue, 18);
  const tier1Prog = progressBetween(frame, upwardCue, upwardCue + 20);
  const tier2Prog = progressBetween(frame, upwardCue + 16, upwardCue + 36);
  const rootProg = progressBetween(frame, rootCue - 12, rootCue + 16);
  const rootSpring = springAt(frame, fps, rootCue);

  // Beat 12 Hypertree states
  const flawSpring = springAt(frame, fps, flawCue);
  const statelessSpring = springAt(frame, fps, eliminatesCue);
  const hyperProg = progressBetween(frame, enormousCue, enormousCue + 34);
  const beamProg = progressBetween(frame, freshCue, freshCue + 24);
  const beamPkt = pulse(frame, freshCue + 10, 40);

  // Beat 13 Trade-off states
  const shieldSpring = springAt(frame, fps, insuranceCue);
  const compactBar = progressBetween(frame, eightCue, eightCue + 28);
  const fastBar = progressBetween(frame, seventeenCue, seventeenCue + 28);
  const useCasesSpring = springAt(frame, fps, firmwareCue);

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="emerald">
      {/* Beat 10 SFX */}
      <Sfx name="pop-in" from={exoticCue} volume={0.3} />
      <Sfx name="data-blip" from={endpointsCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={revealCue} volume={0.3} />
      <Sfx name="success-ding" from={forwardCue} durationInFrames={32} volume={0.3} />
      <Sfx name="thud-low" from={invertCue} volume={0.34} />

      {/* Beat 11 SFX */}
      <Sfx name="error-buzz" from={onceCue} volume={0.3} />
      <Sfx name="slide" from={stackingCue} durationInFrames={28} volume={0.26} />
      <Sfx name="scale-up" from={upwardCue} volume={0.28} />
      <Sfx name="chime-positive" from={rootCue} durationInFrames={38} volume={0.28} />

      {/* Beat 12 SFX */}
      <Sfx name="thud-low" from={flawCue} volume={0.32} />
      <Sfx name="toggle-on" from={eliminatesCue} durationInFrames={32} volume={0.28} />
      <Sfx name="data-blip" from={enormousCue} volume={0.28} />
      <Sfx name="ping-radar" from={freshCue} durationInFrames={34} volume={0.26} />

      {/* Beat 13 SFX */}
      <Sfx name="chime-positive" from={insuranceCue} durationInFrames={36} volume={0.28} />
      <Sfx name="scale-up" from={eightCue} volume={0.28} />
      <Sfx name="scale-up" from={seventeenCue} volume={0.28} />
      <Sfx name="success-ding" from={firmwareCue} durationInFrames={34} volume={0.3} />

      {/* BEAT 10 (P10): One-Way Hash Chains (Winternitz Intuition) */}
      <SceneBeat window={win10}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* Top badge */}
          <g opacity={0.3 + exoticSpring * 0.7}>
            <rect x={80} y={36} width={560} height={48} rx={24} fill={TONE_STYLES.emerald.bg} stroke={TONE_STYLES.emerald.border} strokeWidth={2} />
            <text x={360} y={67} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
              SHA-256 / SHAKE ONLY · ZERO EXOTIC ALGEBRA
            </text>
          </g>

          {/* Column labels */}
          <text x={170} y={138} textAnchor="middle" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
            SECRET SEEDS
          </text>
          <text x={870} y={138} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
            ONE-WAY HASH CHAINS (H → H → H → H)
          </text>
          <text x={1565} y={138} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
            PUBLIC ENDPOINTS
          </text>

          {/* 3 horizontal hash chains */}
          {CHAIN_ROWS.map((row) => {
            const nodeXs = [170, 500, 830, 1160, 1565];
            return (
              <g key={row.label}>
                {/* Links between hops */}
                {[0, 1, 2, 3].map((seg) => (
                  <SvgLink
                    key={seg}
                    x1={nodeXs[seg] + 64}
                    y1={row.y}
                    x2={nodeXs[seg + 1] - 64}
                    y2={row.y}
                    progress={interpolate(chainDraw, [seg * 0.22, seg * 0.22 + 0.32], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })}
                    tone={forwardActive && seg >= row.revealIdx ? "cyan" : "emerald"}
                    strokeWidth={3.5}
                    arrow
                  />
                ))}

                {/* Forward verification packet from revealed node to endpoint */}
                {forwardActive ? (
                  <SvgPacket
                    x1={nodeXs[row.revealIdx] + 60}
                    y1={row.y}
                    x2={nodeXs[4] - 72}
                    y2={row.y}
                    progress={fwdPkt}
                    tone="cyan"
                    radius={9}
                  />
                ) : null}

                {/* Nodes along chain */}
                {nodeXs.map((nx, idx) => {
                  const isSeed = idx === 0;
                  const isEnd = idx === 4;
                  const isReveal = idx === row.revealIdx;
                  const revealed = isReveal && revealSpring > 0.2;
                  return (
                    <g key={idx}>
                      <rect
                        x={nx - (isEnd ? 92 : 58)}
                        y={row.y - 36}
                        width={isEnd ? 184 : 116}
                        height={72}
                        rx={16}
                        fill={
                          revealed
                            ? TONE_STYLES.amber.bg
                            : isEnd
                            ? TONE_STYLES.emerald.bg
                            : TOKENS.colors.surface
                        }
                        stroke={
                          revealed
                            ? TOKENS.colors.accentWarm
                            : isEnd
                            ? TOKENS.colors.accentEmerald
                            : isSeed
                            ? TONE_STYLES.rose.border
                            : TOKENS.colors.border
                        }
                        strokeWidth={revealed || isEnd ? 2.5 : 1.8}
                      />
                      <text
                        x={nx}
                        y={row.y + 8}
                        textAnchor="middle"
                        fill={
                          revealed
                            ? TOKENS.colors.accentWarm
                            : isEnd
                            ? TOKENS.colors.accentEmerald
                            : isSeed
                            ? TOKENS.colors.accentRose
                            : TOKENS.colors.textSecondary
                        }
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={isEnd ? 19 : 22}
                        fontWeight={800}
                      >
                        {isSeed
                          ? row.label
                          : isEnd
                          ? `PK_${row.label.slice(1)}`
                          : revealed
                          ? "REVEAL"
                          : `H${idx}`}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* Bottom One-Way Direction vs Blocked Reverse */}
          <g transform="translate(80, 725)">
            <line x1={0} y1={0} x2={1600} y2={0} stroke="rgba(255,255,255,0.1)" strokeWidth={1.5} />

            {/* Forward verify */}
            <g opacity={forwardActive ? 1 : 0.35}>
              <rect x={0} y={40} width={740} height={116} rx={20} fill={TONE_STYLES.cyan.bg} stroke={TONE_STYLES.cyan.border} strokeWidth={2} />
              <text x={36} y={90} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={25} fontWeight={800}>
                VERIFY: HASH FORWARD ────► MATCHES ENDPOINT ✓
              </text>
              <text x={36} y={128} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={20}>
                Anyone can step forward from the revealed signature link
              </text>
            </g>

            {/* Reverse blocked */}
            <g opacity={0.25 + invertSpring * 0.75} transform="translate(860, 40)">
              <rect x={0} y={0} width={740} height={116} rx={20} fill={TONE_STYLES.rose.bg} stroke={TOKENS.colors.accentRose} strokeWidth={2.5} />
              <text x={36} y={50} fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={25} fontWeight={800}>
                FORGE: INVERT BACKWARD ◄──|✕| IMPOSSIBLE
              </text>
              <text x={36} y={88} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={20}>
                One-way preimage resistance holds even against quantum search
              </text>
            </g>
          </g>
        </svg>
      </SceneBeat>

      {/* BEAT 11 (P11): One-Time Catch & Binary Merkle Tree */}
      <SceneBeat window={win11}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* Root Node (Apex) */}
          <g opacity={0.25 + rootSpring * 0.75}>
            <rect
              x={680}
              y={54}
              width={400}
              height={102}
              rx={22}
              fill={TONE_STYLES.emerald.bg}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={3}
            />
            <text x={880} y={98} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={26} fontWeight={800}>
              32-BYTE ROOT KEY
            </text>
            <text x={880} y={132} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={17}>
              COMMITS TO MILLIONS OF LEAVES
            </text>
          </g>

          {/* Tier 2 -> Root links */}
          <SvgLink x1={480} y1={284} x2={810} y2={162} progress={rootProg} tone="cyan" strokeWidth={3.5} arrow />
          <SvgLink x1={1280} y1={284} x2={950} y2={162} progress={rootProg} tone="emerald" strokeWidth={3} arrow />

          {/* Tier 2 nodes: H01, H23 */}
          {[
            { label: "H01", x: 480, active: true },
            { label: "H23", x: 1280, active: false },
          ].map((n) => (
            <g key={n.label} opacity={0.2 + tier2Prog * 0.8}>
              <rect
                x={n.x - 86}
                y={284}
                width={172}
                height={72}
                rx={16}
                fill={n.active && rootSpring > 0.2 ? TONE_STYLES.cyan.bg : TOKENS.colors.surface}
                stroke={n.active && rootSpring > 0.2 ? TOKENS.colors.accent : TONE_STYLES.emerald.border}
                strokeWidth={2}
              />
              <text x={n.x} y={328} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={800}>
                {n.label}
              </text>
            </g>
          ))}

          {/* Tier 1 -> Tier 2 links */}
          {[
            { x1: 280, x2: 455, auth: false },
            { x1: 680, x2: 505, auth: true },
            { x1: 1080, x2: 1255, auth: false },
            { x1: 1480, x2: 1305, auth: false },
          ].map((e, i) => (
            <SvgLink
              key={i}
              x1={e.x1}
              y1={488}
              x2={e.x2}
              y2={362}
              progress={tier2Prog}
              tone={e.auth && rootSpring > 0.2 ? "cyan" : "emerald"}
              strokeWidth={e.auth && rootSpring > 0.2 ? 4 : 2.5}
              arrow
            />
          ))}

          {/* Tier 1 nodes: H0..H3 */}
          {[280, 680, 1080, 1480].map((x, idx) => (
            <g key={x} opacity={0.2 + tier1Prog * 0.8}>
              <rect
                x={x - 74}
                y={488}
                width={148}
                height={68}
                rx={15}
                fill={idx === 1 && rootSpring > 0.2 ? TONE_STYLES.cyan.bg : TOKENS.colors.surface}
                stroke={idx === 1 && rootSpring > 0.2 ? TOKENS.colors.accent : TONE_STYLES.emerald.border}
                strokeWidth={2}
              />
              <text x={x} y={530} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                {`H${idx}`}
              </text>
            </g>
          ))}

          {/* Leaf -> Tier 1 links */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const lx = 180 + i * 200;
            const parentX = 280 + Math.floor(i / 2) * 400;
            const isAuth = i === 2;
            return (
              <SvgLink
                key={i}
                x1={lx}
                y1={704}
                x2={parentX + (i % 2 === 0 ? -24 : 24)}
                y2={562}
                progress={tier1Prog}
                tone={isAuth && rootSpring > 0.2 ? "cyan" : "emerald"}
                strokeWidth={isAuth && rootSpring > 0.2 ? 4 : 2.2}
                arrow
              />
            );
          })}

          {/* 8 Leaf One-Time Keys K0..K7 */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const lx = 180 + i * 200;
            const isActiveLeaf = i === 2 && rootSpring > 0.2;
            const isWarnLeaf = i === 0 && reuseWarn > 0.1;
            const op = i === 0 ? 1 : 0.2 + leavesReveal * 0.8;
            return (
              <g key={i} opacity={op}>
                <rect
                  x={lx - 72}
                  y={704}
                  width={144}
                  height={84}
                  rx={16}
                  fill={
                    isWarnLeaf
                      ? TONE_STYLES.rose.bg
                      : isActiveLeaf
                      ? TONE_STYLES.cyan.bg
                      : TOKENS.colors.surface
                  }
                  stroke={
                    isWarnLeaf
                      ? TOKENS.colors.accentRose
                      : isActiveLeaf
                      ? TOKENS.colors.accent
                      : TOKENS.colors.border
                  }
                  strokeWidth={isWarnLeaf || isActiveLeaf ? 2.8 : 1.6}
                />
                <text
                  x={lx}
                  y={744}
                  textAnchor="middle"
                  fill={isWarnLeaf ? TOKENS.colors.accentRose : isActiveLeaf ? TOKENS.colors.accent : TOKENS.colors.textPrimary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={23}
                  fontWeight={800}
                >
                  {`K${i}`}
                </text>
                <text
                  x={lx}
                  y={772}
                  textAnchor="middle"
                  fill={TOKENS.colors.textMuted}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={13}
                >
                  1-TIME KEY
                </text>
              </g>
            );
          })}

          {/* Reuse Warning Banner over K0 */}
          {reuseWarn > 0.04 ? (
            <g opacity={reuseWarn} transform="translate(80, 588)">
              <rect x={0} y={0} width={380} height={74} rx={16} fill={TOKENS.colors.surface} stroke={TOKENS.colors.accentRose} strokeWidth={2.5} />
              <text x={190} y={34} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                ✕ REUSING K0 = INSTANT FORGERY
              </text>
              <text x={190} y={59} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={16}>
                Exposes extra chain links to attackers
              </text>
            </g>
          ) : null}

          <text
            x={880}
            y={868}
            textAnchor="middle"
            fill={rootSpring > 0.2 ? TOKENS.colors.accent : TOKENS.colors.textSecondary}
            fontFamily={TOKENS.fonts.mono}
            fontSize={21}
            fontWeight={700}
          >
            {rootSpring > 0.2
              ? "ACTIVE LEAF K2 + SIBLING AUTH PATH → VERIFIES DIRECTLY TO 32-BYTE ROOT"
              : "PAIR NEIGHBORING LEAVES AND HASH UPWARD LAYER BY LAYER"}
          </text>
        </svg>
      </SceneBeat>

      {/* BEAT 12 (P12): Stateless SLH-DSA (SPHINCS+ · FIPS 205) Hypertree */}
      <SceneBeat window={win12}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* Top-left Standard Pill */}
          <rect x={60} y={32} width={480} height={46} rx={23} fill={TONE_STYLES.emerald.bg} stroke={TONE_STYLES.emerald.border} strokeWidth={2} />
          <text x={300} y={62} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
            SLH-DSA (SPHINCS+) · FIPS 205
          </text>

          {/* Left side: Stateful XMSS Warning vs Stateless Upgrade */}
          <g transform="translate(60, 150)">
            <g opacity={Math.max(0.22, flawSpring * (1 - statelessSpring * 0.65))}>
              <rect x={0} y={0} width={450} height={196} rx={22} fill={TONE_STYLES.rose.bg} stroke={TONE_STYLES.rose.border} strokeWidth={2} />
              <text x={28} y={44} fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                EARLY STATEFUL (XMSS)
              </text>
              <text x={28} y={92} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={28} fontWeight={700}>
                Backup Rollback = Fatal
              </text>
              <text x={28} y={132} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={19}>
                Must track every used leaf index forever.
              </text>
              <text x={28} y={162} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={19}>
                One VM snapshot restore breaks security!
              </text>
            </g>

            <g transform="translate(0, 250)" opacity={0.2 + statelessSpring * 0.8}>
              <rect x={0} y={0} width={450} height={216} rx={22} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} />
              <text x={28} y={46} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                ✓ STATELESS DESIGN
              </text>
              <text x={28} y={96} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={30} fontWeight={700}>
                Zero Counters Needed
              </text>
              <text x={28} y={138} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={19}>
                2⁶⁴+ bottom leaves + FORS few-time sets.
              </text>
              <text x={28} y={170} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={19}>
                Pseudo-random leaf pick makes collision impossible.
              </text>
            </g>
          </g>

          {/* Right Hero: 3-Tier Stacked Hypertree Pyramid + FORS Forest Base */}
          <g transform="translate(610, 64)">
            {/* Single 32-Byte Root at top */}
            <rect x={390} y={0} width={300} height={58} rx={16} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} />
            <text x={540} y={37} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
              32-BYTE PUBLIC ROOT
            </text>

            {/* Tier 1 mini Merkle triangle */}
            <g opacity={0.3 + hyperProg * 0.7}>
              <polygon
                points="540,70 430,220 650,220"
                fill="rgba(52, 211, 153, 0.08)"
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth={2.2}
              />
              <text x={540} y={175} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
                TOP MERKLE TREE
              </text>

              {/* Tier 2 mini Merkle triangles */}
              {[280, 540, 800].map((cx, i) => (
                <g key={cx}>
                  <polygon
                    points={`${cx},266 ${cx - 106},420 ${cx + 106},420`}
                    fill={i === 2 && beamProg > 0.2 ? TONE_STYLES.cyan.bg : "rgba(52, 211, 153, 0.06)"}
                    stroke={i === 2 && beamProg > 0.2 ? TOKENS.colors.accent : TONE_STYLES.emerald.border}
                    strokeWidth={2}
                  />
                  <text x={cx} y={380} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                    {`MID TREE ${i + 1}`}
                  </text>
                </g>
              ))}

              {/* Tier 3 lower Merkle triangles */}
              {[150, 345, 540, 735, 930].map((cx, i) => (
                <g key={cx}>
                  <polygon
                    points={`${cx},468 ${cx - 82},608 ${cx + 82},608`}
                    fill={i === 3 && beamProg > 0.2 ? TONE_STYLES.cyan.bg : "rgba(52, 211, 153, 0.05)"}
                    stroke={i === 3 && beamProg > 0.2 ? TOKENS.colors.accent : "rgba(52, 211, 153, 0.35)"}
                    strokeWidth={1.8}
                  />
                </g>
              ))}

              {/* Connector links between tiers */}
              <SvgLink x1={590} y1={220} x2={800} y2={266} progress={hyperProg} tone="cyan" strokeWidth={3} />
              <SvgLink x1={770} y1={420} x2={735} y2={468} progress={hyperProg} tone="cyan" strokeWidth={3} />

              {/* Vast bottom FORS few-time band */}
              <rect
                x={30}
                y={648}
                width={1020}
                height={110}
                rx={20}
                fill={TONE_STYLES.amber.bg}
                stroke={TONE_STYLES.amber.border}
                strokeWidth={2.2}
              />
              <text x={540} y={692} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={23} fontWeight={800}>
                FORS FEW-TIME SIGNATURE FOREST · 2⁶⁴+ BOTTOM LEAVES
              </text>
              <text x={540} y={730} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={17}>
                Trillions upon trillions of addressable leaves — each signed up the hypertree
              </text>
            </g>

            {/* Pseudo-random message hash laser & glowing verification spine upward */}
            {beamProg > 0.05 ? (
              <g>
                <SvgLink x1={735} y1={840} x2={735} y2={762} progress={beamProg} tone="cyan" strokeWidth={4} arrow />
                <text x={735} y={874} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                  H(msg) → FRESH RANDOM LEAF
                </text>
                <SvgLink x1={735} y1={648} x2={735} y2={470} progress={beamProg} tone="cyan" strokeWidth={4.5} />
                <SvgLink x1={800} y1={418} x2={800} y2={266} progress={beamProg} tone="cyan" strokeWidth={4.5} />
                <SvgLink x1={540} y1={220} x2={540} y2={62} progress={beamProg} tone="cyan" strokeWidth={4.5} arrow />
                <SvgPacket x1={735} y1={646} x2={540} y2={66} progress={beamPkt} tone="cyan" radius={10} />
              </g>
            ) : null}
          </g>
        </svg>
      </SceneBeat>

      {/* BEAT 13 (P13): Tiny Keys vs Heavy Signatures (Spacious Trade-Off, Single-Line Title) */}
      <SceneBeat window={win13}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
          <SectionTitle title="SLH-DSA: Maximum Confidence, Heavy Payloads" tone="emerald" />

          {/* Open proportional visual comparison */}
          <div style={{ display: "flex", flexDirection: "column", gap: 36, flex: 1, justifyContent: "center" }}>
            {/* Tiny Public Key */}
            <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
              <div style={{ width: 290, fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                Public Key
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div
                  style={{
                    width: 24,
                    height: 52,
                    borderRadius: 12,
                    backgroundColor: TOKENS.colors.accentEmerald,
                    boxShadow: shieldSpring > 0.2 ? `0 0 28px ${TOKENS.colors.accentEmeraldGlow}` : "none",
                  }}
                />
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 34, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                  32 Bytes
                </span>
                {shieldSpring > 0.1 ? (
                  <span style={{ opacity: shieldSpring }}>
                    <Pill tone="emerald" size="md">
                      ULTIMATE INSURANCE POLICY
                    </Pill>
                  </span>
                ) : null}
              </div>
            </div>

            {/* Compact Signature ~7.9 KB */}
            <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
              <div style={{ width: 290 }}>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                  Compact Mode
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textMuted }}>
                  SLH-DSA-128s
                </div>
              </div>
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 20 }}>
                <div
                  style={{
                    width: `${Math.max(4, compactBar * 46)}%`,
                    height: 56,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `2.5px solid ${TOKENS.colors.accentWarm}`,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 20,
                    overflow: "hidden",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: TOKENS.colors.accentWarm, whiteSpace: "nowrap" }}>
                    7,856 Bytes (~8 KB)
                  </span>
                </div>
              </div>
            </div>

            {/* Fast Signature ~17.1 KB */}
            <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
              <div style={{ width: 290 }}>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                  Fast Mode
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textMuted }}>
                  SLH-DSA-128f
                </div>
              </div>
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 20 }}>
                <div
                  style={{
                    width: `${Math.max(4, fastBar * 96)}%`,
                    height: 56,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `2.5px solid ${TOKENS.colors.accentWarm}`,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 20,
                    overflow: "hidden",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: TOKENS.colors.accentWarm, whiteSpace: "nowrap" }}>
                    17,088 Bytes (~17 KB · Thousands of hash calls)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Use-Case Fit Strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 28,
              borderTop: "1px solid rgba(255,255,255,0.1)",
              opacity: 0.25 + useCasesSpring * 0.75,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
                IDEAL FOR:
              </span>
              <Pill tone="emerald" size="md">
                ✓ FIRMWARE SIGNING
              </Pill>
              <Pill tone="emerald" size="md">
                ✓ ROOT CA CERTIFICATES
              </Pill>
              <Pill tone="emerald" size="md">
                ✓ LONG-LIVED ARCHIVES
              </Pill>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.accentRose }}>
                HEAVY FOR:
              </span>
              <Pill tone="rose" size="md">
                ✕ HIGH-TPS TLS TRAFFIC
              </Pill>
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
