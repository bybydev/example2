import { createSlide, type ScreenshotTarget } from "../../../../shared/types";
import { MacDualThemeScreenshot } from "../../components/MacDualThemeScreenshot";
import { MacScreenshot } from "../../components/MacScreenshot";
import { BYOKCHAT_THEME } from "../../theme";

export const byokchatMacOS10: ScreenshotTarget = {
  app: "BYOKchat",
  platform: "macOS",
  version: "1.0",
  slides: [
    createSlide({
      slug: "hero",
      component: MacScreenshot,
      props: {
        layout: "centered",
        eyebrow: "BYOKchat for macOS",
        headline: "Your Native AI Workspace. Your Own Keys.",
        subtitle:
          "Fast macOS chat with rich code blocks, math, diagrams, projects, and MCP tools.",
        badges: ["Code & Math", "MCP Servers", "⌘K Search"],
        accentColor: BYOKCHAT_THEME.colors.coral,
        secondaryGlowColor: BYOKCHAT_THEME.colors.byokBlue,
        screenshotImage: "apps/BYOKchat/macOS/1.0/01-chat-main.png",
      },
    }),
    createSlide({
      slug: "providers",
      component: MacScreenshot,
      props: {
        layout: "split-left",
        eyebrow: "AI Providers",
        headline: "Connect Cloud,\nLocal & Custom\nProviders.",
        subtitle:
          "Bring your own API keys and switch across hundreds of models in seconds.",
        badges: [
          "DeepSeek",
          "OpenRouter · 567+ Models",
          "Cloud & Local",
          "Custom Endpoints",
        ],
        accentColor: BYOKCHAT_THEME.colors.coral,
        secondaryGlowColor: BYOKCHAT_THEME.colors.amber,
        screenshotImage: "apps/BYOKchat/macOS/1.0/02-ai-providers.png",
      },
    }),
    createSlide({
      slug: "analytics",
      component: MacScreenshot,
      props: {
        layout: "centered",
        eyebrow: "Usage & Analytics",
        headline: "Track Spend, Tokens & Cache Hits Live.",
        subtitle:
          "Inspect exact API costs by hour, provider, model share, and reasoning token mix.",
        badges: ["Hourly Spend", "Model Share", "Cache Hit Rate"],
        accentColor: BYOKCHAT_THEME.colors.coral,
        secondaryGlowColor: BYOKCHAT_THEME.colors.teal,
        screenshotImage: "apps/BYOKchat/macOS/1.0/04-analytics.png",
      },
    }),
    createSlide({
      slug: "library",
      component: MacScreenshot,
      props: {
        layout: "split-right",
        eyebrow: "Media & File Library",
        headline: "Keep Every File\n& Image Within\nReach.",
        subtitle:
          "Organize, filter, and reuse attachments across chats from a built-in media library.",
        badges: [
          "Instant Search",
          "Smart Filters",
          "Grid & List View",
          "One-Click Import",
        ],
        accentColor: BYOKCHAT_THEME.colors.byokBlue,
        secondaryGlowColor: BYOKCHAT_THEME.colors.coral,
        screenshotImage: "apps/BYOKchat/macOS/1.0/03-library.png",
      },
    }),
    createSlide({
      slug: "themes",
      component: MacDualThemeScreenshot,
      props: {
        eyebrow: "Themes & Personalization",
        headline: "Light, Dark & 12+ Handcrafted Themes.",
        subtitle:
          "Preview any look live—from GitHub Dark, Midnight, and Ocean to Blossom and Sunrise.",
        leftLabel: "Dark Themes",
        leftImage: "apps/BYOKchat/macOS/1.0/05-theme-dark.png",
        rightLabel: "Light & Live Preview",
        rightImage: "apps/BYOKchat/macOS/1.0/06-theme-light.png",
      },
    }),
  ],
};
