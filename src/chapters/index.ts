import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { PromptingChapter } from "./02-prompting";
import { DecodingChapter } from "./03-decoding";
import { ReasoningModelsChapter } from "./04-reasoning-models";
import { LimitsChapter } from "./05-limits";
import { OutroChapter } from "./06-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-prompting": PromptingChapter,
  "03-decoding": DecodingChapter,
  "04-reasoning-models": ReasoningModelsChapter,
  "05-limits": LimitsChapter,
  "06-outro": OutroChapter,
};
