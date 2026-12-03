import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { ThePanicChapter } from "./02-the-panic";
import { QuantumCliffChapter } from "./03-quantum-cliff";
import { LatticeMathChapter } from "./04-lattice-math";
import { AiCryptanalysisChapter } from "./05-ai-cryptanalysis";
import { UpgradingInternetChapter } from "./06-upgrading-internet";
import { OutroChapter } from "./07-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-the-panic": ThePanicChapter,
  "03-quantum-cliff": QuantumCliffChapter,
  "04-lattice-math": LatticeMathChapter,
  "05-ai-cryptanalysis": AiCryptanalysisChapter,
  "06-upgrading-internet": UpgradingInternetChapter,
  "07-outro": OutroChapter,
};
