import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { MentalModelChapter } from "./02-mental-model";
import { AnatomyChapter } from "./03-anatomy";
import { AgenticLoopChapter } from "./04-agentic-loop";
import { ToolDesignChapter } from "./05-tool-design";
import { McpChapter } from "./06-mcp";
import { RecapChapter } from "./07-recap";
import { OutroChapter } from "./08-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-mental-model": MentalModelChapter,
  "03-anatomy": AnatomyChapter,
  "04-agentic-loop": AgenticLoopChapter,
  "05-tool-design": ToolDesignChapter,
  "06-mcp": McpChapter,
  "07-recap": RecapChapter,
  "08-outro": OutroChapter,
};
