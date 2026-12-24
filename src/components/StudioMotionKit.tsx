import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { easeOut, floatY, lerp, rand, spr } from "../lib/anim";

export type PillStatus = "none" | "ok" | "error" | "warn";

/**
 * Elevated 3D-feel tactile white floating icon pill inspired by modern studio motion graphics.
 * Supports concentric ring placement, depth-of-field blur, floating motion, and status badges.
 */
export const TactileIconPill: React.FC<{
  x: number;
  y: number;
  size?: number;
  at?: number;
  blurPx?: number;
  opacity?: number;
  floatAmp?: number;
  floatPhase?: number;
  status?: PillStatus;
  statusAt?: number;
  label?: string;
  labelColor?: string;
  ringColor?: string;
  dark?: boolean;
  zIndex?: number;
  children: React.ReactNode;
}> = ({
  x,
  y,
  size = 132,
  at = 0,
  blurPx = 0,
  opacity = 1,
  floatAmp = 5,
  floatPhase = 0,
  status = "none",
  statusAt = 0,
  label,
  labelColor = C.inkLight,
  ringColor,
  dark = false,
  zIndex = 18,
  children,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;

  const s = spr(frame, at, { damping: 14, stiffness: 200 });
  const fy = floatAmp > 0 ? floatY(frame, floatAmp, 0.08, floatPhase) : 0;
  const stScale = status !== "none" && frame >= statusAt ? spr(frame, statusAt, { damping: 12, stiffness: 240 }) : 0;

  const statusBg =
    status === "ok" ? C.gGreen : status === "error" ? C.gRed : status === "warn" ? C.gYellow : "transparent";
  const statusGlyph = status === "ok" ? "✓" : status === "error" ? "✕" : "!";
  const statusFg = status === "warn" ? C.obsidian : "#FFFFFF";
  const badgeSize = Math.max(30, Math.round(size * 0.3));

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + fy,
        transform: `translate(-50%, -50%) scale(${s.toFixed(4)})`,
        opacity,
        filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        zIndex,
      }}
    >
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          borderRadius: "50%",
          background: dark
            ? "linear-gradient(145deg, #252A34, #14171D)"
            : "linear-gradient(145deg, #FFFFFF, #F1F3F6)",
          boxShadow: dark
            ? "0 26px 56px rgba(0, 0, 0, 0.55), inset 0 2px 4px rgba(255,255,255,0.12)"
            : "0 24px 52px rgba(15, 23, 42, 0.13), 0 6px 16px rgba(15, 23, 42, 0.07), inset 0 2px 5px rgba(255,255,255,0.96)",
          border: ringColor
            ? `2.5px solid ${ringColor}`
            : dark
              ? "1px solid rgba(255,255,255,0.14)"
              : "1px solid rgba(255,255,255,0.92)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}

        {status !== "none" && stScale > 0.01 && (
          <div
            style={{
              position: "absolute",
              right: -4,
              top: -4,
              width: badgeSize,
              height: badgeSize,
              borderRadius: "50%",
              backgroundColor: statusBg,
              color: statusFg,
              border: `3px solid ${dark ? C.studioDark : "#FFFFFF"}`,
              boxShadow: `0 6px 18px ${statusBg}66`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT.sans,
              fontWeight: 900,
              fontSize: Math.round(badgeSize * 0.56),
              lineHeight: 1,
              transform: `scale(${stScale.toFixed(4)})`,
            }}
          >
            {statusGlyph}
          </div>
        )}
      </div>

      {label && (
        <span
          style={{
            fontFamily: FONT.sans,
            fontWeight: 700,
            fontSize: 20,
            letterSpacing: "-0.02em",
            color: labelColor,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};

/** Concentric subtle dashed/solid orbit rings + radial dots centered at (cx, cy). */
export const ConcentricOrbitRings: React.FC<{
  cx?: number;
  cy?: number;
  radii?: number[];
  color?: string;
  dark?: boolean;
  speed?: number;
  zIndex?: number;
}> = ({
  cx = 540,
  cy = 620,
  radii = [165, 275, 385],
  color,
  dark = false,
  speed = 0.25,
  zIndex = 6,
}) => {
  const frame = useCurrentFrame();
  const baseStroke = color ?? (dark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.085)");
  const dotColor = dark ? "rgba(255,255,255,0.14)" : "rgba(15,23,42,0.09)";

  return (
    <svg
      width={1080}
      height={1920}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex }}
    >
      {/* Subtle radial dot ring */}
      {Array.from({ length: 24 }, (_, i) => {
        const ang = (i / 24) * Math.PI * 2 + frame * 0.002 * speed;
        const r = radii[radii.length - 1] + 44;
        return (
          <circle
            key={i}
            cx={cx + Math.cos(ang) * r}
            cy={cy + Math.sin(ang) * r}
            r={2.4}
            fill={dotColor}
          />
        );
      })}

      {radii.map((r, idx) => (
        <circle
          key={r}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={baseStroke}
          strokeWidth={idx === 0 ? 1.5 : 1.2}
          strokeDasharray={idx % 2 === 1 ? "10 12" : undefined}
          transform={`rotate(${frame * (idx % 2 === 0 ? speed : -speed * 0.8)}, ${cx}, ${cy})`}
        />
      ))}
    </svg>
  );
};

/** Crisp rounded pure-white or dark slate elevated studio UI card. */
export const FloatingUiCard: React.FC<{
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  at?: number;
  blurPx?: number;
  scale?: number;
  opacity?: number;
  dark?: boolean;
  radius?: number;
  padding?: string;
  accentTopBar?: boolean;
  zIndex?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  x = 540,
  y = 860,
  w = 860,
  h,
  at = 0,
  blurPx = 0,
  scale = 1,
  opacity = 1,
  dark = false,
  radius = 28,
  padding = "32px 38px",
  accentTopBar = false,
  zIndex = 20,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;

  const p = spr(frame, at, { damping: 15, stiffness: 195 });
  const enterY = (1 - p) * 42;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        transform: `translate(-50%, -50%) translateY(${enterY.toFixed(1)}px) scale(${((0.92 + 0.08 * p) * scale).toFixed(4)})`,
        opacity: opacity * Math.min(1, p * 1.4),
        filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
        borderRadius: radius,
        backgroundColor: dark ? C.studioSurface : "#FFFFFF",
        border: dark ? "1px solid rgba(255,255,255,0.12)" : "1px solid rgba(15, 23, 42, 0.065)",
        boxShadow: dark
          ? "0 34px 72px rgba(0, 0, 0, 0.52)"
          : "0 30px 68px rgba(15, 23, 42, 0.11), 0 8px 20px rgba(15, 23, 42, 0.06)",
        padding,
        overflow: "hidden",
        zIndex,
        ...style,
      }}
    >
      {accentTopBar && (
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, display: "flex" }}>
          <div style={{ flex: 1, backgroundColor: C.gBlue }} />
          <div style={{ flex: 1, backgroundColor: C.gRed }} />
          <div style={{ flex: 1, backgroundColor: C.gYellow }} />
          <div style={{ flex: 1, backgroundColor: C.gGreen }} />
        </div>
      )}
      {children}
    </div>
  );
};

/** Lightweight GPU-composited white UI card shatter explosion (reference video 00:04). */
export const ShatterExplosion: React.FC<{
  cx?: number;
  cy?: number;
  at: number;
  count?: number;
  duration?: number;
  zIndex?: number;
}> = ({ cx = 540, cy = 1020, at, count = 10, duration = 28, zIndex = 26 }) => {
  const frame = useCurrentFrame();
  const t = frame - at;
  if (t < 0 || t > duration) return null;

  const progress = lerp(frame, [at, at + duration], [0, 1], easeOut);
  const fade = lerp(frame, [at + duration * 0.45, at + duration], [1, 0], easeOut);
  const accentColors = [C.gBlue, C.gRed, C.gYellow, "#E2E8F0"];

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex }}>
      {Array.from({ length: count }, (_, i) => {
        const ang = (i / count) * Math.PI * 2 + (rand(i * 11) - 0.5) * 0.5;
        const speed = 220 + rand(i * 7 + 3) * 340;
        const dx = Math.cos(ang) * speed * progress;
        const dy = Math.sin(ang) * speed * 0.65 * progress - 90 * progress + 360 * progress * progress;
        const rot = (rand(i * 19) * 2 - 1) * 280 * progress;
        const sc = 1 - progress * 0.25;
        const sw = 58 + rand(i * 5) * 76;
        const sh = 32 + rand(i * 13) * 42;
        const stripCol = accentColors[i % accentColors.length];

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: cx,
              top: cy,
              width: sw,
              height: sh,
              borderRadius: 6,
              backgroundColor: "#FFFFFF",
              border: "1px solid rgba(15, 23, 42, 0.1)",
              boxShadow: "0 6px 14px rgba(15, 23, 42, 0.12)",
              transform: `translate(-50%, -50%) translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`,
              opacity: fade,
              overflow: "hidden",
              willChange: "transform, opacity",
            }}
          >
            <div style={{ width: "100%", height: 5, backgroundColor: stripCol }} />
            <div
              style={{
                margin: "8px 10px 0",
                height: 6,
                width: "65%",
                borderRadius: 3,
                backgroundColor: "rgba(15,23,42,0.12)",
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

/** Angled studio caution/verdict tape ribbon sticker (reference video 00:23). */
export const TiltedTapeBadge: React.FC<{
  text: string;
  icon?: React.ReactNode;
  x: number;
  y: number;
  at?: number;
  rotate?: number;
  bg?: string;
  color?: string;
  size?: number;
  zIndex?: number;
}> = ({
  text,
  icon,
  x,
  y,
  at = 0,
  rotate = -6,
  bg = C.gYellow,
  color = C.obsidian,
  size = 24,
  zIndex = 36,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;

  const s = spr(frame, at, { damping: 11, stiffness: 260 });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${(1.25 - 0.25 * s).toFixed(4)})`,
        opacity: Math.min(1, s * 1.6),
        backgroundColor: bg,
        color,
        padding: "14px 32px 12px",
        borderRadius: 8,
        fontFamily: FONT.mono,
        fontWeight: 900,
        fontSize: size,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 16px 34px rgba(15, 23, 42, 0.24)",
        border: "2px solid rgba(255,255,255,0.45)",
        zIndex,
      }}
    >
      {icon && <span style={{ display: "inline-flex", alignItems: "center", flexShrink: 0 }}>{icon}</span>}
      <span>{text}</span>
    </div>
  );
};

/** Mixed-weight centered typography with pastel highlight pills behind key words (reference video 00:17 / 00:31). */
export const InlineHighlightText: React.FC<{
  text: string;
  hi?: string[];
  color?: string;
  hiColor?: string;
  hiBg?: string;
  size?: number;
  align?: "center" | "left";
  style?: React.CSSProperties;
}> = ({
  text,
  hi = [],
  color = C.inkLight,
  hiColor = C.gBlue,
  hiBg = C.gBlueSoft,
  size = 44,
  align = "center",
  style,
}) => {
  const words = text.split(" ");
  return (
    <div
      style={{
        fontFamily: FONT.sans,
        fontSize: size,
        lineHeight: 1.28,
        letterSpacing: "-0.03em",
        color,
        textAlign: align,
        ...style,
      }}
    >
      {words.map((w, i) => {
        const clean = w.replace(/[?!.,…:]/g, "").toLowerCase();
        const isHi = hi.some((h) => h.replace(/[?!.,…:]/g, "").toLowerCase() === clean);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              margin: "0 5px",
              fontWeight: isHi ? 800 : 500,
              color: isHi ? hiColor : color,
              backgroundColor: isHi ? hiBg : "transparent",
              padding: isHi ? "2px 12px" : "2px 0",
              borderRadius: 10,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** Minimalist white/slate laptop frame (reference video 00:08). */
export const MinimalLaptop: React.FC<{ label?: string; accent?: string }> = ({
  label = "USER",
  accent = C.gBlue,
}) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div
        style={{
          width: 146,
          height: 98,
          borderRadius: 14,
          backgroundColor: "#FFFFFF",
          border: "5px solid #1E293B",
          boxShadow: "0 20px 38px rgba(15, 23, 42, 0.14)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
        }}
      >
        <div style={{ width: 22, height: 22, borderRadius: "50%", backgroundColor: `${accent}26`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: accent }} />
        </div>
        <div style={{ width: 58, height: 5, borderRadius: 3, backgroundColor: "rgba(15,23,42,0.16)" }} />
        <div style={{ width: 38, height: 5, borderRadius: 3, backgroundColor: "rgba(15,23,42,0.1)" }} />
      </div>
      <div
        style={{
          width: 176,
          height: 11,
          borderRadius: "0 0 10px 10px",
          background: "linear-gradient(180deg, #E2E8F0, #CBD5E1)",
          boxShadow: "0 8px 16px rgba(15, 23, 42, 0.12)",
        }}
      />
    </div>
    <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, letterSpacing: "0.1em", color: C.mutedLight }}>
      {label}
    </span>
  </div>
);

/** Minimalist white server rack frame (reference video 00:12). */
export const MinimalServerRack: React.FC<{ label?: string; accent?: string }> = ({
  label = "CLOUD",
  accent = C.gRed,
}) => {
  const frame = useCurrentFrame();
  const blink = 0.4 + 0.6 * Math.sin(frame * 0.25);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div
        style={{
          width: 146,
          height: 109,
          borderRadius: 16,
          backgroundColor: "#FFFFFF",
          border: "3px solid #334155",
          boxShadow: "0 20px 38px rgba(15, 23, 42, 0.16)",
          padding: "14px 14px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {[0, 1, 2].map((row) => (
          <div
            key={row}
            style={{
              height: 20,
              borderRadius: 6,
              backgroundColor: "#E2E8F0",
              padding: "0 8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ width: 58, height: 4.5, borderRadius: 2, backgroundColor: "#64748B" }} />
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: row === 0 ? accent : C.gBlue,
                opacity: row === 0 ? blink : 0.9,
              }}
            />
          </div>
        ))}
      </div>
      <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, letterSpacing: "0.1em", color: C.mutedLight }}>
        {label}
      </span>
    </div>
  );
};
