import React from "react";
import { AbsoluteFill } from "remotion";
import { TONE_STYLES, TOKENS } from "./theme/tokens";

export type ThumbnailVariant = {
  /** Unique Remotion <Still id="..." /> (must not be "Thumbnail"). */
  id: string;
  /** Optional output slug (e.g. "b" or "thumbnail-b" -> out/thumbnail-b.png). Defaults to kebab-case of id. */
  slug?: string;
  /** 1280x720 thumbnail component. */
  component: React.FC;
};

const GRID_BACKGROUND = [
  "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)",
  "linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
].join(", ");

const STRAWBERRY_LETTERS = ["s", "t", "r", "a", "w", "b", "e", "r", "r", "y"];
const R_INDEXES = new Set([2, 7, 8]);

const Backdrop: React.FC<{ glowLeft: string; glowRight: string }> = ({
  glowLeft,
  glowRight,
}) => (
  <>
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        backgroundImage: TOKENS.colors.backgroundGradient,
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage: GRID_BACKGROUND,
        backgroundSize: "48px 48px",
        opacity: 0.55,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: -140,
        top: -140,
        width: 580,
        height: 580,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${glowLeft} 0%, rgba(0,0,0,0) 68%)`,
      }}
    />
    <div
      style={{
        position: "absolute",
        right: -140,
        top: 40,
        width: 640,
        height: 640,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${glowRight} 0%, rgba(0,0,0,0) 68%)`,
      }}
    />
  </>
);

const Eyebrow: React.FC<{
  color: string;
  border: string;
  background: string;
  children: React.ReactNode;
}> = ({ color, border, background, children }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "8px 20px",
      borderRadius: 999,
      border: `1.5px solid ${border}`,
      backgroundColor: background,
      color,
      fontFamily: TOKENS.fonts.mono,
      fontSize: 18,
      fontWeight: 700,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

/**
 * Primary thumbnail — signature 2-column layout:
 * left giant 3-line title keywords in white + accentRose; right bespoke
 * strawberry -> token tiles diagram. Bottom-right duration badge zone kept clear.
 */
export const Thumbnail: React.FC = () => {
  const cyan = TONE_STYLES.cyan;
  const emerald = TONE_STYLES.emerald;

  return (
    <AbsoluteFill
      style={{
        fontFamily: TOKENS.fonts.display,
        color: TOKENS.colors.textPrimary,
      }}
    >
      <Backdrop
        glowLeft={TOKENS.colors.accentGlow}
        glowRight={TOKENS.colors.accentRoseGlow}
      />

      {/* Left column: title keywords */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 0,
          width: 590,
          height: 720,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <Eyebrow color={cyan.main} border={cyan.border} background={cyan.bg}>
          LLM Tokens Explained
        </Eyebrow>
        <div
          style={{
            marginTop: 24,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            fontWeight: 700,
            lineHeight: 0.88,
            letterSpacing: "-0.045em",
          }}
        >
          <div style={{ fontSize: 128 }}>TOKENS</div>
          <div
            style={{
              fontSize: 122,
              color: TOKENS.colors.accentRose,
              textShadow: `0 0 36px ${TOKENS.colors.accentRoseGlow}`,
            }}
          >
            NOT
          </div>
          <div style={{ fontSize: 122 }}>WORDS</div>
        </div>
        <div
          style={{
            marginTop: 30,
            maxWidth: 470,
            fontFamily: TOKENS.fonts.sans,
            fontSize: 27,
            fontWeight: 600,
            lineHeight: 1.3,
            color: TOKENS.colors.textSecondary,
          }}
        >
          How LLMs really read your prompts
        </div>
      </div>

      {/* Right column: bespoke illustration */}
      <div
        style={{
          position: "absolute",
          left: 676,
          top: 82,
          width: 540,
          height: 200,
          borderRadius: 28,
          backgroundColor: "rgba(28, 40, 66, 0.94)",
          border: `1.5px solid ${TOKENS.colors.borderStrong}`,
          boxShadow: "0 28px 60px rgba(0,0,0,0.35)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: TOKENS.colors.textMuted,
          }}
        >
          {"Ask an LLM: how many r's?"}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 60,
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          {STRAWBERRY_LETTERS.map((letter, index) =>
            R_INDEXES.has(index) ? (
              <span
                key={index}
                style={{
                  color: TOKENS.colors.accentRose,
                  backgroundColor: "rgba(251, 113, 133, 0.16)",
                  borderRadius: 10,
                  padding: "0 3px",
                  margin: "0 1px",
                }}
              >
                {letter}
              </span>
            ) : (
              <span key={index}>{letter}</span>
            )
          )}
        </div>
      </div>

      {/* Split connector */}
      <svg
        width={540}
        height={74}
        viewBox="0 0 540 74"
        style={{ position: "absolute", left: 676, top: 282 }}
      >
        <path
          d="M270 0 V18 H132 V48"
          fill="none"
          stroke={TOKENS.colors.accent}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M270 18 H408 V48"
          fill="none"
          stroke={TOKENS.colors.accent}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polygon points="132,68 122,48 142,48" fill={TOKENS.colors.accent} />
        <polygon points="408,68 398,48 418,48" fill={TOKENS.colors.accent} />
      </svg>

      {/* Token tiles */}
      <div
        style={{
          position: "absolute",
          left: 676,
          top: 366,
          width: 540,
          display: "flex",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {[
          { text: "straw", tone: cyan },
          { text: "berry", tone: emerald },
        ].map((tile) => (
          <div
            key={tile.text}
            style={{
              width: 252,
              padding: "24px 0",
              borderRadius: 22,
              textAlign: "center",
              backgroundColor: tile.tone.bg,
              border: `2px solid ${tile.tone.border}`,
              boxShadow: `0 16px 40px ${tile.tone.glow}`,
              color: tile.tone.main,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 50,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {tile.text}
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 676,
          top: 502,
          width: 540,
          textAlign: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: TOKENS.colors.textSecondary,
        }}
      >
        Two tokens · not ten letters
      </div>
    </AbsoluteFill>
  );
};

/**
 * Variant B — stat-clash thumbnail:
 * huge amber "15× MORE TOKENS" centered hook with English vs translated bars.
 */
export const ThumbnailB: React.FC = () => {
  const amber = TONE_STYLES.amber;
  const cyan = TONE_STYLES.cyan;

  return (
    <AbsoluteFill
      style={{
        fontFamily: TOKENS.fonts.display,
        color: TOKENS.colors.textPrimary,
      }}
    >
      <Backdrop
        glowLeft={amber.glow}
        glowRight={TOKENS.colors.accentRoseGlow}
      />

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 62,
          width: 1280,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Eyebrow color={amber.main} border={amber.border} background={amber.bg}>
          Same sentence · another language
        </Eyebrow>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 112,
          width: 1280,
          textAlign: "center",
          fontWeight: 700,
          lineHeight: 0.9,
          letterSpacing: "-0.045em",
        }}
      >
        <div
          style={{
            fontSize: 204,
            color: TOKENS.colors.accentWarm,
            textShadow: `0 0 60px ${TOKENS.colors.accentWarmGlow}`,
          }}
        >
          15×
        </div>
        <div style={{ marginTop: 2, fontSize: 92 }}>MORE TOKENS</div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 438,
          width: 1280,
          textAlign: "center",
          fontFamily: TOKENS.fonts.sans,
          fontSize: 28,
          fontWeight: 600,
          color: TOKENS.colors.textSecondary,
        }}
      >
        Same meaning — up to 15× the tokens, cost and latency
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 500,
          width: 1280,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            width: 806,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 150,
              textAlign: "right",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            ENGLISH
          </div>
          <div
            style={{
              width: 180,
              height: 26,
              borderRadius: 13,
              backgroundColor: cyan.main,
              boxShadow: `0 0 24px ${cyan.glow}`,
            }}
          />
        </div>
        <div
          style={{
            width: 806,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 150,
              textAlign: "right",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            TRANSLATED
          </div>
          <div
            style={{
              width: 620,
              height: 26,
              borderRadius: 13,
              background: `linear-gradient(90deg, ${TOKENS.colors.accentWarm} 0%, ${TOKENS.colors.accentRose} 100%)`,
              boxShadow: `0 0 24px ${amber.glow}`,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Variant C — curiosity-gap editorial thumbnail:
 * centered "WHY AI CAN'T COUNT R'S" hook above strawberry letter tiles.
 */
export const ThumbnailC: React.FC = () => {
  const cyan = TONE_STYLES.cyan;
  const rose = TONE_STYLES.rose;

  return (
    <AbsoluteFill
      style={{
        fontFamily: TOKENS.fonts.display,
        color: TOKENS.colors.textPrimary,
      }}
    >
      <Backdrop glowLeft={rose.glow} glowRight={cyan.glow} />

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 74,
          width: 1280,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Eyebrow color={cyan.main} border={cyan.border} background={cyan.bg}>
          The strawberry test
        </Eyebrow>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 132,
          width: 1280,
          textAlign: "center",
          fontWeight: 700,
          lineHeight: 0.92,
          letterSpacing: "-0.045em",
        }}
      >
        <div style={{ fontSize: 104 }}>{"WHY AI CAN'T"}</div>
        <div
          style={{
            marginTop: 8,
            fontSize: 122,
            color: TOKENS.colors.accentRose,
            textShadow: `0 0 44px ${TOKENS.colors.accentRoseGlow}`,
          }}
        >
          {"COUNT R'S"}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 255,
          top: 404,
          width: 770,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {STRAWBERRY_LETTERS.map((letter, index) => {
          const highlight = R_INDEXES.has(index);
          return (
            <div
              key={index}
              style={{
                width: 68,
                height: 88,
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 46,
                fontWeight: 700,
                color: highlight ? rose.main : TOKENS.colors.textPrimary,
                backgroundColor: highlight ? rose.bg : TOKENS.colors.surface,
                border: `2px solid ${
                  highlight ? rose.border : TOKENS.colors.border
                }`,
                boxShadow: highlight
                  ? `0 12px 30px ${rose.glow}`
                  : "0 10px 24px rgba(0,0,0,0.25)",
              }}
            >
              {letter}
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 520,
          width: 1280,
          textAlign: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: TOKENS.colors.textSecondary,
        }}
      >
        Tokens hide the letters
      </div>
    </AbsoluteFill>
  );
};

/**
 * A/B/C thumbnail variants for YouTube Test & Compare. Entries are auto-registered
 * as 1280x720 <Still>s in `src/Root.tsx` and rendered to `out/thumbnail-*.png` by
 * `scripts/render-thumbnails.mjs`. String-literal ids/slugs keep CI AST parsing happy.
 */
export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
