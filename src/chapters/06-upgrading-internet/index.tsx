import React from "react";
import { Binary, Globe, Hash, Layers, LayoutGrid, Lock, Shield, ShieldCheck } from "lucide-react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { CheckRow, SvgLink, SvgPacket } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  slideUpStyle,
} from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

export const UpgradingInternetChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Paragraph 16 — Hybrid Encryption in Action Today
  const clip16 = clips[0];
  const b16 = clipRange(clip16, chapter.startFrame, 0, 1020);
  const c16Cf = cueFrame(clip16, "Cloudflare", Math.round(b16.duration * 0.16), chapter.startFrame);
  const c16Comb = cueFrame(clip16, "combining", Math.round(b16.duration * 0.44), chapter.startFrame);
  const c16Both = cueFrame(clip16, "both", Math.round(b16.duration * 0.66), chapter.startFrame);
  const c16Ms = cueFrame(clip16, "millisecond", Math.round(b16.duration * 0.88), chapter.startFrame);
  const w16 = sceneWindow(frame, b16.start, b16.end);

  // Paragraph 17 — The Hidden Migration Iceberg
  const clip17 = clips[1];
  const b17 = clipRange(clip17, chapter.startFrame, b16.end, 1040);
  const c17Ice = cueFrame(clip17, "iceberg", Math.round(b17.duration * 0.24), chapter.startFrame);
  const c17Plumb = cueFrame(clip17, "plumbing", Math.round(b17.duration * 0.38), chapter.startFrame);
  const c17Tue = cueFrame(clip17, "Tuesday", Math.round(b17.duration * 0.62), chapter.startFrame);
  const c17Fif = cueFrame(clip17, "fifteen", Math.round(b17.duration * 0.80), chapter.startFrame);
  const w17 = sceneWindow(frame, b17.start, b17.end);

  // Paragraph 18 — Non-Lattice Insurance Policies
  const clip18 = clips[2];
  const b18 = clipRange(clip18, chapter.startFrame, b17.end, 1040);
  const c18Fam = cueFrame(clip18, "family", Math.round(b18.duration * 0.14), chapter.startFrame);
  const c18Hash = cueFrame(clip18, "hash", Math.round(b18.duration * 0.46), chapter.startFrame);
  const c18Firm = cueFrame(clip18, "firmware", Math.round(b18.duration * 0.68), chapter.startFrame);
  const c18Sel = cueFrame(clip18, "selected", Math.round(b18.duration * 0.82), chapter.startFrame);
  const w18 = sceneWindow(frame, b18.start, b18.end);

  // Paragraph 19 — Crypto-Agility: 3-Step Engineering Playbook
  const clip19 = clips[3];
  const b19 = clipRange(clip19, chapter.startFrame, b18.end, 1060);
  const c19Agil = cueFrame(clip19, "agility", Math.round(b19.duration * 0.16), chapter.startFrame);
  const c19Inv = cueFrame(clip19, "inventory", Math.round(b19.duration * 0.56), chapter.startFrame);
  const c19Edge = cueFrame(clip19, "edge", Math.round(b19.duration * 0.72), chapter.startFrame);
  const c19Rout = cueFrame(clip19, "routine", Math.round(b19.duration * 0.88), chapter.startFrame);
  const w19 = sceneWindow(frame, b19.start, b19.end, { keepAtEnd: true });

  // Beat 16 packet animation
  const railLoop = frame >= c16Comb ? ((frame - c16Comb) % 64) / 64 : 0;
  const bothLocked = frame >= c16Both;

  // Beat 17 iceberg reveal
  const submergedReveal = progressBetween(frame, c17Plumb, c17Plumb + 28);
  const deepGlow = fadeIn(frame, c17Fif, 14);

  return (
    <Stage chapterIndex="06" chapterTitle="Upgrading the Internet" tone="emerald">
      {/* Beat 16 SFX */}
      <Sfx name="slide" from={c16Cf} durationInFrames={26} volume={0.26} />
      <Sfx name="data-blip" from={c16Comb} volume={0.28} />
      <Sfx name="magnetic-snap" from={c16Both} volume={0.30} />
      <Sfx name="success-ding" from={c16Ms} durationInFrames={30} volume={0.24} />

      {/* Beat 17 SFX */}
      <Sfx name="slide" from={c17Ice} durationInFrames={26} volume={0.26} />
      <Sfx name="scale-up" from={c17Plumb} volume={0.26} />
      <Sfx name="pop-in" from={c17Tue} volume={0.26} />
      <Sfx name="thud-low" from={c17Fif} volume={0.30} />

      {/* Beat 18 SFX */}
      <Sfx name="pop-in" from={c18Fam} volume={0.26} />
      <Sfx name="magnetic-snap" from={c18Hash} volume={0.28} />
      <Sfx name="click-subtle" from={c18Firm} volume={0.26} />
      <Sfx name="magnetic-snap" from={c18Sel} volume={0.28} />

      {/* Beat 19 SFX */}
      <Sfx name="chime-positive" from={c19Agil} durationInFrames={38} volume={0.26} />
      <Sfx name="success-ding" from={c19Inv} durationInFrames={28} volume={0.24} />
      <Sfx name="success-ding" from={c19Edge} durationInFrames={28} volume={0.24} />
      <Sfx name="success-ding" from={c19Rout} durationInFrames={30} volume={0.26} />

      {/* BEAT 16 — Hybrid Encryption in Action Today (Full-Canvas TLS 1.3 Tunnel, No SectionTitle) */}
      <SceneBeat window={w16}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            padding: "12px 0",
          }}
        >
          {/* Top: Deployed Today Strip */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 40, fontWeight: 700 }}>
              Hybrid TLS 1.3: Two Locks Side by Side
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                opacity: frame >= c16Cf ? 1 : 0.35,
              }}
            >
              <Pill tone="cyan" size="sm">
                <Globe size={16} /> Chrome
              </Pill>
              <BrandChip name="cloudflare" size={20} tone="amber" />
              <BrandChip name="apple" size={20} label="Apple PQ3" tone="neutral" />
              <Pill tone="emerald" size="sm">
                <Shield size={16} /> Signal PQXDH
              </Pill>
            </div>
          </div>

          {/* Center: Dual-Lock TLS Handshake Tunnel SVG */}
          <svg width={1760} height={470} viewBox="0 0 1760 470" style={{ overflow: "visible" }}>
            {/* Client Node */}
            <rect
              x={40}
              y={140}
              width={270}
              height={190}
              rx={24}
              fill={TOKENS.colors.surface}
              stroke={TOKENS.colors.accent}
              strokeWidth={2.5}
            />
            <text x={175} y={208} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
              CLIENT
            </text>
            <text x={175} y={248} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={30} fontWeight={700}>
              Browser / App
            </text>
            <text x={175} y={286} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={16}>
              ClientHello
            </text>

            {/* Top Rail: X25519 Classical */}
            <SvgLink x1={310} y1={180} x2={520} y2={112} progress={1} tone="emerald" strokeWidth={3} />
            <rect
              x={520}
              y={60}
              width={490}
              height={104}
              rx={20}
              fill={TONE_STYLES.emerald.bg}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={2.2}
            />
            <text x={765} y={102} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={800}>
              LOCK 1 · CLASSICAL ELLIPTIC CURVE
            </text>
            <text x={765} y={138} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={26} fontWeight={800}>
              X25519 (Battle-Tested)
            </text>
            <SvgLink x1={1010} y1={112} x2={1250} y2={198} progress={1} tone="emerald" strokeWidth={3} arrow />

            {/* Bottom Rail: ML-KEM-768 Post-Quantum */}
            <SvgLink x1={310} y1={290} x2={520} y2={358} progress={1} tone="cyan" strokeWidth={3} />
            <rect
              x={520}
              y={306}
              width={490}
              height={104}
              rx={20}
              fill={TONE_STYLES.cyan.bg}
              stroke={TOKENS.colors.accent}
              strokeWidth={2.2}
            />
            <text x={765} y={348} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={800}>
              LOCK 2 · POST-QUANTUM LATTICE
            </text>
            <text x={765} y={384} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={26} fontWeight={800}>
              ML-KEM-768 (FIPS 203)
            </text>
            <SvgLink x1={1010} y1={358} x2={1250} y2={272} progress={1} tone="cyan" strokeWidth={3} arrow />

            {/* Animated Packets riding both rails simultaneously */}
            {railLoop > 0 && railLoop < 0.5 ? (
              <>
                <SvgPacket x1={310} y1={180} x2={520} y2={112} progress={railLoop * 2} tone="emerald" radius={8} />
                <SvgPacket x1={310} y1={290} x2={520} y2={358} progress={railLoop * 2} tone="cyan" radius={8} />
              </>
            ) : null}
            {railLoop >= 0.5 ? (
              <>
                <SvgPacket x1={1010} y1={112} x2={1250} y2={198} progress={(railLoop - 0.5) * 2} tone="emerald" radius={8} />
                <SvgPacket x1={1010} y1={358} x2={1250} y2={272} progress={(railLoop - 0.5) * 2} tone="cyan" radius={8} />
              </>
            ) : null}

            {/* Right: Combined Hybrid Session Key */}
            <rect
              x={1260}
              y={116}
              width={450}
              height={238}
              rx={26}
              fill={bothLocked ? TONE_STYLES.emerald.bg : TOKENS.colors.surface}
              stroke={bothLocked ? TOKENS.colors.accentEmerald : TOKENS.colors.borderStrong}
              strokeWidth={bothLocked ? 3.5 : 2}
            />
            <text x={1485} y={176} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
              HYBRID SESSION KEY (KDF)
            </text>
            <text x={1485} y={224} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={26} fontWeight={800}>
              X25519MLKEM768
            </text>
            <text x={1485} y={272} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={22}>
              Attacker must break BOTH locks
            </text>
            <text x={1485} y={316} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
              {bothLocked ? "✓ PROTECTED TODAY" : "Negotiating..."}
            </text>
          </svg>

          {/* Bottom: Minimal Overhead Metrics */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 36,
              opacity: frame >= c16Ms ? 1 : 0.35,
            }}
          >
            <Pill tone="cyan" size="lg">
              <Lock size={20} /> Handshake Overhead: +~1.1 KB
            </Pill>
            <Pill tone="emerald" size="lg">
              <ShieldCheck size={20} /> User-Visible Latency: &lt; 1 ms
            </Pill>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 17 — The Hidden Migration Iceberg (Full-Canvas Bespoke SVG, No SectionTitle) */}
      <SceneBeat window={w17}>
        <div style={{ position: "relative", width: 1760, height: 860 }}>
          <svg width={1760} height={860} viewBox="0 0 1760 860" style={{ overflow: "visible" }}>
            {/* Water surface shimmer line */}
            <path
              d="M 40 248 Q 220 232 400 248 T 760 248 T 1120 248 T 1480 248 T 1720 248"
              fill="none"
              stroke={TOKENS.colors.accent}
              strokeWidth={3.5}
              opacity={0.75}
            />
            {/* Deep ocean tint below waterline */}
            <rect
              x={40}
              y={250}
              width={1680}
              height={590}
              rx={24}
              fill="url(#oceanGrad)"
              opacity={0.45 + submergedReveal * 0.4}
            />
            <defs>
              <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(56, 189, 248, 0.12)" />
                <stop offset="100%" stopColor="rgba(251, 113, 133, 0.14)" />
              </linearGradient>
            </defs>

            {/* Iceberg Tip (Above Water — Visible & Fast) */}
            <polygon
              points="760,72 910,248 610,248"
              fill={TONE_STYLES.emerald.bg}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={3}
            />
            <text
              x={760}
              y={212}
              textAnchor="middle"
              fill={TOKENS.colors.accentEmerald}
              fontFamily={TOKENS.fonts.mono}
              fontSize={19}
              fontWeight={800}
            >
              WEB &amp; CLOUD
            </text>

            {/* Iceberg Submerged Body (Massive, Layered Strata) */}
            <g opacity={0.18 + submergedReveal * 0.82}>
              {/* Layer 1: PKI / Certs */}
              <polygon
                points="610,248 910,248 985,405 535,405"
                fill="rgba(56, 189, 248, 0.14)"
                stroke={TOKENS.colors.accent}
                strokeWidth={2}
              />
              <text x={760} y={338} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={26} fontWeight={700}>
                Certificate Authorities &amp; PKI
              </text>

              {/* Layer 2: HSMs & Code Signing */}
              <polygon
                points="535,405 985,405 1030,585 490,585"
                fill="rgba(245, 158, 11, 0.16)"
                stroke={TOKENS.colors.accentWarm}
                strokeWidth={2}
              />
              <text x={760} y={505} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={26} fontWeight={700}>
                HSMs, Code Signing &amp; Banking
              </text>

              {/* Layer 3: Deep Burned-in Firmware */}
              <polygon
                points="490,585 1030,585 890,790 615,790"
                fill={deepGlow > 0.2 ? TONE_STYLES.rose.bg : "rgba(251, 113, 133, 0.12)"}
                stroke={TOKENS.colors.accentRose}
                strokeWidth={deepGlow > 0.2 ? 3.5 : 2}
              />
              <text x={760} y={672} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.display} fontSize={28} fontWeight={800}>
                Burned-In Firmware &amp; Chips
              </text>
              <text x={760} y={712} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                Routers · Power Grids · Satellites · Medical
              </text>
            </g>

            {/* Right-side Leader Lines & Lifespan Callouts */}
            <SvgLink x1={875} y1={170} x2={1160} y2={170} progress={1} tone="emerald" strokeWidth={2.5} />
            <rect
              x={1174}
              y={122}
              width={490}
              height={96}
              rx={18}
              fill={frame >= c17Tue ? TONE_STYLES.emerald.bg : TOKENS.colors.surface}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={2}
            />
            <text x={1204} y={162} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
              AUTO-UPDATES NEXT TUESDAY
            </text>
            <text x={1204} y={196} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.sans} fontSize={22} fontWeight={600}>
              Lifespan: Days to Weeks
            </text>

            {/* Mid-depth callout */}
            <g opacity={submergedReveal}>
              <SvgLink x1={975} y1={350} x2={1160} y2={350} progress={1} tone="amber" strokeWidth={2.5} />
              <text x={1184} y={342} fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                ENTERPRISE INFRASTRUCTURE
              </text>
              <text x={1184} y={374} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={22}>
                Migration cycle: 3 to 7 years
              </text>
            </g>

            {/* Deep firmware callout */}
            <g opacity={0.25 + deepGlow * 0.75}>
              <SvgLink x1={965} y1={676} x2={1160} y2={676} progress={1} tone="rose" strokeWidth={3} />
              <rect
                x={1174}
                y={614}
                width={510}
                height={124}
                rx={20}
                fill={TONE_STYLES.rose.bg}
                stroke={TOKENS.colors.accentRose}
                strokeWidth={2.5}
              />
              <text x={1204} y={658} fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={900}>
                NSA #1 PRIORITY: FIRMWARE SIGNING
              </text>
              <text x={1204} y={696} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={28} fontWeight={700}>
                15–20 Years in the Field
              </text>
            </g>

            {/* Left floating label */}
            <text x={88} y={194} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
              VISIBLE TIP
            </text>
            <text x={88} y={310} fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
              HIDDEN PLUMBING
            </text>
          </svg>
        </div>
      </SceneBeat>

      {/* BEAT 18 — Non-Lattice Insurance Policies (3 Architectural Math Vault Pillars, No SectionTitle) */}
      <SceneBeat window={w18}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 38,
            height: "100%",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 48, fontWeight: 700 }}>
              Never Bet the Planet on One Math Family
            </div>
            <div
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 38,
                color: TOKENS.colors.accentEmerald,
                opacity: fadeIn(frame, c18Sel, 14),
              }}
            >
              Different math = no single point of failure
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 36 }}>
            {[
              {
                icon: LayoutGrid,
                family: "PILLAR 1 · LATTICES",
                name: "ML-KEM & ML-DSA",
                std: "FIPS 203 / 204",
                desc: "Primary everyday workhorses — compact (~1–3 KB) and blazingly fast for web TLS and general signatures.",
                chips: ["Primary Default", "Fast (~1 KB)"],
                tone: "cyan" as const,
                active: frame >= c18Fam,
              },
              {
                icon: Hash,
                family: "PILLAR 2 · HASH FUNCTIONS",
                name: "SLH-DSA",
                std: "FIPS 205 (SPHINCS+)",
                desc: "Built purely on cryptographic hashes with zero lattice math. Larger signatures, ideal for root CAs and firmware.",
                chips: ["0% Lattice Math", "Root Certs & Firmware"],
                tone: "emerald" as const,
                active: frame >= c18Hash,
                highlightChip: frame >= c18Firm,
              },
              {
                icon: Binary,
                family: "PILLAR 3 · ERROR CODES",
                name: "HQC",
                std: "NIST Backup KEM (2025)",
                desc: "Code-based key exchange selected explicitly as a drop-in non-lattice backup if structured lattices ever stumble.",
                chips: ["Code-Based Math", "Drop-In KEM Backup"],
                tone: "amber" as const,
                active: frame >= c18Sel,
              },
            ].map((pillar) => {
              const t = TONE_STYLES[pillar.tone];
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.name}
                  style={{
                    padding: "36px 30px",
                    borderRadius: 26,
                    backgroundColor: pillar.active ? TOKENS.colors.surface : "rgba(28, 40, 66, 0.42)",
                    border: `2px solid ${pillar.active ? t.main : TOKENS.colors.border}`,
                    boxShadow: pillar.active ? `0 0 38px ${t.glow}` : "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: 20,
                  }}
                >
                  <div style={{ opacity: pillar.active ? 1 : 0.35, display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 16,
                          backgroundColor: t.bg,
                          border: `1.5px solid ${t.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Icon size={32} color={t.main} />
                      </div>
                      <Pill tone={pillar.tone} size="sm">
                        {pillar.std}
                      </Pill>
                    </div>

                    <div>
                      <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, color: t.main, letterSpacing: "0.08em" }}>
                        {pillar.family}
                      </div>
                      <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 700, marginTop: 4 }}>
                        {pillar.name}
                      </div>
                    </div>

                    <div style={{ fontSize: 21, lineHeight: 1.45, color: TOKENS.colors.textSecondary, flex: 1 }}>
                      {pillar.desc}
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                      {pillar.chips.map((ch) => (
                        <Pill key={ch} tone={pillar.tone} size="sm">
                          {ch}
                        </Pill>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 19 — Crypto-Agility: 3-Step Engineering Playbook (Spacious Checklist Beat) */}
      <SceneBeat window={w19}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 38 }}>
          <SectionTitle
            eyebrow="THE ENGINEERING PLAYBOOK"
            title="Build for Crypto-Agility"
            tone="emerald"
            style={{ marginBottom: 0 }}
          />
          <Pill tone={frame >= c19Agil ? "emerald" : "neutral"} size="lg">
            <Layers size={20} /> SWAP ALGORITHMS VIA CONFIG
          </Pill>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div style={slideUpStyle(frame, fps, b19.start + 4, 16)}>
            <CheckRow
              label="01. Automate Your Cryptographic Inventory (CBOM)"
              detail="Discover every RSA/ECC certificate, JWT signer, API key, and hardcoded TLS cipher across your repos and cloud."
              status="START THIS WEEK"
              tone="cyan"
              icon="01"
              active={frame >= c19Inv}
              style={{ padding: "26px 30px" }}
            />
          </div>

          <div style={slideUpStyle(frame, fps, b19.start + 10, 16)}>
            <CheckRow
              label="02. Enable Hybrid TLS 1.3 at Your Edge & Load Balancers"
              detail="Turn on X25519 + ML-KEM-768 on CDNs, proxies, and public gateways to block Harvest Now, Decrypt Later immediately."
              status="LOW EFFORT · HIGH IMPACT"
              tone="emerald"
              icon="02"
              active={frame >= c19Edge}
              style={{ padding: "26px 30px" }}
            />
          </div>

          <div style={slideUpStyle(frame, fps, b19.start + 16, 16)}>
            <CheckRow
              label="03. Decouple Cryptography From Business Logic"
              detail="Abstract key providers, certificate rotation, and algorithm selection so future migrations are routine config deploys."
              status="FUTURE-PROOF"
              tone="amber"
              icon="03"
              active={frame >= c19Rout}
              style={{ padding: "26px 30px" }}
            />
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
