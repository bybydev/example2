import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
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
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const MATRIX_ROWS = [
  {
    name: "X25519 / Ed25519",
    family: "Classical ECC",
    pkLabel: "32 B",
    pkLog: 0.1,
    artLabel: "64 B",
    artLog: 0.14,
    speed: 5,
    broken: true,
    tone: "rose" as const,
  },
  {
    name: "ML-KEM-768",
    family: "Lattice KEM · FIPS 203",
    pkLabel: "1.2 KB",
    pkLog: 0.42,
    artLabel: "1.1 KB CT",
    artLog: 0.4,
    speed: 5,
    broken: false,
    tone: "cyan" as const,
  },
  {
    name: "ML-DSA-65",
    family: "Lattice Sig · FIPS 204",
    pkLabel: "2.0 KB",
    pkLog: 0.48,
    artLabel: "3.3 KB Sig",
    artLog: 0.56,
    speed: 4,
    broken: false,
    tone: "cyan" as const,
  },
  {
    name: "HQC-128",
    family: "Code KEM · 2025 Backup",
    pkLabel: "2.2 KB",
    pkLog: 0.5,
    artLabel: "4.5 KB CT",
    artLog: 0.62,
    speed: 3,
    broken: false,
    tone: "amber" as const,
  },
  {
    name: "Classic McEliece",
    family: "Code KEM · 1978 Fortress",
    pkLabel: "261 KB",
    pkLog: 0.96,
    artLabel: "96 B CT",
    artLog: 0.18,
    speed: 4,
    broken: false,
    tone: "amber" as const,
  },
  {
    name: "SLH-DSA-128s",
    family: "Hash Sig · FIPS 205",
    pkLabel: "32 B",
    pkLog: 0.1,
    artLabel: "7.9 KB Sig",
    artLog: 0.78,
    speed: 2,
    broken: false,
    tone: "emerald" as const,
  },
];

export const TradeoffsRolloutChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = chapter.startFrame;

  const [p21, p22, p23] = clips;
  const r21 = clipRange(p21, c0, 0, 900);
  const r22 = clipRange(p22, c0, r21.end, 880);
  const r23 = clipRange(p23, c0, r22.end, 920);

  // P21 cues
  const erasesCue = cueFrame(p21, "erases", 340, c0);
  const sweetCue = cueFrame(p21, "sweet", 450, c0);
  const payloadsCue = cueFrame(p21, "payloads", 590, c0);
  const confidenceCue = cueFrame(p21, "confidence", 690, c0);
  const flipsCue = cueFrame(p21, "flips", 810, c0);

  // P22 cues
  const hybridCue = cueFrame(p22, "hybrid", 200, c0);
  const mixedCue = cueFrame(p22, "mixed", 490, c0);
  const crackedCue = cueFrame(p22, "cracked", 650, c0);
  const holdsCue = cueFrame(p22, "holds", 820, c0);

  // P23 cues
  const negotiateCue = cueFrame(p23, "negotiate", 210, c0);
  const signalCue = cueFrame(p23, "Signal", 410, c0);
  const agilityCue = cueFrame(p23, "agility", 660, c0);
  const liveCue = cueFrame(p23, "live", 860, c0);

  const win21 = sceneWindow(frame, r21.start, r21.end);
  const win22 = sceneWindow(frame, r22.start, r22.end);
  const win23 = sceneWindow(frame, r23.start, r23.end, { keepAtEnd: true });

  // Beat 21 row reveals
  const rowProgs = [
    springAt(frame, fps, erasesCue),
    springAt(frame, fps, sweetCue),
    springAt(frame, fps, sweetCue + 10),
    springAt(frame, fps, payloadsCue),
    springAt(frame, fps, confidenceCue),
    springAt(frame, fps, flipsCue),
  ];

  // Beat 22 Hybrid KDF states
  const hybridSpring = springAt(frame, fps, hybridCue);
  const mixedProg = progressBetween(frame, mixedCue, mixedCue + 26);
  const pktEcc = pulse(frame, hybridCue, 44);
  const pktPq = pulse(frame, hybridCue + 10, 44);
  const pktSession = pulse(frame, mixedCue, 38);
  const testPqFault = frame >= crackedCue && frame < holdsCue;
  const testEccFault = frame >= holdsCue;

  // Beat 23 Shipping & Crypto-Agility states
  const webLive = springAt(frame, fps, negotiateCue);
  const msgLive = springAt(frame, fps, signalCue);
  const swapProg = progressBetween(frame, agilityCue, agilityCue + 40);
  const readySpring = springAt(frame, fps, liveCue);

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 21 SFX */}
      <Sfx name="error-buzz" from={erasesCue} volume={0.3} />
      <Sfx name="scale-up" from={sweetCue} volume={0.28} />
      <Sfx name="pop-in" from={payloadsCue} volume={0.3} />
      <Sfx name="thud-low" from={confidenceCue} volume={0.32} />
      <Sfx name="chime-positive" from={flipsCue} durationInFrames={36} volume={0.28} />

      {/* Beat 22 SFX */}
      <Sfx name="magnetic-snap" from={hybridCue} volume={0.32} />
      <Sfx name="data-blip" from={mixedCue} volume={0.28} />
      <Sfx name="click-subtle" from={crackedCue} volume={0.3} />
      <Sfx name="success-ding" from={holdsCue} durationInFrames={34} volume={0.32} />

      {/* Beat 23 SFX */}
      <Sfx name="pop-in" from={negotiateCue} volume={0.3} />
      <Sfx name="pop-in" from={signalCue} volume={0.3} />
      <Sfx name="magnetic-snap" from={agilityCue} volume={0.32} />
      <Sfx name="chime-positive" from={liveCue} durationInFrames={38} volume={0.3} />

      {/* BEAT 21 (P21): Four-Family Trade-Off Matrix (Log Scale, No SectionTitle) */}
      <SceneBeat window={win21}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* Column headers */}
          <text x={50} y={64} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800} letterSpacing="0.08em">
            ALGORITHM (128-BIT SECURITY)
          </text>
          <text x={520} y={64} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800} letterSpacing="0.08em">
            PUBLIC KEY (LOG SCALE)
          </text>
          <text x={1060} y={64} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800} letterSpacing="0.08em">
            CIPHERTEXT / SIGNATURE
          </text>
          <text x={1560} y={64} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800} letterSpacing="0.08em">
            SPEED
          </text>
          <line x1={50} y1={84} x2={1710} y2={84} stroke="rgba(255,255,255,0.16)" strokeWidth={2} />

          {/* 6 algorithm comparison rows */}
          {MATRIX_ROWS.map((row, idx) => {
            const t = TONE_STYLES[row.tone];
            const y = 122 + idx * 136;
            const active = rowProgs[idx];
            const barScale = 0.25 + active * 0.75;
            return (
              <g key={row.name} transform={`translate(50, ${y})`} opacity={0.35 + active * 0.65}>
                {/* Subtle row divider */}
                {idx > 0 ? (
                  <line x1={0} y1={-22} x2={1660} y2={-22} stroke="rgba(255,255,255,0.07)" strokeWidth={1.5} />
                ) : null}

                {/* Name + family */}
                <text x={0} y={34} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={30} fontWeight={700}>
                  {row.name}
                </text>
                {row.broken && active > 0.2 ? (
                  <line x1={-4} y1={24} x2={290} y2={24} stroke={TOKENS.colors.accentRose} strokeWidth={3.5} />
                ) : null}
                <text x={0} y={66} fill={t.main} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700}>
                  {row.family}
                </text>

                {/* Public Key Log Bar */}
                <g transform="translate(470, 14)">
                  <rect x={0} y={0} width={450} height={44} rx={12} fill="rgba(255,255,255,0.04)" />
                  <rect
                    x={0}
                    y={0}
                    width={Math.max(18, 450 * row.pkLog * barScale)}
                    height={44}
                    rx={12}
                    fill={t.bg}
                    stroke={t.main}
                    strokeWidth={2.2}
                  />
                  <text
                    x={Math.min(350, Math.max(28, 450 * row.pkLog * barScale + 14))}
                    y={30}
                    fill={t.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={21}
                    fontWeight={800}
                  >
                    {row.pkLabel}
                  </text>
                </g>

                {/* Ciphertext / Signature Log Bar */}
                <g transform="translate(1010, 14)">
                  <rect x={0} y={0} width={430} height={44} rx={12} fill="rgba(255,255,255,0.04)" />
                  <rect
                    x={0}
                    y={0}
                    width={Math.max(18, 430 * row.artLog * barScale)}
                    height={44}
                    rx={12}
                    fill={t.bg}
                    stroke={t.main}
                    strokeWidth={2.2}
                  />
                  <text
                    x={Math.min(315, Math.max(28, 430 * row.artLog * barScale + 14))}
                    y={30}
                    fill={t.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={21}
                    fontWeight={800}
                  >
                    {row.artLabel}
                  </text>
                </g>

                {/* Speed dots or BROKEN pill */}
                <g transform="translate(1510, 14)">
                  {row.broken ? (
                    <g opacity={active}>
                      <rect x={-16} y={4} width={156} height={36} rx={18} fill={TONE_STYLES.rose.bg} stroke={TOKENS.colors.accentRose} strokeWidth={2} />
                      <text x={62} y={28} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={800}>
                        BROKEN
                      </text>
                    </g>
                  ) : (
                    [0, 1, 2, 3, 4].map((d) => (
                      <circle
                        key={d}
                        cx={d * 26}
                        cy={22}
                        r={8}
                        fill={d < row.speed ? t.main : "rgba(255,255,255,0.12)"}
                      />
                    ))
                  )}
                </g>
              </g>
            );
          })}
        </svg>
      </SceneBeat>

      {/* BEAT 22 (P22): Hybrid Mode — Belt & Suspenders KDF Mixer */}
      <SceneBeat window={win22}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          <rect x={70} y={36} width={520} height={48} rx={24} fill={TONE_STYLES.emerald.bg} stroke={TONE_STYLES.emerald.border} strokeWidth={2} />
          <text x={330} y={67} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
            HYBRID HANDSHAKE · X25519MLKEM768
          </text>

          {/* Top Track: Classical ECC X25519 */}
          <g transform="translate(80, 190)" opacity={testEccFault ? 0.38 : 1}>
            <rect
              x={0}
              y={0}
              width={460}
              height={176}
              rx={24}
              fill={TOKENS.colors.surface}
              stroke={testEccFault ? TOKENS.colors.accentRose : TOKENS.colors.accent}
              strokeWidth={2.5}
            />
            <text x={34} y={56} fill={testEccFault ? TOKENS.colors.accentRose : TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
              {testEccFault ? "✕ QUANTUM ARRIVES (ECC BROKEN)" : "LOCK 1 · CLASSICAL ECC"}
            </text>
            <text x={34} y={108} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={36} fontWeight={700}>
              X25519 Secret
            </text>
            <text x={34} y={148} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={19}>
              Decades of battle-tested classical study
            </text>
          </g>

          {/* Bottom Track: Post-Quantum ML-KEM-768 */}
          <g transform="translate(80, 560)" opacity={testPqFault ? 0.38 : 1}>
            <rect
              x={0}
              y={0}
              width={460}
              height={176}
              rx={24}
              fill={TOKENS.colors.surface}
              stroke={testPqFault ? TOKENS.colors.accentRose : TOKENS.colors.accentWarm}
              strokeWidth={2.5}
            />
            <text x={34} y={56} fill={testPqFault ? TOKENS.colors.accentRose : TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
              {testPqFault ? "✕ IMAGINE A CLASSICAL BREAK" : "LOCK 2 · POST-QUANTUM LATTICE"}
            </text>
            <text x={34} y={108} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={36} fontWeight={700}>
              ML-KEM-768 Secret
            </text>
            <text x={34} y={148} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={19}>
              Resists future Shor&apos;s quantum computers
            </text>
          </g>

          {/* Converging links into KDF Mixer Diamond */}
          <SvgLink x1={548} y1={278} x2={838} y2={446} progress={Math.max(0.4, hybridSpring)} tone={testEccFault ? "rose" : "cyan"} strokeWidth={4.5} arrow />
          <SvgLink x1={548} y1={648} x2={838} y2={492} progress={Math.max(0.4, hybridSpring)} tone={testPqFault ? "rose" : "amber"} strokeWidth={4.5} arrow />

          {!testEccFault && hybridSpring > 0.3 ? (
            <SvgPacket x1={556} y1={282} x2={830} y2={442} progress={pktEcc} tone="cyan" radius={10} />
          ) : null}
          {!testPqFault && hybridSpring > 0.3 ? (
            <SvgPacket x1={556} y1={644} x2={830} y2={496} progress={pktPq} tone="amber" radius={10} />
          ) : null}

          {/* Central KDF Mixer Diamond */}
          <g transform="translate(940, 468)">
            <polygon
              points="0,-108 118,0 0,108 -118,0"
              fill={TOKENS.colors.surfaceElevated}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={3.5}
            />
            <text x={0} y={-8} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={30} fontWeight={800}>
              KDF
            </text>
            <text x={0} y={28} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700}>
              MIX BOTH
            </text>
          </g>

          {/* KDF -> Unified Session Key */}
          <SvgLink x1={1064} y1={468} x2={1252} y2={468} progress={Math.max(0.3, mixedProg)} tone="emerald" strokeWidth={5} arrow />
          {mixedProg > 0.3 ? (
            <SvgPacket x1={1070} y1={468} x2={1242} y2={468} progress={pktSession} tone="emerald" radius={11} />
          ) : null}

          {/* Right Emerald Unified Session Key */}
          <g transform="translate(1264, 344)">
            <rect x={0} y={0} width={430} height={248} rx={28} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={3.5} />
            <text x={215} y={64} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
              ✓ SESSION KEY SAFE
            </text>
            <text x={215} y={122} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={38} fontWeight={700}>
              Belt &amp; Suspenders
            </text>
            <text x={215} y={172} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={21}>
              {testPqFault
                ? "ML-KEM failed → X25519 still protects!"
                : testEccFault
                ? "X25519 broken → ML-KEM holds the door!"
                : "Secure as long as EITHER lock stands"}
            </text>
            <text x={215} y={214} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
              STATUS: ENCRYPTED &amp; PROTECTED
            </text>
          </g>
        </svg>
      </SceneBeat>

      {/* BEAT 23 (P23): Already Shipping & Crypto-Agility (Single-Line Title) */}
      <SceneBeat window={win23}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
          <SectionTitle title="Already Shipping Across the Internet" tone="emerald" />

          {/* Live Production Rollout Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 36,
              marginBottom: 24,
            }}
          >
            {/* Web TLS */}
            <div
              style={{
                opacity: 0.3 + webLive * 0.7,
                padding: "28px 34px",
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${webLive > 0.2 ? TONE_STYLES.cyan.border : TOKENS.colors.border}`,
              }}
            >
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accent, marginBottom: 16 }}>
                GLOBAL WEB TRAFFIC (TLS 1.3)
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 16 }}>
                <BrandChip name="cloudflare" label="Cloudflare" size={28} tone="cyan" />
                <Pill tone="cyan" size="md">
                  Chrome · X25519MLKEM768
                </Pill>
              </div>
              <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary }}>
                Hybrid ML-KEM already negotiates automatically across a huge share of TLS traffic.
              </div>
            </div>

            {/* Messaging */}
            <div
              style={{
                opacity: 0.3 + msgLive * 0.7,
                padding: "28px 34px",
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${msgLive > 0.2 ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
              }}
            >
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accentEmerald, marginBottom: 16 }}>
                END-TO-END MESSAGING
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 16 }}>
                <BrandChip name="apple" label="iMessage PQ3" size={28} tone="emerald" />
                <Pill tone="emerald" size="md">
                  Signal · PQXDH
                </Pill>
              </div>
              <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary }}>
                Hybrid post-quantum ratchets already shield private conversations today.
              </div>
            </div>
          </div>

          {/* Modular Crypto-Agility Socket Diagram */}
          <svg viewBox="0 0 1760 430" width="100%" height={430} style={{ display: "block" }}>
            {/* Stable Application Layer */}
            <rect x={140} y={20} width={1480} height={86} rx={20} fill={TOKENS.colors.surfaceElevated} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
            <text x={880} y={72} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={30} fontWeight={700}>
              APPLICATIONS · BROWSERS · APIs (UNCHANGED)
            </text>

            {/* Crypto-Agility Abstraction Socket */}
            <rect x={440} y={134} width={880} height={60} rx={16} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2} />
            <text x={880} y={172} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800} letterSpacing="0.08em">
              CRYPTO-AGILITY INTERFACE SOCKET
            </text>

            {/* Swappable Cipher Cartridges sliding smoothly */}
            <g transform={`translate(${interpolate(swapProg, [0, 1], [0, -340])}, 238)`}>
              {/* Outgoing RSA cartridge */}
              <g opacity={1 - swapProg * 0.7}>
                <rect x={680} y={0} width={380} height={110} rx={20} fill={TONE_STYLES.rose.bg} stroke={TOKENS.colors.accentRose} strokeWidth={2.5} />
                <text x={870} y={48} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={26} fontWeight={800}>
                  RSA / ECDH
                </text>
                <text x={870} y={84} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={17}>
                  RETIRED CARTRIDGE
                </text>
              </g>

              {/* Active ML-KEM cartridge snapping under socket */}
              <g>
                <rect x={1090} y={0} width={380} height={110} rx={20} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={3} />
                <text x={1280} y={48} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={26} fontWeight={800}>
                  ML-KEM-768 ✓
                </text>
                <text x={1280} y={84} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={700}>
                  ACTIVE PRODUCTION
                </text>
              </g>

              {/* Ready HQC backup cartridge waiting on right */}
              <g opacity={0.45 + swapProg * 0.55}>
                <rect x={1500} y={0} width={340} height={110} rx={20} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2.2} />
                <text x={1670} y={48} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={26} fontWeight={800}>
                  HQC-128
                </text>
                <text x={1670} y={84} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={17}>
                  HOT-SWAP BACKUP
                </text>
              </g>
            </g>

            {/* Live status footer */}
            <text
              x={880}
              y={404}
              textAnchor="middle"
              fill={TOKENS.colors.accentEmerald}
              fontFamily={TOKENS.fonts.mono}
              fontSize={22}
              fontWeight={800}
              opacity={0.3 + readySpring * 0.7}
            >
              ● POST-QUANTUM MIGRATION IS ALREADY LIVE
            </text>
          </svg>
        </div>
      </SceneBeat>
    </Stage>
  );
};
