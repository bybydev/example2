import type { Platform } from "./types";

export const DEFAULT_VARIANT = "default";

export function normalizeVariant(variant?: string): string {
  const trimmed = variant?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : DEFAULT_VARIANT;
}

/**
 * Base key without variant.
 * Example: "BYOKchat_macOS_1.0", "BYOKchat_iOS_1.4"
 */
export function buildBaseTargetKey(
  app: string,
  platform: Platform,
  version: string
): string {
  return `${app}_${platform}_${version}`;
}

/**
 * Canonical target key used for output folders, filenames, and release tags.
 * Examples:
 * - Default variant: "BYOKchat_iOS_1.4"
 * - Named variant:   "BYOKchat_macOS_1.0_dark"
 */
export function buildTargetKey(
  app: string,
  platform: Platform,
  version: string,
  variant?: string
): string {
  const base = buildBaseTargetKey(app, platform, version);
  const resolved = normalizeVariant(variant);
  return resolved === DEFAULT_VARIANT ? base : `${base}_${resolved}`;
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
  slug: string,
  variant?: string
): string {
  const resolved = normalizeVariant(variant);
  const parts =
    resolved === DEFAULT_VARIANT
      ? [app, platform, version, formatSlideIndex(index), slug]
      : [app, platform, version, resolved, formatSlideIndex(index), slug];
  return toRemotionId(parts.join("-"));
}

export function buildScreenshotBaseName(
  app: string,
  platform: Platform,
  version: string,
  index: number,
  slug: string,
  variant?: string
): string {
  const targetKey = buildTargetKey(app, platform, version, variant);
  const safeSlug = toRemotionId(slug);
  return `${targetKey}_${formatSlideIndex(index)}_${safeSlug}`;
}
