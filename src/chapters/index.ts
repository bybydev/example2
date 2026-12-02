import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { CompressionToolkitChapter } from "./02-compression-toolkit";
import { DarkKnowledgeChapter } from "./03-dark-knowledge";
import { BeyondLogitsChapter } from "./04-beyond-logits";
import { LlmReasoningDistillationChapter } from "./05-llm-reasoning-distillation";
import { LimitsAndDramaChapter } from "./06-limits-and-drama";
import { BuilderPlaybookChapter } from "./07-builder-playbook";
import { OutroChapter } from "./08-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-compression-toolkit": CompressionToolkitChapter,
  "03-dark-knowledge": DarkKnowledgeChapter,
  "04-beyond-logits": BeyondLogitsChapter,
  "05-llm-reasoning-distillation": LlmReasoningDistillationChapter,
  "06-limits-and-drama": LimitsAndDramaChapter,
  "07-builder-playbook": BuilderPlaybookChapter,
  "08-outro": OutroChapter,
};
