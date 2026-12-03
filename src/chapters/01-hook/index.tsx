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
  stagger,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const FAMILY_GLYPHS = [
  { id: "lattice", label: "Lattice Grid", sub: "ML-KEM · ML-DSA", tone: "cyan" as const },
  { id: "hash", label: "Hash Pyramid", sub: "SLH-DSA", tone: "emerald" as const },
  { id: "code", label: "Error Codes", sub: "McEliece · HQC", tone: "amber" as const },
  { id: "isogeny", label: "Isogeny Graph", sub: "SIKE Lesson", tone: "rose" as const },
];

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = chapter.startFrame;

  const p1 = clips[0];
  const r1 = clipRange(p1, c0, 0, chapter.durationInFrames);

  const racingCue = cueFrame(p1, "racing", 120, c0);
  const harvestCue = cueFrame(p1, "harvest", 260, c0);
  const vaultsCue = cueFrame(p1, "vaults", 420, c0);
  const unlockCue = cueFrame(p1, "unlock", 560, c0);
  const familiesCue = cueFrame(p1, "families", 720, c0);

  const win1 = sceneWindow(frame, r1.start, r1.end, { keepAtEnd: true });

  const siphonDraw = progressBetween(frame, harvestCue, harvestCue + 24);
  const vaultFill = progressBetween(frame, vaultsCue, vaultsCue + 36);
  const futureBridge = progressBetween(frame, unlockCue - 12, unlockCue + 20);
  const crackedProgress = springAt(frame, fps, unlockCue, { damping: 14, stiffness: 170 });
  const familiesReveal = fadeIn(frame, familiesCue, 16);

  const packetPeriod = frame >= racingCue ? 30 : 48;
  const pkt1 = pulse(frame, r1.start, packetPeriod);
  const pkt2 = pulse(frame, r1.start + Math.round(packetPeriod / 2), packetPeriod);
  const tapPkt = pulse(frame, harvestCue + 12, 34);
  const unlockPkt = pulse(frame, unlockCue + 6, 38);

  const unlocked = frame >= unlockCue;
  const ringSpin = (frame * 1.4) % 360;

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="data-blip" from={racingCue} volume={0.28} />
      <Sfx name="thud-low" from={harvestCue} volume={0.34} />
      <Sfx name="tick-digital" from={vaultsCue} volume={0.32} />
      <Sfx name="tick-digital" from={vaultsCue + 12} volume={0.26} />
      <Sfx name="glitch-short" from={unlockCue} volume={0.34} />
      <Sfx name="chime-positive" from={familiesCue} durationInFrames={40} volume={0.28} />

      <SceneBeat window={win1}>
        <div style={{ width: "100%", height: "100%", position: "relative" }}>
          <svg
            viewBox="0 0 1760 972"
            width="100%"
            height="100%"
            style={{ display: "block", overflow: "visible" }}
          >
            {/* Top timeline horizon markers */}
            <g opacity={0.85}>
              <rect
                x={80}
                y={34}
                width={150}
                height={38}
                rx={19}
                fill={TONE_STYLES.cyan.bg}
                stroke={TONE_STYLES.cyan.border}
                strokeWidth={1.5}
              />
              <text
                x={155}
                y={59}
                textAnchor="middle"
                fill={TOKENS.colors.accent}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={800}
                letterSpacing="0.08em"
              >
                TODAY
              </text>

              <line
                x1={250}
                y1={53}
                x2={1410}
                y2={53}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth={2}
                strokeDasharray="6 10"
              />

              <rect
                x={1430}
                y={34}
                width={250}
                height={38}
                rx={19}
                fill={unlocked ? TONE_STYLES.rose.bg : "rgba(255,255,255,0.04)"}
                stroke={unlocked ? TONE_STYLES.rose.border : "rgba(255,255,255,0.16)"}
                strokeWidth={1.5}
              />
              <text
                x={1555}
                y={59}
                textAnchor="middle"
                fill={unlocked ? TOKENS.colors.accentRose : TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={800}
                letterSpacing="0.08em"
              >
                FUTURE · CRQC
              </text>
            </g>

            {/* TOP LANE: Client -> Encrypted TLS Channel -> Server */}
            <g>
              {/* Client node */}
              <rect
                x={80}
                y={135}
                width={250}
                height={126}
                rx={22}
                fill={TOKENS.colors.surface}
                stroke={TONE_STYLES.cyan.border}
                strokeWidth={2}
              />
              <text
                x={205}
                y={184}
                textAnchor="middle"
                fill={TOKENS.colors.textPrimary}
                fontFamily={TOKENS.fonts.display}
                fontSize={30}
                fontWeight={700}
              >
                Client
              </text>
              <text
                x={205}
                y={222}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={17}
              >
                Bank · Messages
              </text>

              {/* Server node */}
              <rect
                x={920}
                y={135}
                width={250}
                height={126}
                rx={22}
                fill={TOKENS.colors.surface}
                stroke={TONE_STYLES.cyan.border}
                strokeWidth={2}
              />
              <text
                x={1045}
                y={184}
                textAnchor="middle"
                fill={TOKENS.colors.textPrimary}
                fontFamily={TOKENS.fonts.display}
                fontSize={30}
                fontWeight={700}
              >
                Server
              </text>
              <text
                x={1045}
                y={222}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={17}
              >
                RSA / ECC TLS
              </text>

              {/* Encrypted TLS Wire */}
              <SvgLink
                x1={330}
                y1={198}
                x2={920}
                y2={198}
                progress={1}
                tone="cyan"
                strokeWidth={4}
                arrow
              />
              <text
                x={625}
                y={170}
                textAnchor="middle"
                fill={TOKENS.colors.accent}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={700}
                letterSpacing="0.06em"
              >
                ENCRYPTED TLS TRAFFIC
              </text>
              <SvgPacket x1={338} y1={198} x2={910} y2={198} progress={pkt1} tone="cyan" radius={8} />
              <SvgPacket x1={338} y1={198} x2={910} y2={198} progress={pkt2} tone="emerald" radius={7} />
            </g>

            {/* MIDDLE: Harvest Now Wiretap -> Archive Vault -> Future Quantum Core */}
            <g>
              {/* Silent rose tap node on wire */}
              <circle
                cx={625}
                cy={198}
                r={siphonDraw > 0.05 ? 12 : 0}
                fill={TOKENS.colors.accentRose}
                opacity={0.9}
              />
              <SvgLink
                x1={625}
                y1={208}
                x2={625}
                y2={392}
                progress={siphonDraw}
                tone="rose"
                strokeWidth={3.5}
                dashed
                arrow
              />
              {siphonDraw > 0.5 ? (
                <SvgPacket
                  x1={625}
                  y1={212}
                  x2={625}
                  y2={384}
                  progress={tapPkt}
                  tone="rose"
                  radius={8}
                  label="COPY"
                />
              ) : null}

              {siphonDraw > 0.2 ? (
                <text
                  x={652}
                  y={308}
                  fill={TOKENS.colors.accentRose}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={18}
                  fontWeight={800}
                  letterSpacing="0.06em"
                  opacity={siphonDraw}
                >
                  HARVEST NOW
                </text>
              ) : null}

              {/* Archive Vault */}
              <g opacity={0.28 + siphonDraw * 0.72}>
                <rect
                  x={445}
                  y={402}
                  width={360}
                  height={230}
                  rx={24}
                  fill={TOKENS.colors.surfaceMuted}
                  stroke={siphonDraw > 0.2 ? TOKENS.colors.accentRose : TOKENS.colors.border}
                  strokeWidth={2.5}
                />
                <text
                  x={625}
                  y={446}
                  textAnchor="middle"
                  fill={TOKENS.colors.textPrimary}
                  fontFamily={TOKENS.fonts.display}
                  fontSize={26}
                  fontWeight={700}
                >
                  Archive Vault
                </text>
                <text
                  x={625}
                  y={476}
                  textAnchor="middle"
                  fill={TOKENS.colors.textMuted}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={15}
                >
                  STORED CIPHERTEXTS (10–20 YRS)
                </text>

                {/* Stacked encrypted ciphertext slabs filling inside vault */}
                {[0, 1, 2, 3].map((row) => {
                  const rowFill = interpolate(
                    vaultFill,
                    [row * 0.22, row * 0.22 + 0.3],
                    [0, 1],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                  );
                  return (
                    <g key={row} opacity={0.18 + rowFill * 0.82}>
                      <rect
                        x={480}
                        y={496 + row * 30}
                        width={290}
                        height={22}
                        rx={6}
                        fill={rowFill > 0.2 ? TONE_STYLES.rose.bg : "rgba(255,255,255,0.04)"}
                        stroke={rowFill > 0.2 ? TONE_STYLES.rose.border : "rgba(255,255,255,0.09)"}
                        strokeWidth={1.2}
                      />
                      <text
                        x={625}
                        y={512 + row * 30}
                        textAnchor="middle"
                        fill={rowFill > 0.2 ? TOKENS.colors.accentRose : TOKENS.colors.textMuted}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={13}
                        fontWeight={700}
                      >
                        {`0x9F4A · TLS_REC_00${row + 1} · [LOCKED]`}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Dashed future timeline bridge */}
              <SvgLink
                x1={812}
                y1={517}
                x2={1282}
                y2={517}
                progress={futureBridge}
                tone="rose"
                strokeWidth={3.5}
                dashed
                arrow
              />
              {futureBridge > 0.4 ? (
                <text
                  x={1048}
                  y={494}
                  textAnchor="middle"
                  fill={TOKENS.colors.accentRose}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={18}
                  fontWeight={800}
                  letterSpacing="0.06em"
                  opacity={futureBridge}
                >
                  YEARS LATER → DECRYPT LATER
                </text>
              ) : null}
              {unlocked ? (
                <SvgPacket
                  x1={820}
                  y1={517}
                  x2={1272}
                  y2={517}
                  progress={unlockPkt}
                  tone="rose"
                  radius={9}
                />
              ) : null}

              {/* Future Quantum Core & Cracking Padlock */}
              <g opacity={0.3 + futureBridge * 0.7}>
                <circle
                  cx={1485}
                  cy={517}
                  r={138}
                  fill={unlocked ? "rgba(251, 113, 133, 0.11)" : "rgba(56, 189, 248, 0.06)"}
                  stroke={unlocked ? TOKENS.colors.accentRose : TOKENS.colors.border}
                  strokeWidth={2.5}
                />
                {/* Orbital qubit rings */}
                <ellipse
                  cx={1485}
                  cy={517}
                  rx={118}
                  ry={42}
                  fill="none"
                  stroke={unlocked ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                  strokeWidth={2}
                  opacity={0.55}
                  transform={`rotate(${ringSpin} 1485 517)`}
                />
                <ellipse
                  cx={1485}
                  cy={517}
                  rx={118}
                  ry={42}
                  fill="none"
                  stroke={unlocked ? TOKENS.colors.accentWarm : TOKENS.colors.accent}
                  strokeWidth={2}
                  opacity={0.45}
                  transform={`rotate(${-ringSpin + 60} 1485 517)`}
                />

                {/* Central custom padlock that pops open on unlockCue */}
                <g transform="translate(1455, 474)">
                  {/* Shackle lifting and rotating open */}
                  <path
                    d="M 14 34 V 18 A 16 16 0 0 1 46 18 V 34"
                    fill="none"
                    stroke={unlocked ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                    strokeWidth={6}
                    strokeLinecap="round"
                    transform={`translate(${crackedProgress * 8}, ${-crackedProgress * 12}) rotate(${
                      crackedProgress * 28
                    } 46 34)`}
                  />
                  {/* Lock body */}
                  <rect
                    x={6}
                    y={32}
                    width={48}
                    height={40}
                    rx={10}
                    fill={TOKENS.colors.surface}
                    stroke={unlocked ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                    strokeWidth={3}
                  />
                  <circle
                    cx={30}
                    cy={52}
                    r={6}
                    fill={unlocked ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                  />
                </g>

                <text
                  x={1485}
                  y={585}
                  textAnchor="middle"
                  fill={unlocked ? TOKENS.colors.accentRose : TOKENS.colors.textSecondary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={18}
                  fontWeight={800}
                  letterSpacing="0.08em"
                >
                  {unlocked ? "DECRYPTED" : "QUANTUM CORE"}
                </text>
              </g>
            </g>

            {/* BOTTOM STRIP: 4 Post-Quantum Mathematical Families */}
            <g opacity={0.18 + familiesReveal * 0.82}>
              <line
                x1={80}
                y1={720}
                x2={1680}
                y2={720}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth={1.5}
              />
              <text
                x={880}
                y={758}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={17}
                fontWeight={700}
                letterSpacing="0.12em"
              >
                FOUR POST-QUANTUM MATHEMATICAL FAMILIES
              </text>

              {FAMILY_GLYPHS.map((fam, idx) => {
                const s = springAt(frame, fps, stagger(familiesCue, idx, 5));
                const t = TONE_STYLES[fam.tone];
                const gx = 100 + idx * 405;
                const gy = 790;
                return (
                  <g
                    key={fam.id}
                    transform={`translate(${gx}, ${gy + interpolate(s, [0, 1], [18, 0])})`}
                    opacity={0.25 + s * 0.75}
                  >
                    <rect
                      x={0}
                      y={0}
                      width={355}
                      height={128}
                      rx={20}
                      fill={TOKENS.colors.surface}
                      stroke={s > 0.2 ? t.border : TOKENS.colors.border}
                      strokeWidth={2}
                    />
                    {/* Mini bespoke mathematical glyph */}
                    <g transform="translate(24, 26)">
                      <rect
                        x={0}
                        y={0}
                        width={76}
                        height={76}
                        rx={14}
                        fill={t.bg}
                        stroke={t.border}
                        strokeWidth={1.5}
                      />
                      {fam.id === "lattice" ? (
                        <g>
                          {[0, 1, 2].map((r) =>
                            [0, 1, 2].map((c) => (
                              <circle
                                key={`${r}-${c}`}
                                cx={18 + c * 20 + r * 4}
                                cy={20 + r * 18}
                                r={3.5}
                                fill={t.main}
                              />
                            ))
                          )}
                          <line x1={18} y1={56} x2={42} y2={38} stroke={t.main} strokeWidth={2.5} />
                        </g>
                      ) : null}
                      {fam.id === "hash" ? (
                        <g stroke={t.main} strokeWidth={2} fill="none">
                          <circle cx={38} cy={18} r={6} fill={t.main} />
                          <circle cx={22} cy={42} r={5} />
                          <circle cx={54} cy={42} r={5} />
                          <circle cx={14} cy={62} r={4} />
                          <circle cx={30} cy={62} r={4} />
                          <circle cx={46} cy={62} r={4} />
                          <circle cx={62} cy={62} r={4} />
                          <line x1={38} y1={24} x2={22} y2={37} />
                          <line x1={38} y1={24} x2={54} y2={37} />
                          <line x1={22} y1={47} x2={14} y2={58} />
                          <line x1={22} y1={47} x2={30} y2={58} />
                          <line x1={54} y1={47} x2={46} y2={58} />
                          <line x1={54} y1={47} x2={62} y2={58} />
                        </g>
                      ) : null}
                      {fam.id === "code" ? (
                        <g>
                          {[0, 1, 2, 3].map((b) => (
                            <rect
                              key={b}
                              x={10 + b * 15}
                              y={26}
                              width={11}
                              height={24}
                              rx={3}
                              fill={b === 2 ? TOKENS.colors.accentRose : t.main}
                            />
                          ))}
                        </g>
                      ) : null}
                      {fam.id === "isogeny" ? (
                        <g stroke={t.main} strokeWidth={2} fill="none">
                          <line x1={20} y1={22} x2={56} y2={22} />
                          <line x1={20} y1={22} x2={20} y2={56} />
                          <line x1={56} y1={22} x2={56} y2={56} />
                          <line x1={20} y1={56} x2={56} y2={56} />
                          <line x1={20} y1={22} x2={56} y2={56} strokeDasharray="3 3" />
                          <circle cx={20} cy={22} r={5} fill={t.main} />
                          <circle cx={56} cy={22} r={5} fill={t.main} />
                          <circle cx={20} cy={56} r={5} fill={t.main} />
                          <circle cx={56} cy={56} r={5} fill={t.main} />
                        </g>
                      ) : null}
                    </g>

                    <text
                      x={118}
                      y={56}
                      fill={TOKENS.colors.textPrimary}
                      fontFamily={TOKENS.fonts.display}
                      fontSize={25}
                      fontWeight={700}
                    >
                      {fam.label}
                    </text>
                    <text
                      x={118}
                      y={88}
                      fill={t.main}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={16}
                      fontWeight={700}
                    >
                      {fam.sub}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Subtle corner status pill */}
          <div style={{ position: "absolute", top: 20, right: 20, opacity: familiesReveal }}>
            <Pill tone="emerald" size="sm">
              POST-QUANTUM ROADMAP
            </Pill>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
