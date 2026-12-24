import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { lerp, spr } from "../lib/anim";

export type CaptionCue = {
  from: number;
  to: number;
  tag?: string;
  text: string;
  hi?: string[];
};

/**
 * Borderless Editorial Floating Subtitles in Devtrine Cyan + Pitch Black.
 */
export const Subtitles: React.FC<{
  cues: CaptionCue[];
  tone?: "light" | "dark";
  accentColor?: string;
}> = ({
  cues,
  tone = "dark",
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const cue = cues.find((c) => frame >= c.from && frame < c.to);
  if (!cue) return null;

  const enter = spr(frame, cue.from, { damping: 15, stiffness: 230 });
  const exit = lerp(frame, [cue.to - 5, cue.to], [1, 0]);
  const isSettled = Math.abs(1 - enter) < 0.002;
  const words = cue.text.split(" ");
  const activeIdx = Math.min(
    words.length - 1,
    Math.max(0, Math.floor(lerp(frame, [cue.from, Math.max(cue.from + 1, cue.to - 4)], [0, words.length]))),
  );

  const isLight = tone === "light";
  const resolvedAccent = accentColor ?? (isLight ? C.gBlue : C.gBlueLight);

  return (
    <div
      style={{
        position: "absolute",
        left: 68,
        right: 68,
        bottom: 185,
        display: "flex",
        justifyContent: "center",
        transform: isSettled ? undefined : `translateY(${Math.round((1 - enter) * 14)}px)`,
        opacity: exit,
        pointerEvents: "none",
        zIndex: 80,
      }}
    >
      <div
        style={{
          fontFamily: FONT.sans,
          fontSize: 42,
          lineHeight: 1.24,
          letterSpacing: "-0.03em",
          textAlign: "center",
          maxWidth: 940,
          textShadow: isLight
            ? "0 2px 18px rgba(244, 242, 238, 0.92)"
            : "0 4px 24px rgba(0, 0, 0, 0.9)",
        }}
      >
        {words.map((w, i) => {
          const clean = w.replace(/[?!.,…:]/g, "").toLowerCase();
          const isHi = cue.hi?.some((h) => h.replace(/[?!.,…:]/g, "").toLowerCase() === clean);
          const isCurrent = i === activeIdx;
          const wPop = spr(frame, cue.from + i * 1.4, { damping: 16, stiffness: 260 });
          const wordSettled = Math.abs(1 - wPop) < 0.003;

          const color = isLight
            ? isHi
              ? resolvedAccent
              : isCurrent
                ? "#0B0B0B"
                : "#1E2226"
            : isHi
              ? resolvedAccent
              : isCurrent
                ? "#FFFFFF"
                : "rgba(247, 248, 249, 0.88)";

          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                margin: "0 5px",
                fontFamily: FONT.sans,
                fontWeight: isHi || isCurrent ? 800 : 500,
                color,
                opacity: frame >= cue.from + i * 0.55 ? 1 : 0.55,
                transform: wordSettled
                  ? isCurrent
                    ? "translateY(-2px)"
                    : undefined
                  : `translateY(${Math.round((1 - wPop) * 6)}px)`,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
