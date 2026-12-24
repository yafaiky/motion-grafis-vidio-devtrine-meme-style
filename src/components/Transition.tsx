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

/** Lightweight GPU-composited glitch overlay (renders children once — zero DOM duplication). */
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
  const dx = (rand(frame * 1.7) * 2 - 1) * 18 * k;
  const dy = (rand(frame * 2.3) * 2 - 1) * 6 * k;
  const bars = [
    { top: 18, h: 24, col: C.gRed, op: 0.22 },
    { top: 36, h: 42, col: C.cyan, op: 0.18 },
    { top: 54, h: 18, col: "#FFFFFF", op: 0.3 },
    { top: 68, h: 32, col: C.gRed, op: 0.2 },
    { top: 82, h: 20, col: C.cyan, op: 0.22 },
  ];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)` }}>
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 72 }}>
        {bars.map((b, i) => {
          const shift = (rand(frame * 7 + i * 3) * 2 - 1) * 64 * k;
          const yOff = (rand(frame * 5 + i) - 0.5) * 8;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: `${b.top + yOff}%`,
                height: b.h,
                backgroundColor: b.col,
                opacity: b.op * k,
                transform: `translate3d(${shift.toFixed(1)}px, 0, 0)`,
              }}
            />
          );
        })}
      </AbsoluteFill>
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
