import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { QuantumCliffChapter } from "./02-quantum-cliff";
import { LatticesChapter } from "./03-lattices";
import { HashBasedChapter } from "./04-hash-based";
import { CodeBasedChapter } from "./05-code-based";
import { IsogeniesCautionaryChapter } from "./06-isogenies-cautionary";
import { TradeoffsRolloutChapter } from "./07-tradeoffs-rollout";
import { OutroChapter } from "./08-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-quantum-cliff": QuantumCliffChapter,
  "03-lattices": LatticesChapter,
  "04-hash-based": HashBasedChapter,
  "05-code-based": CodeBasedChapter,
  "06-isogenies-cautionary": IsogeniesCautionaryChapter,
  "07-tradeoffs-rollout": TradeoffsRolloutChapter,
  "08-outro": OutroChapter,
};
