import React from "react";
import { Folder, Still } from "remotion";
import { SCREENSHOT_TARGETS } from "./apps/registry";
import {
  buildScreenshotBaseName,
  buildStillId,
  buildTargetKey,
  toRemotionId,
} from "./shared/ids";
import { PLATFORM_DEFAULT_SIZE } from "./shared/presets";
import type {
  Platform,
  ScreenshotMeta,
  ScreenshotTarget,
} from "./shared/types";

function groupTargets(
  targets: readonly ScreenshotTarget[]
): Map<string, Map<Platform, ScreenshotTarget[]>> {
  const byApp = new Map<string, Map<Platform, ScreenshotTarget[]>>();

  for (const target of targets) {
    let byPlatform = byApp.get(target.app);
    if (!byPlatform) {
      byPlatform = new Map<Platform, ScreenshotTarget[]>();
      byApp.set(target.app, byPlatform);
    }

    let versionTargets = byPlatform.get(target.platform);
    if (!versionTargets) {
      versionTargets = [];
      byPlatform.set(target.platform, versionTargets);
    }

    versionTargets.push(target);
  }

  return byApp;
}

export const RemotionRoot: React.FC = () => {
  const grouped = groupTargets(SCREENSHOT_TARGETS);

  return (
    <>
      {Array.from(grouped.entries()).map(([app, platforms]) => (
        <Folder key={app} name={toRemotionId(app)}>
          {Array.from(platforms.entries()).map(([platform, targets]) => (
            <Folder key={`${app}-${platform}`} name={toRemotionId(platform)}>
              {targets.map((target) => {
                const targetKey = buildTargetKey(
                  target.app,
                  target.platform,
                  target.version
                );
                const defaultSize =
                  target.size ?? PLATFORM_DEFAULT_SIZE[target.platform];

                const versionFolder = target.version.startsWith("v")
                  ? toRemotionId(target.version)
                  : toRemotionId(`v-${target.version}`);

                return (
                  <Folder key={targetKey} name={versionFolder}>
                    {target.slides.map((slide, index) => {
                      const stillId = buildStillId(
                        target.app,
                        target.platform,
                        target.version,
                        index,
                        slide.slug
                      );
                      const meta: ScreenshotMeta = {
                        app: target.app,
                        platform: target.platform,
                        version: target.version,
                        targetKey,
                        slug: slide.slug,
                        fileName: buildScreenshotBaseName(
                          target.app,
                          target.platform,
                          target.version,
                          index,
                          slide.slug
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
