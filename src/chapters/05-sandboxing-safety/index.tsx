import React from "react";
import {
  Ban,
  CheckCircle2,
  KeyRound,
  MessageSquare,
  ShieldCheck,
  ShieldOff,
  Terminal,
  UserCheck,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import type { ChapterComponentProps } from "../index";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { NodeBox, SvgLink, SvgPacket } from "../../ui/diagrams";
import { BrandLogo } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const BLAST_RINGS = [
  { r: 105, label: "Working Dir" },
  { r: 175, label: "Git History" },
  { r: 245, label: "Env Secrets" },
  { r: 315, label: "Outbound Network" },
];

export const SandboxingSafetyChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c15 = clips[0];
  const c16 = clips[1];
  const c17 = clips[2];

  const b15 = clipRange(c15, chapter.startFrame, 0, 860);
  const b16 = clipRange(c16, chapter.startFrame, b15.end, 850);
  const b17 = clipRange(c17, chapter.startFrame, b16.end, 880);

  const w15 = sceneWindow(frame, b15.start, b15.end);
  const w16 = sceneWindow(frame, b16.start, b16.end);
  const w17 = sceneWindow(frame, b17.start, b17.end, { keepAtEnd: true });

  // Beat 15 cues
  const b15Profile = cueFrame(c15, "profile", 80, chapter.startFrame);
  const b15Embarrassing = cueFrame(c15, "embarrassing", 220, chapter.startFrame);
  const b15Leak = cueFrame(c15, "leak", 450, chapter.startFrame);
  const b15Injection = cueFrame(c15, "injection", 600, chapter.startFrame);
  const b15Boundaries = cueFrame(c15, "boundaries", 770, chapter.startFrame);

  // Beat 16 cues
  const b16Layered = cueFrame(c16, "layered", 100, chapter.startFrame);
  const b16Container = cueFrame(c16, "container", 240, chapter.startFrame);
  const b16Egress = cueFrame(c16, "egress", 450, chapter.startFrame);
  const b16Credentials = cueFrame(c16, "credentials", 610, chapter.startFrame);
  const b16Proxies = cueFrame(c16, "proxies", 740, chapter.startFrame);

  // Beat 17 cues
  const b17Keystroke = cueFrame(c17, "keystroke", 130, chapter.startFrame);
  const b17Tiered = cueFrame(c17, "tiered", 260, chapter.startFrame);
  const b17Momentum = cueFrame(c17, "momentum", 440, chapter.startFrame);
  const b17Gate = cueFrame(c17, "gate", 620, chapter.startFrame);
  const b17Blocked = cueFrame(c17, "blocked", 730, chapter.startFrame);

  // Beat 15 animations
  const leakP = progressBetween(frame, b15Leak, b15Leak + 36);
  const injectPkt = progressBetween(frame, b15Injection, b15Injection + 34);
  const wallLock = springAt(frame, fps, b15Boundaries, { damping: 14, stiffness: 150 });
  const radarPulse = pulse(frame, b15Leak, 48);

  // Beat 16 animations
  const shield1 = springAt(frame, fps, b16Container, { damping: 16, stiffness: 130 });
  const shield2 = springAt(frame, fps, b16Egress, { damping: 16, stiffness: 130 });
  const vaultPop = springAt(frame, fps, b16Credentials, { damping: 15, stiffness: 140 });
  const proxyPkt = progressBetween(frame, b16Proxies, b16Proxies + 34);

  // Beat 17 animations
  const fastPkt = progressBetween(frame, b17Momentum, b17Momentum + 44);
  const gatePop = springAt(frame, fps, b17Gate, { damping: 15, stiffness: 150 });
  const blockPkt = progressBetween(frame, b17Blocked, b17Blocked + 26);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="rose">
      {/* Beat 15 SFX */}
      <Sfx name="whoosh-fast" from={b15Profile} durationInFrames={26} volume={0.22} />
      <Sfx name="bubble-pop" from={b15Embarrassing} volume={0.24} />
      <Sfx name="thud-low" from={b15Leak} volume={0.3} />
      <Sfx name="glitch-short" from={b15Injection} volume={0.28} />
      <Sfx name="magnetic-snap" from={b15Boundaries} volume={0.32} />

      {/* Beat 16 SFX */}
      <Sfx name="slide" from={b16Layered} durationInFrames={26} volume={0.22} />
      <Sfx name="magnetic-snap" from={b16Container} volume={0.28} />
      <Sfx name="toggle-on" from={b16Egress} durationInFrames={30} volume={0.26} />
      <Sfx name="pop-in" from={b16Credentials} volume={0.26} />
      <Sfx name="data-blip" from={b16Proxies} volume={0.28} />

      {/* Beat 17 SFX */}
      <Sfx name="mouse-click" from={b17Keystroke} volume={0.24} />
      <Sfx name="slide" from={b17Tiered} durationInFrames={26} volume={0.22} />
      <Sfx name="scale-up" from={b17Momentum} durationInFrames={34} volume={0.24} />
      <Sfx name="click-subtle" from={b17Gate} volume={0.26} />
      <Sfx name="error-buzz" from={b17Blocked} volume={0.26} />

      {/* BEAT 15: Autonomy vs Blast Radius (Full-Canvas Radar — No SectionTitle) */}
      <SceneBeat window={w15}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.62fr 1.38fr",
            gap: 48,
            alignItems: "center",
            height: 860,
          }}
        >
          {/* Left: Harmless Chat Box */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              padding: "44px 36px",
              borderRadius: 28,
              border: `1.5px solid ${TOKENS.colors.border}`,
              backgroundColor: "rgba(255,255,255,0.025)",
            }}
          >
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: "50%",
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `2px solid ${TONE_STYLES.cyan.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MessageSquare size={48} color={TOKENS.colors.accent} />
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textMuted, fontWeight: 700 }}>
                TEXT-ONLY CHATBOT
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700, marginTop: 6 }}>
                Zero Blast Radius
              </div>
              <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 10 }}>
                Worst case: an embarrassing paragraph
              </div>
            </div>
            <div style={{ opacity: fadeIn(frame, b15Embarrassing, 12) }}>
              <Pill tone="neutral" size="sm">
                NO SIDE EFFECTS
              </Pill>
            </div>
          </div>

          {/* Right: Expanding Blast-Radius Radar */}
          <div style={{ position: "relative", width: 1060, height: 760, margin: "0 auto" }}>
            <svg width={1060} height={760} viewBox="0 0 1060 760">
              {/* Concentric Blast Rings */}
              {BLAST_RINGS.map((ring, idx) => {
                const visible = leakP > idx * 0.22;
                const op = visible ? 0.25 + (1 - idx * 0.16) * 0.5 : 0.1;
                return (
                  <g key={ring.label} opacity={op}>
                    <circle
                      cx={530}
                      cy={380}
                      r={ring.r}
                      fill="rgba(251, 113, 133, 0.045)"
                      stroke={TOKENS.colors.accentRose}
                      strokeWidth={2}
                      strokeDasharray={idx % 2 === 1 ? "8 6" : undefined}
                    />
                    <text
                      x={530}
                      y={380 - ring.r + 24}
                      textAnchor="middle"
                      fill={TOKENS.colors.accentRose}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={16}
                      fontWeight={700}
                    >
                      {ring.label}
                    </text>
                  </g>
                );
              })}

              {/* Radar pulse ring */}
              {frame >= b15Leak && wallLock < 0.3 ? (
                <circle
                  cx={530}
                  cy={380}
                  r={70 + radarPulse * 255}
                  fill="none"
                  stroke={TOKENS.colors.accentRose}
                  strokeWidth={2.5}
                  opacity={1 - radarPulse}
                />
              ) : null}

              {/* Prompt Injection Vector piercing polite system prompt */}
              <SvgLink
                x1={985}
                y1={205}
                x2={600}
                y2={350}
                progress={frame >= b15Injection ? 1 : 0}
                tone="amber"
                strokeWidth={3.5}
                dashed
                arrow
              />
              <SvgPacket
                x1={985}
                y1={205}
                x2={600}
                y2={350}
                progress={injectPkt}
                tone="amber"
                label="Prompt Injection"
              />

              {/* Solid Cyan Technical Perimeter snapping down on "boundaries" */}
              {wallLock > 0.05 ? (
                <circle
                  cx={530}
                  cy={380}
                  r={interpolate(wallLock, [0, 1], [380, 142])}
                  fill="none"
                  stroke={TOKENS.colors.accent}
                  strokeWidth={6}
                  opacity={wallLock}
                />
              ) : null}
            </svg>

            {/* Center: Unrestricted Shell Core */}
            <div
              style={{
                position: "absolute",
                left: 530 - 66,
                top: 380 - 66,
                width: 132,
                height: 132,
                borderRadius: "50%",
                backgroundColor: TOKENS.colors.surface,
                border: `3px solid ${
                  wallLock > 0.3 ? TOKENS.colors.accent : TOKENS.colors.accentRose
                }`,
                boxShadow: `0 0 36px ${
                  wallLock > 0.3 ? TOKENS.colors.accentGlow : TOKENS.colors.accentRoseGlow
                }`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
              }}
            >
              <Terminal
                size={38}
                color={wallLock > 0.3 ? TOKENS.colors.accent : TOKENS.colors.accentRose}
              />
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800 }}>
                SHELL
              </span>
            </div>

            {/* Bottom Callout */}
            <div
              style={{
                position: "absolute",
                bottom: 10,
                left: 0,
                right: 0,
                display: "flex",
                justifyContent: "center",
                opacity: Math.max(0.25, wallLock),
              }}
            >
              <Pill tone={wallLock > 0.3 ? "cyan" : "rose"} size="md">
                {wallLock > 0.3
                  ? "HARNESS ENFORCES HARD TECHNICAL BOUNDARIES"
                  : "UNRESTRICTED SHELL = HIGH BLAST RADIUS"}
              </Pill>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 16: Layered Containment & Isolation (Full-Canvas Shield Fortress — No SectionTitle) */}
      <SceneBeat window={w16}>
        <div style={{ position: "relative", width: 1760, height: 840 }}>
          <svg
            width={1760}
            height={840}
            viewBox="0 0 1760 840"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Outer Shield 2: FS & Network Egress Policy */}
            <rect
              x={420}
              y={105}
              width={850}
              height={630}
              rx={38}
              fill="rgba(56, 189, 248, 0.05)"
              stroke={shield2 > 0.25 ? TOKENS.colors.accent : TOKENS.colors.border}
              strokeWidth={3}
              strokeDasharray="12 8"
              opacity={0.35 + shield2 * 0.65}
            />
            {/* Inner Shield 1: Container / Git Worktree */}
            <rect
              x={510}
              y={205}
              width={670}
              height={430}
              rx={30}
              fill="rgba(52, 211, 153, 0.06)"
              stroke={shield1 > 0.25 ? TOKENS.colors.accentEmerald : TOKENS.colors.border}
              strokeWidth={3}
              opacity={0.35 + shield1 * 0.65}
            />

            {/* Authorized Proxy Channel -> External Credential Vault */}
            <SvgLink
              x1={1010}
              y1={420}
              x2={1360}
              y2={420}
              progress={vaultPop}
              tone="amber"
              strokeWidth={4}
              arrow
            />
            <SvgPacket
              x1={1360}
              y1={420}
              x2={1010}
              y2={420}
              progress={proxyPkt}
              tone="emerald"
              label="approved call"
            />
          </svg>

          {/* Far Left: Host OS (Untouched) */}
          <div style={{ position: "absolute", left: 30, top: 315, width: 320 }}>
            <NodeBox
              tag="HOST MACHINE"
              title="Developer OS"
              subtitle="Private files & SSH keys stay completely untouched"
              tone="neutral"
            />
          </div>

          {/* Shield 2 Header */}
          <div
            style={{
              position: "absolute",
              left: 460,
              top: 126,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <ShieldCheck size={28} color={TOKENS.colors.accent} />
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.accent }}>
              SHIELD 2 · FILESYSTEM &amp; NETWORK EGRESS POLICY
            </span>
          </div>

          {/* Shield 1 Header */}
          <div
            style={{
              position: "absolute",
              left: 550,
              top: 230,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <BrandLogo name="docker" size={30} />
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
              SHIELD 1 · CONTAINER / ISOLATED GIT WORKTREE
            </span>
          </div>

          {/* Inner Core: Agent Process */}
          <div style={{ position: "absolute", left: 645, top: 335, width: 360 }}>
            <NodeBox
              tag="SANDBOXED RUNTIME"
              title="Agent Process"
              subtitle="Scoped strictly to /workspace"
              tone="cyan"
              glow
            />
          </div>

          {/* Egress Block Pills at Bottom of Shield 2 */}
          <div
            style={{
              position: "absolute",
              left: 515,
              top: 660,
              display: "flex",
              gap: 18,
              opacity: Math.max(0.2, shield2),
            }}
          >
            <Pill tone="emerald" size="sm">
              ✓ /workspace
            </Pill>
            <Pill tone="rose" size="sm">
              ✕ ~/.ssh blocked
            </Pill>
            <Pill tone="rose" size="sm">
              ✕ unknown egress denied
            </Pill>
          </div>

          {/* Far Right: External Credential Vault Proxy */}
          <div style={{ position: "absolute", left: 1375, top: 295, width: 350 }}>
            <NodeBox
              tag="OUTSIDE PROMPT"
              title="Credential Proxy"
              subtitle="Secrets never enter LLM context; injected only on approved requests"
              tone="amber"
              glow={vaultPop > 0.3}
              dim={vaultPop < 0.1}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14, color: TOKENS.colors.accentWarm, fontFamily: TOKENS.fonts.mono, fontSize: 15 }}>
                <KeyRound size={20} /> Scoped &amp; short-lived tokens
              </div>
            </NodeBox>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 17: Tiered Approval Gates & Least Privilege (3 Traffic-Light Lanes, keepAtEnd) */}
      <SceneBeat window={w17}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 38,
            justifyContent: "center",
            height: 840,
          }}
        >
          {/* Lane 1: Auto-Approve Fast Path */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "330px 1fr 290px",
              gap: 32,
              alignItems: "center",
              padding: "28px 34px",
              borderRadius: 24,
              backgroundColor: "rgba(52, 211, 153, 0.06)",
              border: `2px solid ${
                frame >= b17Momentum ? TOKENS.colors.accentEmerald : TOKENS.colors.border
              }`,
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: TOKENS.colors.accentEmerald, fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800 }}>
                <CheckCircle2 size={20} /> TIER 1 · AUTO-ALLOW
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, marginTop: 6 }}>
                Safe Reads &amp; Tests
              </div>
            </div>

            <div style={{ position: "relative", height: 74, display: "flex", alignItems: "center" }}>
              <svg width={940} height={74} viewBox="0 0 940 74">
                <SvgLink x1={20} y1={37} x2={910} y2={37} progress={1} tone="emerald" strokeWidth={4} arrow />
                <SvgPacket x1={20} y1={37} x2={910} y2={37} progress={fastPkt} tone="emerald" label="grep + pytest" />
              </svg>
            </div>

            <Pill tone="emerald" size="md" style={{ justifyContent: "center" }}>
              HIGH MOMENTUM →
            </Pill>
          </div>

          {/* Lane 2: Human Approval Gate */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "330px 1fr 290px",
              gap: 32,
              alignItems: "center",
              padding: "28px 34px",
              borderRadius: 24,
              backgroundColor: "rgba(245, 158, 11, 0.06)",
              border: `2px solid ${
                gatePop > 0.25 ? TOKENS.colors.accentWarm : TOKENS.colors.border
              }`,
              boxShadow: gatePop > 0.25 ? `0 0 32px ${TOKENS.colors.accentWarmGlow}` : "none",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: TOKENS.colors.accentWarm, fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800 }}>
                <UserCheck size={20} /> TIER 2 · HUMAN GATE
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, marginTop: 6 }}>
                State-Changing Ops
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Pill tone="amber" size="sm">
                git push
              </Pill>
              <Pill tone="amber" size="sm">
                install pkg
              </Pill>
              <Pill tone="amber" size="sm">
                external API
              </Pill>
              <div
                style={{
                  marginLeft: "auto",
                  padding: "12px 20px",
                  borderRadius: 14,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  display: "flex",
                  gap: 14,
                  opacity: Math.max(0.25, gatePop),
                }}
              >
                <span style={{ color: TOKENS.colors.accentEmerald, fontWeight: 800 }}>[Approve]</span>
                <span style={{ color: TOKENS.colors.accentRose, fontWeight: 800 }}>[Reject]</span>
              </div>
            </div>

            <Pill tone="amber" size="md" style={{ justifyContent: "center" }}>
              PAUSE &amp; CONFIRM
            </Pill>
          </div>

          {/* Lane 3: Hard Deny */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "330px 1fr 290px",
              gap: 32,
              alignItems: "center",
              padding: "28px 34px",
              borderRadius: 24,
              backgroundColor: "rgba(251, 113, 133, 0.06)",
              border: `2px solid ${
                frame >= b17Blocked ? TOKENS.colors.accentRose : TOKENS.colors.border
              }`,
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: TOKENS.colors.accentRose, fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800 }}>
                <ShieldOff size={20} /> TIER 3 · HARD DENY
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, marginTop: 6 }}>
                Destructive Actions
              </div>
            </div>

            <div style={{ position: "relative", height: 74, display: "flex", alignItems: "center" }}>
              <svg width={940} height={74} viewBox="0 0 940 74">
                <SvgLink x1={20} y1={37} x2={720} y2={37} progress={1} tone="rose" strokeWidth={4} />
                <line x1={735} y1={8} x2={735} y2={66} stroke={TOKENS.colors.accentRose} strokeWidth={8} strokeLinecap="round" />
                <SvgPacket x1={20} y1={37} x2={710} y2={37} progress={blockPkt} tone="rose" label="force push main" />
              </svg>
            </div>

            <Pill tone="rose" size="md" style={{ justifyContent: "center" }}>
              <Ban size={18} /> BLOCKED OUTRIGHT
            </Pill>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
