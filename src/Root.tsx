import React from "react";
import { Folder, Still } from "remotion";
import { SCREENSHOT_TARGETS } from "./apps/registry";
import {
  buildScreenshotBaseName,
  buildStillId,
  buildTargetKey,
  DEFAULT_VARIANT,
  normalizeVariant,
  toRemotionId,
} from "./shared/ids";
import { PLATFORM_DEFAULT_SIZE } from "./shared/presets";
import type {
  Platform,
  ScreenshotMeta,
  ScreenshotTarget,
} from "./shared/types";

type GroupedTargets = Map<
  string,
  Map<Platform, Map<string, ScreenshotTarget[]>>
>;

function groupTargets(targets: readonly ScreenshotTarget[]): GroupedTargets {
  const byApp: GroupedTargets = new Map();

  for (const target of targets) {
    let byPlatform = byApp.get(target.app);
    if (!byPlatform) {
      byPlatform = new Map();
      byApp.set(target.app, byPlatform);
    }

    let byVersion = byPlatform.get(target.platform);
    if (!byVersion) {
      byVersion = new Map();
      byPlatform.set(target.platform, byVersion);
    }

    let versionTargets = byVersion.get(target.version);
    if (!versionTargets) {
      versionTargets = [];
      byVersion.set(target.version, versionTargets);
    }

    versionTargets.push(target);
  }

  return byApp;
}

function renderTargetStills(target: ScreenshotTarget): React.ReactNode {
  const resolvedVariant = normalizeVariant(target.variant);
  const targetKey = buildTargetKey(
    target.app,
    target.platform,
    target.version,
    resolvedVariant
  );
  const defaultSize = target.size ?? PLATFORM_DEFAULT_SIZE[target.platform];

  return target.slides.map((slide, index) => {
    const stillId = buildStillId(
      target.app,
      target.platform,
      target.version,
      index,
      slide.slug,
      resolvedVariant
    );
    const meta: ScreenshotMeta = {
      app: target.app,
      platform: target.platform,
      version: target.version,
      variant: resolvedVariant,
      targetKey,
      slug: slide.slug,
      fileName: buildScreenshotBaseName(
        target.app,
        target.platform,
        target.version,
        index,
        slide.slug,
        resolvedVariant
      ),
      index,
    };

    return (
      <Still
        key={stillId}
        id={stillId}
        component={slide.component}
        width={slide.width ?? defaultSize.width}
        height={slide.height ?? defaultSize.height}
        defaultProps={{
          ...slide.props,
          _screenshotMeta: meta,
        }}
      />
    );
  });
}

export const RemotionRoot: React.FC = () => {
  const grouped = groupTargets(SCREENSHOT_TARGETS);

  return (
    <>
      {Array.from(grouped.entries()).map(([app, platforms]) => (
        <Folder key={app} name={toRemotionId(app)}>
          {Array.from(platforms.entries()).map(([platform, versions]) => (
            <Folder key={`${app}-${platform}`} name={toRemotionId(platform)}>
              {Array.from(versions.entries()).map(([version, targets]) => {
                const versionFolder = version.startsWith("v")
                  ? toRemotionId(version)
                  : toRemotionId(`v-${version}`);
                const hasOnlyDefault =
                  targets.length === 1 &&
                  normalizeVariant(targets[0].variant) === DEFAULT_VARIANT;

                return (
                  <Folder
                    key={`${app}-${platform}-${version}`}
                    name={versionFolder}
                  >
                    {hasOnlyDefault
                      ? renderTargetStills(targets[0])
                      : targets.map((target) => {
                          const resolvedVariant = normalizeVariant(
                            target.variant
                          );
                          return (
                            <Folder
                              key={`${app}-${platform}-${version}-${resolvedVariant}`}
                              name={toRemotionId(resolvedVariant)}
                            >
                              {renderTargetStills(target)}
                            </Folder>
                          );
                        })}
                  </Folder>
                );
              })}
            </Folder>
          ))}
        </Folder>
      ))}
    </>
  );
};
