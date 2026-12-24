import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, H } from "../theme";
import { easeIn, easeOutExpo, keys, lerp, rand } from "../lib/anim";

export const BLINK_DURATION = 14;

/**
 * Devtrine Editorial Curtain Wipe:
 * Pitch-black curtain sweeps vertically across the frame with a 2px Devtrine Cyan
 * leading edge and subtle cyan center pulse.
 */
export const BlinkWipe: React.FC = () => {
  const frame = useCurrentFrame();
  const half = BLINK_DURATION / 2;
  const isClosing = frame < half;
  const p = isClosing
    ? lerp(frame, [0, half], [0, 1], easeIn)
    : lerp(frame, [half, BLINK_DURATION], [1, 0], easeOutExpo);

  const curtainTop = isClosing ? 0 : (1 - p) * H;
  const curtainHeight = p * H;
  const edgeY = isClosing ? curtainHeight : curtainTop;
  const flashOpacity = keys(frame, [half - 2, half, half + 2], [0, 0.2, 0]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 85 }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: curtainTop,
          height: curtainHeight,
          backgroundColor: C.obsidian,
        }}
      />
      {p > 0.02 && p < 0.98 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: edgeY - 2,
            height: 4,
            display: "flex",
            boxShadow: "0 0 22px rgba(66, 133, 244, 0.55)",
          }}
        >
          <div style={{ flex: 1, height: "100%", backgroundColor: C.gBlue }} />
          <div style={{ flex: 1, height: "100%", backgroundColor: C.gRed }} />
          <div style={{ flex: 1, height: "100%", backgroundColor: C.gYellow }} />
          <div style={{ flex: 1, height: "100%", backgroundColor: C.gGreen }} />
        </div>
      )}
      {flashOpacity > 0 && (
        <AbsoluteFill style={{ backgroundColor: C.gBlue, opacity: flashOpacity * 0.65 }} />
      )}
    </AbsoluteFill>
  );
};

/** RGB-split + slice displacement glitch overlay applied to children. */
export const Glitch: React.FC<{ start: number; duration?: number; children: React.ReactNode }> = ({
  start,
  duration = 10,
  children,
}) => {
  const frame = useCurrentFrame();
  const t = frame - start;
  const active = t >= 0 && t < duration;
  if (!active) return <AbsoluteFill>{children}</AbsoluteFill>;
  const k = 1 - t / duration;
  const off = (rand(frame * 1.3) * 2 - 1) * 32 * k;
  const slices = 6;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transform: `translateX(${-off}px)`,
          opacity: 0.7,
          filter: "hue-rotate(160deg) saturate(2.5)",
          mixBlendMode: "multiply",
        }}
      >
        {children}
      </AbsoluteFill>
      {Array.from({ length: slices }, (_, i) => {
        const y0 = (i / slices) * 100;
        const dx = (rand(frame * 7 + i) * 2 - 1) * 56 * k;
        return (
          <AbsoluteFill
            key={i}
            style={{
              clipPath: `inset(${y0}% 0 ${100 - y0 - 100 / slices}% 0)`,
              transform: `translateX(${dx}px)`,
            }}
          >
            {children}
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

/** Quick soft light flash (used on impacts). */
export const Flash: React.FC<{ at: number; color?: string; duration?: number; max?: number }> = ({
  at,
  color = C.cyan,
  duration = 8,
  max = 0.25,
}) => {
  const frame = useCurrentFrame();
  const o = keys(frame, [at, at + 1, at + duration], [0, max, 0]);
  if (o <= 0) return null;
  return <AbsoluteFill style={{ background: color, opacity: o, pointerEvents: "none", zIndex: 75 }} />;
};
