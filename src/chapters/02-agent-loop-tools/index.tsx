import React from "react";
import {
  AlertOctagon,
  CheckCircle2,
  Clock,
  FileCode2,
  RefreshCw,
  Scissors,
  Search,
  Terminal,
  Wrench,
  XCircle,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import type { ChapterComponentProps } from "../index";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { CodePanel, NodeBox, SvgLink, SvgPacket } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
  stagger,
} from "../../ui/motion";
import { DataChip, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const BLOATED_TOOLS = [
  "read_v1",
  "read_v2",
  "grep_raw",
  "search_dir",
  "find_files",
  "patch_old",
  "write_tmp",
  "exec_cmd",
  "sh_sync",
  "lint_js",
  "lint_ts",
  "ast_read",
  "git_diff_v2",
  "cat_lines",
  "sed_edit",
  "list_tree",
];

const SURGICAL_TOOLS = [
  { name: "read_file", desc: "Read exact line range", icon: FileCode2 },
  { name: "grep_search", desc: "Fast regex code search", icon: Search },
  { name: "edit_file", desc: "Surgical old → new patch", icon: Wrench },
  { name: "glob_files", desc: "Locate files by pattern", icon: FileCode2 },
  { name: "run_shell", desc: "Sandboxed command exec", icon: Terminal },
];

export const AgentLoopToolsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c4 = clips[0];
  const c5 = clips[1];
  const c6 = clips[2];
  const c7 = clips[3];

  const b4 = clipRange(c4, chapter.startFrame, 0, 900);
  const b5 = clipRange(c5, chapter.startFrame, b4.end, 900);
  const b6 = clipRange(c6, chapter.startFrame, b5.end, 850);
  const b7 = clipRange(c7, chapter.startFrame, b6.end, 900);

  const w4 = sceneWindow(frame, b4.start, b4.end);
  const w5 = sceneWindow(frame, b5.start, b5.end);
  const w6 = sceneWindow(frame, b6.start, b6.end);
  const w7 = sceneWindow(frame, b7.start, b7.end, { keepAtEnd: true });

  // Beat 4 cues
  const b4Compact = cueFrame(c4, "compact", 120, chapter.startFrame);
  const b4Reasons = cueFrame(c4, "reasons", 240, chapter.startFrame);
  const b4Intercepts = cueFrame(c4, "intercepts", 380, chapter.startFrame);
  const b4Captures = cueFrame(c4, "captures", 540, chapter.startFrame);
  const b4Lap = cueFrame(c4, "lap", 760, chapter.startFrame);

  // Beat 5 cues
  const b5Interface = cueFrame(c5, "interface", 90, chapter.startFrame);
  const b5Forty = cueFrame(c5, "forty", 190, chapter.startFrame);
  const b5Ergonomic = cueFrame(c5, "ergonomic", 420, chapter.startFrame, 0);
  const b5Strict = cueFrame(c5, "strict", 600, chapter.startFrame);
  const b5Tweaking = cueFrame(c5, "tweaking", 780, chapter.startFrame);

  // Beat 6 cues
  const b6Naive = cueFrame(c6, "naive", 140, chapter.startFrame);
  const b6Shapes = cueFrame(c6, "shapes", 360, chapter.startFrame);
  const b6Snippet = cueFrame(c6, "snippet", 520, chapter.startFrame);
  const b6Steering = cueFrame(c6, "steering", 710, chapter.startFrame);

  // Beat 7 cues
  const b7Absorber = cueFrame(c7, "absorber", 110, chapter.startFrame);
  const b7Drown = cueFrame(c7, "drown", 310, chapter.startFrame);
  const b7Truncates = cueFrame(c7, "truncates", 420, chapter.startFrame);
  const b7Timeouts = cueFrame(c7, "timeouts", 620, chapter.startFrame);
  const b7Hiccup = cueFrame(c7, "hiccup", 790, chapter.startFrame);

  // Beat 4 loop geometry (4-node rectangle so forward and return arrows NEVER overlap)
  const edgeDraw = progressBetween(frame, b4Compact, b4Compact + 28);
  const pkt12 = progressBetween(frame, b4Intercepts, b4Intercepts + 36);
  const pkt23 = progressBetween(frame, b4Captures, b4Captures + 36);
  const pkt34 = progressBetween(frame, b4Lap - 30, b4Lap);
  const pkt41 = progressBetween(frame, b4Lap, b4Lap + 36);
  const turnNum = frame >= b4Lap + 18 ? 2 : 1;

  // Beat 5 transitions
  const ergonomicP = springAt(frame, fps, b5Ergonomic, { damping: 16, stiffness: 130 });
  const schemaReveal = progressBetween(frame, b5Interface, b5Interface + 40);
  const strictLit = frame >= b5Strict;

  // Beat 6 transitions
  const naiveLit = frame >= b6Naive;
  const shapedLit = frame >= b6Shapes;
  const snippetLit = frame >= b6Snippet;
  const steeringPkt = progressBetween(frame, b6Steering, b6Steering + 32);

  // Beat 7 transitions
  const logFloodPct = interpolate(
    progressBetween(frame, b7Drown, b7Drown + 26),
    [0, 1],
    [24, 100]
  );
  const truncP = springAt(frame, fps, b7Truncates, { damping: 16, stiffness: 140 });
  const timeoutPct = interpolate(
    progressBetween(frame, b7Timeouts - 12, b7Timeouts + 26),
    [0, 1],
    [15, 100]
  );
  const retryStep = frame >= b7Hiccup ? 3 : frame >= b7Timeouts + 30 ? 2 : 1;

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 4 SFX */}
      <Sfx name="whoosh-fast" from={b4Compact} durationInFrames={28} volume={0.24} />
      <Sfx name="pop-in" from={b4Reasons} volume={0.26} />
      <Sfx name="data-blip" from={b4Intercepts} volume={0.26} />
      <Sfx name="data-blip" from={b4Captures} volume={0.26} />
      <Sfx name="magnetic-snap" from={b4Lap} volume={0.28} />
      <Sfx name="tick-digital" from={b4Lap + 18} volume={0.32} />

      {/* Beat 5 SFX */}
      <Sfx name="slide" from={b5Interface} durationInFrames={26} volume={0.24} />
      <Sfx name="thud-low" from={b5Forty} volume={0.28} />
      <Sfx name="whoosh-soft" from={b5Ergonomic} durationInFrames={36} volume={0.24} />
      <Sfx name="marker-draw" from={b5Strict} volume={0.26} />
      <Sfx name="chime-positive" from={b5Tweaking} durationInFrames={40} volume={0.26} />

      {/* Beat 6 SFX */}
      <Sfx name="error-buzz" from={b6Naive} volume={0.26} />
      <Sfx name="magnetic-snap" from={b6Shapes} volume={0.28} />
      <Sfx name="pop-in" from={b6Snippet} volume={0.26} />
      <Sfx name="success-ding" from={b6Steering} durationInFrames={34} volume={0.28} />

      {/* Beat 7 SFX */}
      <Sfx name="slide" from={b7Absorber} durationInFrames={26} volume={0.24} />
      <Sfx name="thud-low" from={b7Drown} volume={0.28} />
      <Sfx name="swish" from={b7Truncates} volume={0.28} />
      <Sfx name="clock-tick" from={b7Timeouts} durationInFrames={36} volume={0.2} />
      <Sfx name="success-ding" from={b7Hiccup} durationInFrames={34} volume={0.28} />

      {/* BEAT 4: 4-Node Polygon Agent Loop (Full-Canvas — No SectionTitle) */}
      <SceneBeat window={w4}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Subtle grounding brand bar top-left */}
          <div style={{ display: "flex", gap: 14, alignItems: "center", paddingTop: 18 }}>
            <BrandChip name="claude-code" size={22} tone="cyan" />
            <BrandChip name="cursor" size={22} tone="neutral" />
            <BrandChip name="openai" label="Codex" size={22} tone="neutral" />
          </div>

          {/* Polygon Connectors & Packets */}
          <svg
            width={1760}
            height={880}
            viewBox="0 0 1760 880"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* 1. REASON (left-top) -> 2. ACT (right-top) */}
            <SvgLink
              x1={610}
              y1={230}
              x2={1140}
              y2={230}
              progress={edgeDraw}
              tone="cyan"
              strokeWidth={4}
              arrow
            />
            {/* 2. ACT -> 3. OBSERVE (right-bottom) */}
            <SvgLink
              x1={1370}
              y1={325}
              x2={1370}
              y2={580}
              progress={edgeDraw}
              tone="amber"
              strokeWidth={4}
              arrow
            />
            {/* 3. OBSERVE -> 4. DECIDE (left-bottom) */}
            <SvgLink
              x1={1140}
              y1={680}
              x2={610}
              y2={680}
              progress={edgeDraw}
              tone="emerald"
              strokeWidth={4}
              arrow
            />
            {/* 4. DECIDE -> 1. REASON (return leg) */}
            <SvgLink
              x1={380}
              y1={580}
              x2={380}
              y2={325}
              progress={edgeDraw}
              tone="cyan"
              strokeWidth={4}
              dashed
              arrow
            />

            <SvgPacket
              x1={610}
              y1={230}
              x2={1140}
              y2={230}
              progress={pkt12}
              tone="cyan"
              label="tool_call(edit)"
            />
            <SvgPacket
              x1={1370}
              y1={325}
              x2={1370}
              y2={580}
              progress={pkt23}
              tone="amber"
              label="stdout + exit 0"
            />
            <SvgPacket
              x1={1140}
              y1={680}
              x2={610}
              y2={680}
              progress={pkt34}
              tone="emerald"
              label="append obs"
            />
            <SvgPacket
              x1={380}
              y1={580}
              x2={380}
              y2={325}
              progress={pkt41}
              tone="cyan"
              label="next turn"
            />
          </svg>

          {/* Node 1: REASON */}
          <div style={{ position: "absolute", left: 160, top: 140, width: 440 }}>
            <NodeBox
              tag="STEP 01 · LLM"
              title="Reason & Select Action"
              subtitle="Reads conversation state and emits a structured tool call"
              tone="cyan"
              glow={frame >= b4Reasons}
              dim={frame < b4Reasons}
            />
          </div>

          {/* Node 2: ACT */}
          <div style={{ position: "absolute", left: 1150, top: 140, width: 440 }}>
            <NodeBox
              tag="STEP 02 · RUNTIME"
              title="Intercept & Execute"
              subtitle="Harness validates schema and runs the command in the workspace"
              tone="amber"
              glow={frame >= b4Intercepts}
              dim={frame < b4Intercepts}
            />
          </div>

          {/* Node 3: OBSERVE */}
          <div style={{ position: "absolute", left: 1150, top: 590, width: 440 }}>
            <NodeBox
              tag="STEP 03 · FEEDBACK"
              title="Capture Observation"
              subtitle="Collects stdout, diffs, and exit codes back into thread state"
              tone="emerald"
              glow={frame >= b4Captures}
              dim={frame < b4Captures}
            />
          </div>

          {/* Node 4: DECIDE */}
          <div style={{ position: "absolute", left: 160, top: 590, width: 440 }}>
            <NodeBox
              tag="STEP 04 · CONTROL"
              title="Stop or Loop Again"
              subtitle="Returns final answer if done, or launches the next turn"
              tone="cyan"
              glow={frame >= b4Lap}
              dim={frame < b4Lap}
            />
          </div>

          {/* Center Turn Telemetry Badge */}
          <div
            style={{
              position: "absolute",
              left: 880 - 125,
              top: 455 - 64,
              width: 250,
              height: 128,
              borderRadius: 24,
              border: `2px solid ${frame >= b4Lap ? TOKENS.colors.accent : TOKENS.colors.border}`,
              backgroundColor: "rgba(19, 27, 46, 0.85)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: frame >= b4Lap ? `0 0 34px ${TOKENS.colors.accentGlow}` : "none",
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOKENS.colors.textSecondary,
              }}
            >
              AGENT LOOP
            </div>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 44,
                fontWeight: 800,
                color: TOKENS.colors.accent,
              }}
            >
              TURN 0{turnNum}
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 5: Tool Schemas as the Agent's UI (Full-Canvas Split — No SectionTitle) */}
      <SceneBeat window={w5}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.95fr 1.05fr",
            gap: 56,
            alignItems: "center",
            height: 860,
          }}
        >
          {/* Left: 40-Tool Clutter -> 5-Tool Surgical Kit */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Top Cluttered Cloud */}
            <div
              style={{
                padding: "20px 24px",
                borderRadius: 20,
                border: `1.5px solid ${
                  frame >= b5Forty ? TONE_STYLES.rose.border : TOKENS.colors.border
                }`,
                backgroundColor:
                  frame >= b5Forty ? "rgba(251, 113, 133, 0.06)" : "rgba(255,255,255,0.02)",
                opacity: interpolate(ergonomicP, [0, 1], [1, 0.34]),
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: TOKENS.colors.accentRose,
                  }}
                >
                  40 OVERLAPPING TOOLS
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  HIGH HALLUCINATION RISK
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {BLOATED_TOOLS.map((tool) => (
                  <span
                    key={tool}
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      padding: "4px 10px",
                      borderRadius: 8,
                      backgroundColor: "rgba(251, 113, 133, 0.12)",
                      border: "1px solid rgba(251, 113, 133, 0.35)",
                      color: TOKENS.colors.accentRose,
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Lean Surgical Toolkit */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color:
                    ergonomicP > 0.2 ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted,
                }}
              >
                ERGONOMIC SURGICAL KIT (5 CORE TOOLS)
              </div>
              {SURGICAL_TOOLS.map((tool, idx) => {
                const Icon = tool.icon;
                const active = frame >= stagger(b5Ergonomic, idx, 5);
                return (
                  <div
                    key={tool.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "13px 18px",
                      borderRadius: 14,
                      backgroundColor: active ? TONE_STYLES.cyan.bg : "rgba(255,255,255,0.025)",
                      border: `1.5px solid ${
                        active ? TONE_STYLES.cyan.border : TOKENS.colors.border
                      }`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <Icon
                        size={22}
                        color={active ? TOKENS.colors.accent : TOKENS.colors.textMuted}
                      />
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 20,
                          fontWeight: 700,
                          color: active ? TOKENS.colors.textPrimary : TOKENS.colors.textMuted,
                        }}
                      >
                        {tool.name}
                      </span>
                    </div>
                    <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>
                      {tool.desc}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Clean Tool Schema CodePanel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <CodePanel
              title="edit_file.schema.json"
              badge="THE MODEL'S UI"
              tone={strictLit ? "emerald" : "cyan"}
              revealProgress={Math.max(0.25, schemaReveal)}
              fontSize={20}
              lines={[
                { text: "{", tone: "neutral" },
                { text: '  "name": "edit_file",', tone: "cyan", highlight: true },
                {
                  text: '  "description": "Replace one unique block in a file.",',
                  tone: strictLit ? "emerald" : "neutral",
                  highlight: strictLit,
                },
                { text: '  "parameters": {', tone: "neutral" },
                {
                  text: '    "path":       { "type": "string" },',
                  tone: strictLit ? "cyan" : "neutral",
                },
                {
                  text: '    "old_string": { "type": "string", "minLength": 1 },',
                  tone: strictLit ? "emerald" : "neutral",
                  highlight: strictLit,
                },
                {
                  text: '    "new_string": { "type": "string" }',
                  tone: strictLit ? "cyan" : "neutral",
                },
                { text: "  },", tone: "neutral" },
                {
                  text: '  "required": ["path", "old_string", "new_string"]',
                  tone: strictLit ? "amber" : "neutral",
                  highlight: strictLit,
                },
                { text: "}", tone: "neutral" },
              ]}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                ...slideUpStyle(frame, fps, b5Tweaking, 14),
              }}
            >
              <Pill tone="emerald" size="md">
                FIRST-TRY TOOL ACCURACY ↑
              </Pill>
              <span
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 34,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                Beats hours of prompt tweaking
              </span>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 6: Actionable Error Shaping (Full-Canvas Two-Lane Contrast — No SectionTitle) */}
      <SceneBeat window={w6}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 56,
            justifyContent: "center",
            height: 820,
          }}
        >
          {/* Top Lane: Naive Runtime */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: naiveLit ? TOKENS.colors.accentRose : TOKENS.colors.textMuted,
                marginBottom: 16,
              }}
            >
              NAIVE RUNTIME · RAW EXCEPTION DUMP
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "290px 1fr 330px",
                gap: 36,
                alignItems: "center",
              }}
            >
              <NodeBox
                tag="TOOL CALL"
                title="edit_file()"
                subtitle="Stale line snippet"
                tone="rose"
                dim={!naiveLit}
                compact
              />

              <div
                style={{
                  padding: "20px 24px",
                  borderRadius: 18,
                  backgroundColor: naiveLit ? "rgba(251, 113, 133, 0.1)" : TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${naiveLit ? TONE_STYLES.rose.border : TOKENS.colors.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  lineHeight: 1.5,
                  color: naiveLit ? TOKENS.colors.accentRose : TOKENS.colors.textMuted,
                }}
              >
                <div>Error: MatchFailedException (exit code 1)</div>
                <div style={{ opacity: 0.65 }}>
                  at PatchEngine.apply (/runtime/patch.js:214:19)
                </div>
                <div style={{ opacity: 0.45 }}>
                  at async Runner.dispatch (/runtime/loop.js:88:11)...
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "22px 24px",
                  borderRadius: 18,
                  backgroundColor: naiveLit ? TONE_STYLES.rose.bg : "rgba(255,255,255,0.02)",
                  border: `1.5px solid ${naiveLit ? TONE_STYLES.rose.border : TOKENS.colors.border}`,
                }}
              >
                <XCircle
                  size={34}
                  color={naiveLit ? TOKENS.colors.accentRose : TOKENS.colors.textMuted}
                />
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700 }}>Dead End</div>
                  <div style={{ fontSize: 16, color: TOKENS.colors.textSecondary }}>
                    Model guesses blindly
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: 1, backgroundColor: TOKENS.colors.border }} />

          {/* Bottom Lane: Harness Error Shaping */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: shapedLit ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted,
                marginBottom: 16,
              }}
            >
              THOUGHTFUL HARNESS · ACTIONABLE ERROR SHAPING
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "290px 260px 1fr 310px",
                gap: 28,
                alignItems: "center",
              }}
            >
              <NodeBox
                tag="TOOL CALL"
                title="edit_file()"
                subtitle="Stale line snippet"
                tone="cyan"
                dim={!shapedLit}
                compact
              />

              <NodeBox
                tag="INTERCEPTOR"
                title="Shape Error"
                subtitle="Strip stack trace, add recovery hint"
                tone="amber"
                glow={shapedLit && !snippetLit}
                dim={!shapedLit}
                compact
              />

              <div
                style={{
                  padding: "20px 24px",
                  borderRadius: 18,
                  backgroundColor: snippetLit
                    ? "rgba(52, 211, 153, 0.1)"
                    : TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${
                    snippetLit ? TONE_STYLES.emerald.border : TOKENS.colors.border
                  }`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  lineHeight: 1.55,
                  color: snippetLit ? TOKENS.colors.textPrimary : TOKENS.colors.textMuted,
                  boxShadow: snippetLit ? `0 0 28px ${TOKENS.colors.accentEmeraldGlow}` : "none",
                }}
              >
                <div style={{ color: TOKENS.colors.accentWarm }}>
                  status: &quot;target_snippet_not_found&quot;
                </div>
                <div style={{ color: TOKENS.colors.accentEmerald }}>
                  hint: &quot;Read lines 40-65 of auth.ts again before retrying.&quot;
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "22px 24px",
                  borderRadius: 18,
                  backgroundColor:
                    steeringPkt > 0.25 ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.02)",
                  border: `1.5px solid ${
                    steeringPkt > 0.25 ? TONE_STYLES.emerald.border : TOKENS.colors.border
                  }`,
                  boxShadow:
                    steeringPkt > 0.25 ? `0 0 28px ${TOKENS.colors.accentEmeraldGlow}` : "none",
                }}
              >
                <CheckCircle2
                  size={34}
                  color={steeringPkt > 0.25 ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted}
                />
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700 }}>Steering Signal</div>
                  <div style={{ fontSize: 16, color: TOKENS.colors.textSecondary }}>
                    Immediate self-correction
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 7: Guarding the Runtime Boundary (3-Channel Shock Absorber, keepAtEnd) */}
      <SceneBeat window={w7}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 36,
            justifyContent: "center",
            height: 860,
          }}
        >
          {/* Channel 1: Output Truncation */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "300px 1fr",
              gap: 36,
              alignItems: "center",
              padding: "26px 32px",
              borderLeft: `4px solid ${
                truncP > 0.3 ? TOKENS.colors.accentEmerald : TOKENS.colors.accentRose
              }`,
              backgroundColor: "rgba(255,255,255,0.025)",
              borderRadius: "0 22px 22px 0",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Scissors size={24} color={TOKENS.colors.accent} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TOKENS.colors.accent,
                  }}
                >
                  GUARD 01
                </span>
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, marginTop: 6 }}>
                Output Truncation
              </div>
              <div style={{ fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                Never flood the prompt with raw logs
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  opacity: interpolate(truncP, [0, 1], [1, 0.38]),
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      height: 22,
                      borderRadius: 999,
                      backgroundColor: "rgba(255,255,255,0.07)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${logFloodPct}%`,
                        height: "100%",
                        backgroundColor: TOKENS.colors.accentRose,
                      }}
                    />
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    color: TOKENS.colors.accentRose,
                    minWidth: 210,
                  }}
                >
                  50,000 LINES RAW
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  opacity: Math.max(0.2, truncP),
                }}
              >
                <DataChip label="Head 40L" tone="emerald" />
                <span style={{ fontFamily: TOKENS.fonts.mono, color: TOKENS.colors.textMuted }}>
                  ···
                </span>
                <DataChip label="Full Log → Disk" sublabel="/tmp/test-run.log" tone="cyan" />
                <span style={{ fontFamily: TOKENS.fonts.mono, color: TOKENS.colors.textMuted }}>
                  ···
                </span>
                <DataChip label="Tail 60L" tone="emerald" />
                <Pill tone="emerald" size="sm" style={{ marginLeft: "auto" }}>
                  PROMPT SAFE
                </Pill>
              </div>
            </div>
          </div>

          {/* Channel 2: Command Timeouts */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "300px 1fr",
              gap: 36,
              alignItems: "center",
              padding: "26px 32px",
              borderLeft: `4px solid ${
                frame >= b7Timeouts ? TOKENS.colors.accentWarm : TOKENS.colors.border
              }`,
              backgroundColor: "rgba(255,255,255,0.025)",
              borderRadius: "0 22px 22px 0",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Clock size={24} color={TOKENS.colors.accentWarm} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  GUARD 02
                </span>
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, marginTop: 6 }}>
                Strict Timeouts
              </div>
              <div style={{ fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                Kill hung watchers & return cleanly
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    marginBottom: 8,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  <span>$ npm run dev --watch (hanging...)</span>
                  <span style={{ color: TOKENS.colors.accentWarm, fontWeight: 700 }}>
                    {Math.round((timeoutPct / 100) * 30)}s / 30s MAX
                  </span>
                </div>
                <div
                  style={{
                    height: 22,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.07)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${timeoutPct}%`,
                      height: "100%",
                      backgroundColor:
                        timeoutPct > 92 ? TOKENS.colors.accentWarm : TOKENS.colors.accent,
                    }}
                  />
                </div>
              </div>
              <Pill tone={frame >= b7Timeouts + 14 ? "amber" : "neutral"} size="sm">
                <AlertOctagon size={16} /> SIGTERM + HINT
              </Pill>
            </div>
          </div>

          {/* Channel 3: Transient Retries */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "300px 1fr",
              gap: 36,
              alignItems: "center",
              padding: "26px 32px",
              borderLeft: `4px solid ${
                frame >= b7Hiccup ? TOKENS.colors.accentEmerald : TOKENS.colors.border
              }`,
              backgroundColor: "rgba(255,255,255,0.025)",
              borderRadius: "0 22px 22px 0",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <RefreshCw size={24} color={TOKENS.colors.accentEmerald} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  GUARD 03
                </span>
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, marginTop: 6 }}>
                Transient Retries
              </div>
              <div style={{ fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                Auto-backoff shields long sessions
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <DataChip label="503 Flake" sublabel="Retry 1s" tone="rose" dim={retryStep < 1} />
              <span style={{ color: TOKENS.colors.textMuted, fontFamily: TOKENS.fonts.mono }}>
                →
              </span>
              <DataChip label="Backoff" sublabel="Retry 2s" tone="amber" dim={retryStep < 2} />
              <span style={{ color: TOKENS.colors.textMuted, fontFamily: TOKENS.fonts.mono }}>
                →
              </span>
              <DataChip
                label="200 OK"
                sublabel="Session intact"
                tone="emerald"
                dim={retryStep < 3}
              />
              <div style={{ marginLeft: "auto", opacity: fadeIn(frame, b7Hiccup, 12) }}>
                <Pill tone="emerald" size="md">
                  SHOCK ABSORBED ✓
                </Pill>
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
