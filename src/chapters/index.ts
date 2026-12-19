import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { SchemaGapChapter } from "./02-schema-gap";
import { GrammarMaskChapter } from "./03-grammar-mask";
import { GuaranteesLimitsChapter } from "./04-guarantees-limits";
import { ProductionPlaybookChapter } from "./05-production-playbook";
import { RecapChapter } from "./06-recap";
import { OutroChapter } from "./07-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-schema-gap": SchemaGapChapter,
  "03-grammar-mask": GrammarMaskChapter,
  "04-guarantees-limits": GuaranteesLimitsChapter,
  "05-production-playbook": ProductionPlaybookChapter,
  "06-recap": RecapChapter,
  "07-outro": OutroChapter,
};
