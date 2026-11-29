import type { ScreenshotTarget } from "../shared/types";
import { byokchatIOS14 } from "./BYOKchat/iOS/1.4";
import { byokchatMacOS10 } from "./BYOKchat/macOS/1.0";

/**
 * Central registry of every (App, Platform, Version) screenshot target.
 *
 * When adding a new app or version:
 * 1. Create src/apps/<App>/<Platform>/<Version>/index.ts exporting a ScreenshotTarget.
 * 2. Import and add it to SCREENSHOT_TARGETS below.
 * 3. If adding a brand-new app name, add it to the `app` choices in .github/workflows/render.yml.
 */
export const SCREENSHOT_TARGETS: readonly ScreenshotTarget[] = [
  byokchatMacOS10,
  byokchatIOS14,
];
