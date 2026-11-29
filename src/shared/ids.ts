import type { Platform } from "./types";

/**
 * Canonical target key used for folder names, output filenames, and release tags.
 * Example: "BYOKchat_macOS_1.0", "BYOKchat_iOS_1.4"
 */
export function buildTargetKey(
  app: string,
  platform: Platform,
  version: string
): string {
  return `${app}_${platform}_${version}`;
}

/**
 * Remotion requires <Still id> and <Folder name> to match /^[a-zA-Z0-9-]+$/.
 * Dots, underscores, and other punctuation are converted to hyphens.
 */
export function toRemotionId(value: string): string {
  const sanitized = value
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return sanitized.length > 0 ? sanitized : "item";
}

export function formatSlideIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export function buildStillId(
  app: string,
  platform: Platform,
  version: string,
  index: number,
  slug: string
): string {
  return toRemotionId(
    `${app}-${platform}-${version}-${formatSlideIndex(index)}-${slug}`
  );
}

export function buildScreenshotBaseName(
  app: string,
  platform: Platform,
  version: string,
  index: number,
  slug: string
): string {
  const targetKey = buildTargetKey(app, platform, version);
  const safeSlug = toRemotionId(slug);
  return `${targetKey}_${formatSlideIndex(index)}_${safeSlug}`;
}
