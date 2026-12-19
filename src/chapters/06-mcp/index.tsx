import React from "react";
import {
  CheckCircle2,
  FileText,
  MessageSquare,
  Plug,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import { BrandLogo } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

type DrawerProps = {
  tone: SemanticTone;
  icon: React.ReactNode;
  label: string;
  caption: string;
  top: number;
  progress: number;
  children: React.ReactNode;
};

const Drawer: React.FC<DrawerProps> = ({
  tone,
  icon,
  label,
  caption,
  top,
  progress,
  children,
}) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        position: "absolute",
        left: 24,
        top,
        width: 562,
        height: 178,
        borderRadius: 18,
        backgroundColor: TOKENS.colors.surfaceMuted,
        border: `1.5px solid ${t.border}`,
        boxShadow: `0 0 20px ${t.glow}, 0 10px 22px rgba(0,0,0,0.25)`,
        padding: "14px 18px",
        opacity: progress,
        transform: `translateX(${interpolate(progress, [0, 1], [-18, 0])}px) scale(${interpolate(
          progress,
          [0, 1],
          [0.96, 1]
        )})`,
        transformOrigin: "left center",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ display: "inline-flex", flexShrink: 0 }}>{icon}</span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: t.main,
          }}
        >
          {label}
        </span>
        <span
          style={{
            marginLeft: "auto",
            fontSize: 14,
            color: TOKENS.colors.textSecondary,
          }}
        >
          {caption}
        </span>
      </div>
      <div style={{ marginTop: 14 }}>{children}</div>
    </div>
  );
};

const CAPABILITY_DOTS = [0, 1, 2];

export const McpChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, 1061);
  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const portableCue = cueFrame(clip, "portable", 185, chapter.startFrame);
  const rolesCue = cueFrame(clip, "roles", 302, chapter.startFrame);
  const resourcesCue = cueFrame(clip, "resources", 542, chapter.startFrame);
  const writeCue = cueFrame(clip, "Write", 679, chapter.startFrame);
  const discoverCue = cueFrame(clip, "discover", 750, chapter.startFrame);
  const consentCue = cueFrame(clip, "consent", 941, chapter.startFrame);
  const untrustedCue = cueFrame(clip, "untrusted", 1011, chapter.startFrame);

  // Portable cable + server
  const serverP = springAt(frame, fps, portableCue, { damping: 18, stiffness: 135 });
  const cableDraw = progressBetween(frame, portableCue, portableCue + 28);
  const plugP = springAt(frame, fps, portableCue + 22, { damping: 15, stiffness: 170 });
  const looseCableOpacity = 1 - progressBetween(frame, portableCue, portableCue + 8);

  // Roles
  const rolesP = springAt(frame, fps, rolesCue, { damping: 16, stiffness: 160 });
  const jsonRpcP = springAt(frame, fps, rolesCue + 4, { damping: 17, stiffness: 150 });

  // Server drawers
  const toolsP = springAt(frame, fps, resourcesCue, { damping: 16, stiffness: 165 });
  const resourcesP = springAt(frame, fps, resourcesCue + 8, { damping: 16, stiffness: 165 });
  const promptsP = springAt(frame, fps, resourcesCue + 16, { damping: 16, stiffness: 165 });
  const introFade = 1 - progressBetween(frame, resourcesCue - 4, resourcesCue + 8);

  // Discover: extra hosts + safety
  const host1P = springAt(frame, fps, discoverCue, { damping: 16, stiffness: 160 });
  const host2P = springAt(frame, fps, discoverCue + 10, { damping: 16, stiffness: 160 });
  const lane1Draw = progressBetween(frame, discoverCue + 8, discoverCue + 32);
  const lane2Draw = progressBetween(frame, discoverCue + 16, discoverCue + 40);
  const packet1P = progressBetween(frame, discoverCue + 22, discoverCue + 48);
  const packet2P = progressBetween(frame, discoverCue + 30, discoverCue + 56);
  const payoffP = springAt(frame, fps, writeCue, { damping: 18, stiffness: 145 });
  const consentP = springAt(frame, fps, discoverCue + 24, { damping: 16, stiffness: 170 });
  const untrustedP = springAt(frame, fps, discoverCue + 32, { damping: 16, stiffness: 170 });

  const consentPulse =
    frame >= consentCue ? Math.max(0, 1 - (frame - consentCue) / 26) : 0;
  const untrustedPulse =
    frame >= untrustedCue ? Math.max(0, 1 - (frame - untrustedCue) / 24) : 0;

  // Loose cable sway + live caret for frame 0
  const sway = Math.sin(frame * 0.075) * 4;
  const caretOn = Math.floor(frame / 14) % 2 === 0;

  const laneY = 312;
  const portY = 312;

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="slide" from={portableCue} volume={0.24} />
      <Sfx name="pop-in" from={rolesCue} volume={0.25} />
      <Sfx name="data-blip" from={resourcesCue} volume={0.26} />
      <Sfx name="success-ding" from={discoverCue} volume={0.24} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* ---------------- Connector lanes (SVG) ---------------- */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}
          >
            {/* Loose cable before "portable" snaps in */}
            <g opacity={looseCableOpacity}>
              <SvgPathDraw
                d={`M 660 ${portY} C 742 ${portY}, 774 ${portY + 78}, 752 ${portY + 156 + sway}`}
                progress={1}
                tone="amber"
                strokeWidth={4}
              />
              <circle cx={752} cy={portY + 158 + sway} r={9} fill={TOKENS.colors.accentWarm} />
              <circle
                cx={752}
                cy={portY + 158 + sway}
                r={16}
                fill="none"
                stroke={TONE_STYLES.amber.border}
                strokeWidth={2}
              />
            </g>

            {/* Standard plugged cable */}
            <SvgLink
              x1={660}
              y1={laneY}
              x2={1100}
              y2={laneY}
              progress={cableDraw}
              tone="cyan"
              strokeWidth={4}
            />
            {cableDraw > 0.96 ? (
              <>
                <rect
                  x={666}
                  y={laneY - 10}
                  width={20}
                  height={20}
                  rx={5}
                  fill={TOKENS.colors.accent}
                  opacity={plugP}
                />
                <rect
                  x={1080}
                  y={laneY - 10}
                  width={20}
                  height={20}
                  rx={5}
                  fill={TOKENS.colors.accentEmerald}
                  opacity={plugP}
                />
              </>
            ) : null}

            {/* Reveal links for additional hosts */}
            <SvgLink
              x1={360}
              y1={607}
              x2={1100}
              y2={607}
              progress={lane1Draw}
              tone="cyan"
              strokeWidth={3}
              dashed
              arrow
            />
            <SvgLink
              x1={360}
              y1={717}
              x2={1100}
              y2={717}
              progress={lane2Draw}
              tone="cyan"
              strokeWidth={3}
              dashed
              arrow
            />
            <SvgPacket x1={360} y1={607} x2={1100} y2={607} progress={packet1P} tone="cyan" radius={7} />
            <SvgPacket x1={360} y1={717} x2={1100} y2={717} progress={packet2P} tone="cyan" radius={7} />

            {/* JSON-RPC plaque tether */}
            <SvgLink
              x1={880}
              y1={284}
              x2={880}
              y2={laneY - 4}
              progress={jsonRpcP}
              tone="amber"
              strokeWidth={2.5}
              dashed
            />
          </svg>

          {/* ---------------- Host app window (alive at frame 0) ---------------- */}
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 104,
              width: 600,
              height: 396,
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}, 0 18px 38px rgba(0,0,0,0.34)`,
              overflow: "hidden",
            }}
          >
            {/* Window chrome */}
            <div
              style={{
                height: 58,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 20px",
                backgroundColor: "rgba(255,255,255,0.03)",
                borderBottom: `1px solid ${TOKENS.colors.border}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ display: "flex", gap: 6 }}>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: TOKENS.colors.accentRose,
                      opacity: 0.75,
                    }}
                  />
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: TOKENS.colors.accentWarm,
                      opacity: 0.75,
                    }}
                  />
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: TOKENS.colors.accentEmerald,
                      opacity: 0.75,
                    }}
                  />
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  your-ai-app
                </span>
              </div>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TOKENS.colors.accent,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1px solid ${TONE_STYLES.cyan.border}`,
                  padding: "4px 10px",
                  borderRadius: 999,
                }}
              >
                host window
              </span>
            </div>

            {/* Chat mock inside host */}
            <div
              style={{
                position: "absolute",
                left: 26,
                top: 82,
                width: 356,
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1px solid ${TONE_STYLES.cyan.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <MessageSquare size={18} color={TOKENS.colors.accent} strokeWidth={2.3} />
                </div>
                <div
                  style={{
                    backgroundColor: TOKENS.colors.surfaceMuted,
                    border: `1px solid ${TOKENS.colors.border}`,
                    borderRadius: 16,
                    borderTopLeftRadius: 4,
                    padding: "12px 16px",
                    fontSize: 20,
                    fontWeight: 600,
                    lineHeight: 1.3,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  What&apos;s the weather in Paris?
                </div>
              </div>
              <div
                style={{
                  marginTop: 14,
                  marginLeft: 46,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                <span>thinking</span>
                <span
                  style={{
                    width: 8,
                    height: 18,
                    backgroundColor: TOKENS.colors.accent,
                    opacity: caretOn ? 0.9 : 0.15,
                  }}
                />
              </div>

              <div
                style={{
                  marginTop: 24,
                  padding: "10px 14px",
                  borderRadius: 12,
                  backgroundColor: "rgba(255,255,255,0.035)",
                  border: `1px dashed ${TOKENS.colors.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  lineHeight: 1.45,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                <span style={{ color: TOKENS.colors.accent }}>app-specific</span> tool wiring
                <div style={{ marginTop: 4, color: TOKENS.colors.textMuted }}>
                  every app builds its own list
                </div>
              </div>
            </div>

            {/* Client connector inside host */}
            <div
              style={{
                position: "absolute",
                left: 410,
                top: 122,
                width: 168,
                height: 174,
                borderRadius: 18,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                boxShadow: `0 0 20px ${TONE_STYLES.amber.glow}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  backgroundColor: "rgba(19, 27, 46, 0.55)",
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Plug size={30} color={TOKENS.colors.accentWarm} strokeWidth={2.3} />
              </div>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accentWarm,
                  opacity: rolesP,
                }}
              >
                MCP CLIENT
              </span>
              <span
                style={{
                  fontSize: 13,
                  color: TOKENS.colors.textSecondary,
                  opacity: 1 - rolesP * 0.4,
                }}
              >
                connector
              </span>
            </div>

            {/* Client-to-socket lead + host socket on right edge */}
            <div
              style={{
                position: "absolute",
                left: 576,
                top: 207,
                width: 14,
                height: 3,
                borderRadius: 999,
                backgroundColor: TOKENS.colors.accent,
                boxShadow: `0 0 10px ${TONE_STYLES.cyan.glow}`,
              }}
            />
            <div
              style={{
                position: "absolute",
                right: -14,
                top: portY - 104 - 14,
                width: 28,
                height: 28,
                borderRadius: 999,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `2px solid ${TONE_STYLES.cyan.border}`,
                boxShadow: `0 0 14px ${TONE_STYLES.cyan.glow}`,
              }}
            />
          </div>

          {/* Role pills along the chain */}
          <div
            style={{
              position: "absolute",
              left: 78,
              top: 68,
              opacity: rolesP,
              transform: `translateY(${interpolate(rolesP, [0, 1], [8, 0])}px)`,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "5px 13px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: TOKENS.colors.accent,
              }}
            >
              HOST · AI application
            </span>
          </div>
          <div
            style={{
              position: "absolute",
              left: 396,
              top: 68,
              opacity: rolesP,
              transform: `translateY(${interpolate(rolesP, [0, 1], [8, 0])}px)`,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "5px 13px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: TOKENS.colors.accentWarm,
              }}
            >
              CLIENT · sits inside host
            </span>
          </div>
          <div
            style={{
              position: "absolute",
              left: 1100,
              top: 68,
              opacity: rolesP,
              transform: `translateY(${interpolate(rolesP, [0, 1], [8, 0])}px)`,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "5px 13px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: TOKENS.colors.accentEmerald,
              }}
            >
              SERVER · exposes capabilities
            </span>
          </div>

          {/* MCP protocol mark in the lane */}
          <div
            style={{
              position: "absolute",
              left: 720,
              top: 124,
              width: 320,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              opacity: serverP,
              transform: `translateY(${interpolate(serverP, [0, 1], [12, 0])}px)`,
            }}
          >
            <BrandLogo name="mcp" size={46} />
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: TOKENS.colors.textSecondary,
              }}
            >
              MODEL CONTEXT PROTOCOL
            </span>
          </div>

          {/* JSON-RPC plaque */}
          <div
            style={{
              position: "absolute",
              left: 752,
              top: 222,
              width: 256,
              height: 62,
              borderRadius: 16,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${TONE_STYLES.amber.border}`,
              boxShadow: `0 0 22px ${TONE_STYLES.amber.glow}, 0 10px 22px rgba(0,0,0,0.3)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              opacity: jsonRpcP,
              transform: `scale(${interpolate(jsonRpcP, [0, 1], [0.84, 1])})`,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 21,
                fontWeight: 800,
                color: TOKENS.colors.accentWarm,
                letterSpacing: "0.03em",
              }}
            >
              JSON-RPC 2.0
            </span>
            <span style={{ fontSize: 13, color: TOKENS.colors.textSecondary }}>
              open protocol lane
            </span>
          </div>

          {/* ---------------- MCP Server block ---------------- */}
          <div
            style={{
              position: "absolute",
              left: 1100,
              top: 104,
              width: 610,
              height: 710,
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${TONE_STYLES.emerald.border}`,
              boxShadow: `0 0 34px ${TONE_STYLES.emerald.glow}, 0 18px 40px rgba(0,0,0,0.36)`,
              opacity: serverP,
              transform: `translateX(${interpolate(serverP, [0, 1], [42, 0])}px)`,
              overflow: "hidden",
            }}
          >
            {/* Server header */}
            <div
              style={{
                height: 86,
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "0 24px",
                backgroundColor: "rgba(255,255,255,0.03)",
                borderBottom: `1px solid ${TOKENS.colors.border}`,
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 16,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Server size={28} color={TOKENS.colors.accentEmerald} strokeWidth={2.3} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  MCP SERVER
                </div>
                <div style={{ marginTop: 2, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                  one server, many compatible hosts
                </div>
              </div>
              <div
                style={{
                  marginLeft: "auto",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                  opacity: plugP,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: TOKENS.colors.accentEmerald,
                    boxShadow: `0 0 10px ${TOKENS.colors.accentEmerald}`,
                  }}
                />
                connected
              </div>
            </div>

            {/* Server body: pre-resources idle state */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 86,
                bottom: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                opacity: introFade,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  color: TOKENS.colors.textSecondary,
                }}
              >
                CAPABILITIES
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                {CAPABILITY_DOTS.map((dot) => {
                  const wave = 0.45 + 0.55 * Math.abs(Math.sin(frame * 0.12 - dot * 0.9));
                  return (
                    <span
                      key={dot}
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        backgroundColor: TOKENS.colors.accentEmerald,
                        opacity: wave,
                        transform: `scale(${0.8 + wave * 0.35})`,
                      }}
                    />
                  );
                })}
              </div>
              <div style={{ fontSize: 16, color: TOKENS.colors.textMuted }}>
                waiting for a request over JSON-RPC
              </div>
            </div>

            {/* Server drawers reveal on "resources" */}
            <Drawer
              tone="cyan"
              icon={<Wrench size={19} color={TOKENS.colors.accent} strokeWidth={2.4} />}
              label="TOOLS"
              caption="the model may call"
              top={100}
              progress={toolsP}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {["get_weather", "create_ticket"].map((tool) => (
                  <span
                    key={tool}
                    style={{
                      padding: "10px 16px",
                      borderRadius: 12,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      fontWeight: 700,
                      color: TOKENS.colors.accent,
                    }}
                  >
                    {tool}()
                  </span>
                ))}
              </div>
              <div style={{ marginTop: 12, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                structured arguments in, structured results out
              </div>
            </Drawer>

            <Drawer
              tone="amber"
              icon={<FileText size={19} color={TOKENS.colors.accentWarm} strokeWidth={2.4} />}
              label="RESOURCES"
              caption="the host can read"
              top={296}
              progress={resourcesP}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "11px 18px",
                  borderRadius: 12,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                }}
              >
                <FileText size={20} strokeWidth={2.3} />
                docs://runbook
              </div>
              <div style={{ marginTop: 12, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                context the host pulls in by URI
              </div>
            </Drawer>

            <Drawer
              tone="emerald"
              icon={<Sparkles size={19} color={TOKENS.colors.accentEmerald} strokeWidth={2.4} />}
              label="PROMPTS"
              caption="reusable workflows"
              top={492}
              progress={promptsP}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "11px 18px",
                  borderRadius: 12,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                <Sparkles size={20} strokeWidth={2.3} />
                summarize_pr
              </div>
              <div style={{ marginTop: 12, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                templated flows a host can offer users
              </div>
            </Drawer>
          </div>

          {/* ---------------- Additional compatible hosts (discover) ---------------- */}
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 558,
              width: 300,
              height: 98,
              borderRadius: 18,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: "0 12px 26px rgba(0,0,0,0.3)",
              padding: "0 20px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              opacity: host1P,
              transform: `translateX(${interpolate(host1P, [0, 1], [-28, 0])}px)`,
            }}
          >
            <BrandLogo name="vscode" size={36} />
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 23,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                VS Code
              </span>
              <span style={{ fontSize: 13, color: TOKENS.colors.textSecondary }}>
                compatible host
              </span>
            </div>
            <div
              style={{
                marginLeft: "auto",
                width: 30,
                height: 30,
                borderRadius: 999,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Plug size={15} color={TOKENS.colors.accentWarm} strokeWidth={2.5} />
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 60,
              top: 668,
              width: 300,
              height: 98,
              borderRadius: 18,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: "0 12px 26px rgba(0,0,0,0.3)",
              padding: "0 20px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              opacity: host2P,
              transform: `translateX(${interpolate(host2P, [0, 1], [-28, 0])}px)`,
            }}
          >
            <BrandLogo name="cursor" size={36} />
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 23,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Cursor
              </span>
              <span style={{ fontSize: 13, color: TOKENS.colors.textSecondary }}>
                compatible host
              </span>
            </div>
            <div
              style={{
                marginLeft: "auto",
                width: 30,
                height: 30,
                borderRadius: 999,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Plug size={15} color={TOKENS.colors.accentWarm} strokeWidth={2.5} />
            </div>
          </div>

          {/* ---------------- Footer: payoff line + safety chips ---------------- */}
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 848,
              width: 1650,
              height: 54,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 19,
                fontWeight: 800,
                color: TOKENS.colors.accentEmerald,
                whiteSpace: "nowrap",
                opacity: payoffP,
                transform: `translateY(${interpolate(payoffP, [0, 1], [12, 0])}px)`,
              }}
            >
              <CheckCircle2 size={21} strokeWidth={2.6} />
              Write once · any compatible host
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "10px 18px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1.5px solid ${
                    consentPulse > 0.05 ? TOKENS.colors.accent : TONE_STYLES.cyan.border
                  }`,
                  boxShadow: `0 0 ${10 + consentPulse * 24}px ${TOKENS.colors.accentGlow}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: TOKENS.colors.accent,
                  whiteSpace: "nowrap",
                  opacity: consentP,
                  transform: `translateY(${interpolate(consentP, [0, 1], [10, 0])}px)`,
                }}
              >
                <ShieldCheck size={19} strokeWidth={2.5} />
                user consent
              </div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "10px 18px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `1.5px solid ${
                    untrustedPulse > 0.05 ? TOKENS.colors.accentWarm : TONE_STYLES.amber.border
                  }`,
                  boxShadow: `0 0 ${10 + untrustedPulse * 24}px ${TOKENS.colors.accentWarmGlow}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  whiteSpace: "nowrap",
                  opacity: untrustedP,
                  transform: `translateY(${interpolate(untrustedP, [0, 1], [10, 0])}px)`,
                }}
              >
                <ShieldCheck size={19} strokeWidth={2.5} />
                untrusted descriptions = data
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
