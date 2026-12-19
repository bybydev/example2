import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { FrontierRaceChapter } from "./02-frontier-race";
import { ScienceSelfImprovementChapter } from "./03-science-self-improvement";
import { CyberShockChapter } from "./04-cyber-shock";
import { MoneyAndBacklashChapter } from "./05-money-and-backlash";
import { RecapChapter } from "./06-recap";
import { OutroChapter } from "./07-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-frontier-race": FrontierRaceChapter,
  "03-science-self-improvement": ScienceSelfImprovementChapter,
  "04-cyber-shock": CyberShockChapter,
  "05-money-and-backlash": MoneyAndBacklashChapter,
  "06-recap": RecapChapter,
  "07-outro": OutroChapter,
};
