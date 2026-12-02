import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { AgentLoopToolsChapter } from "./02-agent-loop-tools";
import { ContextStateChapter } from "./03-context-state";
import { VerificationLoopsChapter } from "./04-verification-loops";
import { SandboxingSafetyChapter } from "./05-sandboxing-safety";
import { SubagentsDelegationChapter } from "./06-subagents-delegation";
import { BitterLessonChapter } from "./07-bitter-lesson";
import { OutroChapter } from "./08-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-agent-loop-tools": AgentLoopToolsChapter,
  "03-context-state": ContextStateChapter,
  "04-verification-loops": VerificationLoopsChapter,
  "05-sandboxing-safety": SandboxingSafetyChapter,
  "06-subagents-delegation": SubagentsDelegationChapter,
  "07-bitter-lesson": BitterLessonChapter,
  "08-outro": OutroChapter,
};
