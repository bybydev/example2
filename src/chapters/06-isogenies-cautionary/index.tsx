import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink, SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const GRAPH_NODES = [
  { id: "E0", x: 240, y: 480, label: "E₀" },
  { id: "A1", x: 520, y: 240, label: "E₁" },
  { id: "A2", x: 880, y: 190, label: "E₂" },
  { id: "A3", x: 1210, y: 270, label: "E₃" },
  { id: "B1", x: 510, y: 710, label: "E₄" },
  { id: "B2", x: 890, y: 750, label: "E₅" },
  { id: "B3", x: 1220, y: 660, label: "E₆" },
  { id: "M1", x: 640, y: 470, label: "" },
  { id: "M2", x: 980, y: 470, label: "" },
  { id: "M3", x: 380, y: 310, label: "" },
  { id: "M4", x: 390, y: 650, label: "" },
  { id: "EAB", x: 1500, y: 475, label: "E_AB" },
];

const GRAPH_BG_EDGES: Array<[number, number]> = [
  [0, 9],
  [9, 1],
  [0, 10],
  [10, 4],
  [0, 7],
  [7, 1],
  [7, 4],
  [7, 8],
  [8, 2],
  [8, 5],
  [8, 3],
  [8, 6],
  [1, 2],
  [2, 3],
  [3, 11],
  [4, 5],
  [5, 6],
  [6, 11],
  [2, 7],
  [5, 7],
  [9, 7],
  [10, 7],
];

export const IsogeniesCautionaryChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = chapter.startFrame;

  const [p18, p19, p20] = clips;
  const r18 = clipRange(p18, c0, 0, 900);
  const r19 = clipRange(p19, c0, r18.end, 920);
  const r20 = clipRange(p20, c0, r19.end, 900);

  // P18 cues
  const finalistCue = cueFrame(p18, "finalist", 400, c0);
  const nodeCue = cueFrame(p18, "node", 560, c0);
  const walkCue = cueFrame(p18, "walk", 720, c0);
  const convergeCue = cueFrame(p18, "converge", 850, c0);

  // P19 cues
  const collapsedCue = cueFrame(p19, "collapsed", 260, c0);
  const theoremCue = cueFrame(p19, "theorem", 460, c0);
  const auxiliaryCue = cueFrame(p19, "auxiliary", 660, c0);
  const shortcutCue = cueFrame(p19, "shortcut", 760, c0);
  const laptopCue = cueFrame(p19, "laptop", 880, c0);

  // P20 cues
  const classicalCue = cueFrame(p20, "classical", 210, c0);
  const youngCue = cueFrame(p20, "young", 390, c0);
  const latticesCue = cueFrame(p20, "lattices", 660, c0);
  const codesCue = cueFrame(p20, "codes", 740, c0);
  const hashesCue = cueFrame(p20, "hashes", 820, c0);

  const win18 = sceneWindow(frame, r18.start, r18.end);
  const win19 = sceneWindow(frame, r19.start, r19.end);
  const win20 = sceneWindow(frame, r20.start, r20.end, { keepAtEnd: true });

  // Beat 18 states
  const sikeBadge = springAt(frame, fps, finalistCue);
  const nodeZoom = springAt(frame, fps, nodeCue);
  const walkProg = progressBetween(frame, walkCue, walkCue + 54);
  const convergeSpring = springAt(frame, fps, convergeCue);

  // Beat 19 collapse states
  const collapsed = frame >= collapsedCue;
  const collapseFade = fadeIn(frame, collapsedCue, 14);
  const theoremSpring = springAt(frame, fps, theoremCue);
  const auxSpring = springAt(frame, fps, auxiliaryCue);
  const shortcutDraw = progressBetween(frame, shortcutCue, shortcutCue + 28);
  const laptopSpring = springAt(frame, fps, laptopCue);

  // Beat 20 diversity pillars
  const ghostFade = fadeIn(frame, classicalCue, 16);
  const youngDots = fadeIn(frame, youngCue, 14);
  const pLat = springAt(frame, fps, latticesCue);
  const pCode = springAt(frame, fps, codesCue);
  const pHash = springAt(frame, fps, hashesCue);

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="rose">
      {/* Beat 18 SFX */}
      <Sfx name="pop-in" from={finalistCue} volume={0.3} />
      <Sfx name="click-subtle" from={nodeCue} volume={0.28} />
      <Sfx name="data-blip" from={walkCue} volume={0.28} />
      <Sfx name="chime-positive" from={convergeCue} durationInFrames={36} volume={0.28} />

      {/* Beat 19 SFX — long tape-stop trimmed! */}
      <Sfx name="tape-stop" from={collapsedCue} durationInFrames={34} volume={0.3} />
      <Sfx name="thud-low" from={collapsedCue + 4} volume={0.34} />
      <Sfx name="marker-draw" from={theoremCue} volume={0.3} />
      <Sfx name="glitch-short" from={auxiliaryCue} volume={0.32} />
      <Sfx name="whoosh-fast" from={shortcutCue} durationInFrames={34} volume={0.3} />
      <Sfx name="error-buzz" from={laptopCue} volume={0.34} />

      {/* Beat 20 SFX */}
      <Sfx name="click-subtle" from={classicalCue} volume={0.28} />
      <Sfx name="pop-in" from={youngCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={latticesCue} volume={0.3} />
      <Sfx name="magnetic-snap" from={codesCue} volume={0.3} />
      <Sfx name="chime-positive" from={hashesCue} durationInFrames={38} volume={0.3} />

      {/* BEAT 18 (P18): Supersingular Isogeny Graph & Dream of 330 B Keys */}
      <SceneBeat window={win18}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          <text x={70} y={66} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={700} letterSpacing="0.08em">
            SUPERSINGULAR ELLIPTIC CURVE ISOGENY GRAPH
          </text>

          {/* Gleaming SIKE 330 B Key Badge */}
          <g opacity={0.25 + sikeBadge * 0.75} transform="translate(1260, 28)">
            <rect x={0} y={0} width={430} height={60} rx={30} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2.5} />
            <text x={215} y={38} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
              SIKE · ONLY 330 B KEY!
            </text>
          </g>

          {/* Background tangled expander graph edges */}
          {GRAPH_BG_EDGES.map(([a, b], idx) => (
            <line
              key={idx}
              x1={GRAPH_NODES[a].x}
              y1={GRAPH_NODES[a].y}
              x2={GRAPH_NODES[b].x}
              y2={GRAPH_NODES[b].y}
              stroke="rgba(168, 184, 206, 0.22)"
              strokeWidth={2}
            />
          ))}

          {/* Alice's Cyan Secret Walk (E0 -> E1 -> E2 -> E3 -> E_AB) */}
          {[
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 11],
          ].map(([a, b], seg) => (
            <SvgLink
              key={`a-${seg}`}
              x1={GRAPH_NODES[a].x}
              y1={GRAPH_NODES[a].y}
              x2={GRAPH_NODES[b].x}
              y2={GRAPH_NODES[b].y}
              progress={interpolate(walkProg, [seg * 0.23, seg * 0.23 + 0.3], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
              tone="cyan"
              strokeWidth={5}
              arrow
            />
          ))}

          {/* Bob's Amber Secret Walk (E0 -> E4 -> E5 -> E6 -> E_AB) */}
          {[
            [0, 4],
            [4, 5],
            [5, 6],
            [6, 11],
          ].map(([a, b], seg) => (
            <SvgLink
              key={`b-${seg}`}
              x1={GRAPH_NODES[a].x}
              y1={GRAPH_NODES[a].y}
              x2={GRAPH_NODES[b].x}
              y2={GRAPH_NODES[b].y}
              progress={interpolate(walkProg, [seg * 0.23, seg * 0.23 + 0.3], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
              tone="amber"
              strokeWidth={5}
              arrow
            />
          ))}

          {/* Graph Nodes */}
          {GRAPH_NODES.map((n) => {
            const isOrigin = n.id === "E0";
            const isShared = n.id === "EAB";
            const isAlice = n.id.startsWith("A");
            const isBob = n.id.startsWith("B");
            const r = isOrigin ? 48 : isShared ? 54 : n.label ? 30 : 14;
            return (
              <g key={n.id}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={r}
                  fill={
                    isShared && convergeSpring > 0.2
                      ? TONE_STYLES.emerald.bg
                      : isOrigin
                      ? TONE_STYLES.cyan.bg
                      : TOKENS.colors.surface
                  }
                  stroke={
                    isShared && convergeSpring > 0.2
                      ? TOKENS.colors.accentEmerald
                      : isAlice && walkProg > 0.2
                      ? TOKENS.colors.accent
                      : isBob && walkProg > 0.2
                      ? TOKENS.colors.accentWarm
                      : isOrigin
                      ? TOKENS.colors.accent
                      : "rgba(255,255,255,0.28)"
                  }
                  strokeWidth={isOrigin || isShared ? 3.5 : 2}
                />
                {n.label ? (
                  <text
                    x={n.x}
                    y={n.y + 8}
                    textAnchor="middle"
                    fill={
                      isShared && convergeSpring > 0.2
                        ? TOKENS.colors.accentEmerald
                        : TOKENS.colors.textPrimary
                    }
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={isOrigin || isShared ? 24 : 18}
                    fontWeight={800}
                  >
                    {n.label}
                  </text>
                ) : null}
              </g>
            );
          })}

          {/* Mini Elliptic Curve Node Callout on nodeCue */}
          {nodeZoom > 0.05 ? (
            <g opacity={nodeZoom} transform="translate(70, 620)">
              <rect x={0} y={0} width={330} height={190} rx={20} fill="rgba(19, 27, 46, 0.92)" stroke={TONE_STYLES.cyan.border} strokeWidth={2} />
              <text x={24} y={36} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={800}>
                EACH NODE = AN ELLIPTIC CURVE
              </text>
              {/* Classic elliptic curve loop SVG */}
              <path
                d="M 55 112 C 55 82 95 82 95 112 C 95 142 55 142 55 112 M 130 112 C 130 68 188 58 265 56 M 130 112 C 130 156 188 166 265 168"
                fill="none"
                stroke={TOKENS.colors.accent}
                strokeWidth={3.5}
                strokeLinecap="round"
              />
              <text x={165} y={176} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={15}>
                y² = x³ + ax + b
              </text>
            </g>
          ) : null}

          {/* Path Legends */}
          <text x={880} y={134} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800} opacity={walkProg}>
            ALICE&apos;S SECRET WALK (CYAN)
          </text>
          <text x={880} y={846} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800} opacity={walkProg}>
            BOB&apos;S SECRET WALK (AMBER)
          </text>
        </svg>
      </SceneBeat>

      {/* BEAT 19 (P19): July 2022 — The Castryck-Decru Classical Laptop Break */}
      <SceneBeat window={win19}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          <rect
            x={70}
            y={32}
            width={690}
            height={48}
            rx={24}
            fill={collapsed ? TONE_STYLES.rose.bg : TONE_STYLES.cyan.bg}
            stroke={collapsed ? TOKENS.colors.accentRose : TONE_STYLES.cyan.border}
            strokeWidth={2}
          />
          <text
            x={415}
            y={63}
            textAnchor="middle"
            fill={collapsed ? TOKENS.colors.accentRose : TOKENS.colors.accent}
            fontFamily={TOKENS.fonts.mono}
            fontSize={20}
            fontWeight={800}
          >
            {collapsed
              ? "JULY 2022 · CLASSICAL ATTACK (NO QUANTUM COMPUTER!)"
              : "SIKE · NIST ROUND 4 FINALIST (330 B KEYS)"}
          </text>

          {/* Dimmed SIKE graph backdrop */}
          <g opacity={collapsed ? 0.3 : 0.72}>
            {GRAPH_BG_EDGES.map(([a, b], idx) => (
              <line
                key={idx}
                x1={GRAPH_NODES[a].x}
                y1={GRAPH_NODES[a].y}
                x2={GRAPH_NODES[b].x}
                y2={GRAPH_NODES[b].y}
                stroke={collapsed ? "rgba(251, 113, 133, 0.35)" : "rgba(56, 189, 248, 0.35)"}
                strokeWidth={2}
              />
            ))}
            {GRAPH_NODES.map((n) => (
              <circle
                key={n.id}
                cx={n.x}
                cy={n.y}
                r={n.id === "E0" || n.id === "EAB" ? 44 : 18}
                fill={TOKENS.colors.surface}
                stroke={collapsed ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                strokeWidth={2.5}
              />
            ))}
          </g>

          {/* Origin & Target labels staying crisp */}
          <text x={240} y={488} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={800}>
            E₀
          </text>
          <text x={1500} y={483} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
            E_AB
          </text>

          {/* Auxiliary Torsion Points pulsing in rose */}
          {auxSpring > 0.05 ? (
            <g opacity={auxSpring}>
              {[
                { x: 520, y: 240 },
                { x: 510, y: 710 },
                { x: 1210, y: 270 },
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r={34} fill={TONE_STYLES.rose.bg} stroke={TOKENS.colors.accentRose} strokeWidth={3} />
                  <text x={pt.x} y={pt.y + 6} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={800}>
                    P,Q
                  </text>
                </g>
              ))}
              <rect x={440} y={536} width={450} height={74} rx={16} fill="rgba(19, 27, 46, 0.94)" stroke={TOKENS.colors.accentRose} strokeWidth={2.2} />
              <text x={665} y={569} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                AUXILIARY TORSION POINTS
              </text>
              <text x={665} y={596} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={17}>
                Extra helper hints leaked hidden path geometry!
              </text>
            </g>
          ) : null}

          {/* Higher-Dimensional Gluing Shortcut Arc (Kani's Theorem 1997) */}
          <SvgPathDraw
            d="M 284 460 C 560 90, 1180 90, 1458 456"
            progress={shortcutDraw}
            tone="rose"
            strokeWidth={7}
          />
          {theoremSpring > 0.05 ? (
            <g opacity={theoremSpring} transform="translate(650, 116)">
              <rect x={0} y={0} width={460} height={76} rx={18} fill="rgba(19, 27, 46, 0.94)" stroke={TOKENS.colors.accentRose} strokeWidth={2.2} />
              <text x={230} y={34} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                CASTRYCK &amp; DECRU (2022)
              </text>
              <text x={230} y={62} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={16}>
                Kani&apos;s Theorem (1997) · Higher-D Shortcut
              </text>
            </g>
          ) : null}

          {/* Ordinary Laptop Cracking SIKE in ~1 Hour */}
          {laptopSpring > 0.05 ? (
            <g opacity={laptopSpring} transform={`translate(960, 680) scale(${0.86 + laptopSpring * 0.14})`}>
              <rect x={0} y={0} width={720} height={210} rx={24} fill={TOKENS.colors.surface} stroke={TOKENS.colors.accentRose} strokeWidth={3} />
              {/* Custom crisp laptop SVG icon */}
              <g transform="translate(36, 48)">
                <rect x={14} y={8} width={116} height={76} rx={8} fill={TOKENS.colors.surfaceMuted} stroke={TOKENS.colors.accentRose} strokeWidth={3} />
                <path d="M 0 92 H 144 L 136 106 H 8 Z" fill={TOKENS.colors.accentRose} opacity={0.85} />
                <text x={72} y={54} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                  00:58
                </text>
              </g>
              <text x={212} y={76} fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={28} fontWeight={800}>
                SIKE: BROKEN IN ~1 HOUR
              </text>
              <text x={212} y={120} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={28} fontWeight={700}>
                1 Standard CPU Core · Ordinary Laptop
              </text>
              <text x={212} y={164} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={21}>
                Zero quantum hardware required — pure classical math
              </text>
            </g>
          ) : null}

          {/* Subtle collapse flash border */}
          <rect
            x={10}
            y={10}
            width={1740}
            height={952}
            rx={28}
            fill="none"
            stroke={TOKENS.colors.accentRose}
            strokeWidth={3}
            opacity={collapseFade * 0.28}
          />
        </svg>
      </SceneBeat>

      {/* BEAT 20 (P20): Mathematical Diversity Architectural Pillars (Single-Line Title) */}
      <SceneBeat window={win20}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
          <SectionTitle title="The Real Defense: Mathematical Diversity" tone="emerald" />

          <svg viewBox="0 0 1760 760" width="100%" height={760} style={{ display: "block" }}>
            {/* Top Internet Security Beam supported by 3 independent pillars */}
            <rect
              x={80}
              y={54}
              width={1180}
              height={110}
              rx={24}
              fill={pHash > 0.3 ? TONE_STYLES.emerald.bg : TOKENS.colors.surface}
              stroke={pHash > 0.3 ? TOKENS.colors.accentEmerald : TOKENS.colors.borderStrong}
              strokeWidth={3}
            />
            <text x={670} y={104} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={38} fontWeight={700}>
              RESILIENT INTERNET SECURITY
            </text>
            <text x={670} y={142} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700} letterSpacing="0.08em">
              NEVER BET EVERYTHING ON ONE MATHEMATICAL ASSUMPTION
            </text>

            {/* 3 Independent Active Pillars */}
            {[
              {
                x: 80,
                num: "01",
                title: "Lattices",
                role: "DAILY SPEED",
                spec: "ML-KEM · ML-DSA · FN-DSA",
                tone: "cyan" as const,
                prog: pLat,
              },
              {
                x: 486,
                num: "02",
                title: "Error Codes",
                role: "KEM BACKUP",
                spec: "HQC · Classic McEliece",
                tone: "amber" as const,
                prog: pCode,
              },
              {
                x: 892,
                num: "03",
                title: "Hash Trees",
                role: "SIG FORTRESS",
                spec: "SLH-DSA (SPHINCS+)",
                tone: "emerald" as const,
                prog: pHash,
              },
            ].map((p) => {
              const t = TONE_STYLES[p.tone];
              const op = 0.25 + p.prog * 0.75;
              return (
                <g key={p.num} transform={`translate(${p.x}, 188)`} opacity={op}>
                  <rect
                    x={0}
                    y={0}
                    width={368}
                    height={460}
                    rx={24}
                    fill={TOKENS.colors.surface}
                    stroke={p.prog > 0.2 ? t.main : TOKENS.colors.border}
                    strokeWidth={p.prog > 0.2 ? 3 : 1.5}
                  />
                  {/* Top colored pillar capital bar */}
                  <rect x={0} y={0} width={368} height={14} rx={7} fill={t.main} />
                  <text x={36} y={76} fill={t.main} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                    {`PILLAR ${p.num}`}
                  </text>
                  <text x={36} y={142} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={44} fontWeight={700}>
                    {p.title}
                  </text>
                  <rect x={36} y={176} width={220} height={42} rx={21} fill={t.bg} stroke={t.border} strokeWidth={1.5} />
                  <text x={146} y={204} textAnchor="middle" fill={t.main} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                    {p.role}
                  </text>
                  <text x={36} y={286} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={700}>
                    {p.spec}
                  </text>
                  {/* Maturity indicator dots */}
                  <g transform="translate(36, 360)" opacity={0.3 + youngDots * 0.7}>
                    <text x={0} y={0} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                      INDEPENDENT MATH
                    </text>
                    <rect x={0} y={18} width={296} height={12} rx={6} fill={t.bg} />
                    <rect x={0} y={18} width={296 * p.prog} height={12} rx={6} fill={t.main} />
                  </g>
                </g>
              );
            })}

            {/* Right-side fractured Ghost 4th Column: SIKE Lesson Learned */}
            <g transform="translate(1330, 188)" opacity={0.22 + ghostFade * 0.55}>
              <rect
                x={0}
                y={0}
                width={350}
                height={460}
                rx={24}
                fill="rgba(251, 113, 133, 0.04)"
                stroke={TONE_STYLES.rose.border}
                strokeWidth={2}
                strokeDasharray="10 8"
              />
              <text x={34} y={76} fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                LESSON LEARNED
              </text>
              <text x={34} y={138} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.display} fontSize={38} fontWeight={700}>
                SIKE (Isogeny)
              </text>
              <line x1={30} y1={124} x2={300} y2={124} stroke={TOKENS.colors.accentRose} strokeWidth={4} />
              <text x={34} y={208} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={21}>
                Broken classically in 2022.
              </text>
              <text x={34} y={250} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={21}>
                Proved why young math
              </text>
              <text x={34} y={282} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={21}>
                needs fallback families!
              </text>
              <text
                x={34}
                y={390}
                fill={TOKENS.colors.accentWarm}
                fontFamily={TOKENS.fonts.handwritten}
                fontSize={36}
                fontWeight={700}
              >
                Backup math saves us!
              </text>
            </g>
          </svg>
        </div>
      </SceneBeat>
    </Stage>
  );
};
