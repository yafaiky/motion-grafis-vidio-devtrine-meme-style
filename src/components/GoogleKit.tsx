import React, { useId } from "react";
import { C, FONT } from "../theme";

type IconSize = {
  size?: number;
  style?: React.CSSProperties;
};

/** Authentic 4-color Google "G" mark. */
export const GoogleGIcon: React.FC<IconSize> = ({ size = 64, style }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: "block", ...style }}>
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

/** Classic 4-color Google wordmark. */
export const GoogleWordmark: React.FC<{ size?: number; style?: React.CSSProperties }> = ({ size = 84, style }) => {
  const letters = [
    { ch: "G", col: C.gBlue },
    { ch: "o", col: C.gRed },
    { ch: "o", col: C.gYellow },
    { ch: "g", col: C.gBlue },
    { ch: "l", col: C.gGreen },
    { ch: "e", col: C.gRed },
  ];
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        fontFamily: FONT.sans,
        fontWeight: 800,
        fontSize: size,
        letterSpacing: "-0.045em",
        lineHeight: 1,
        ...style,
      }}
    >
      {letters.map((l, i) => (
        <span key={i} style={{ color: l.col }}>
          {l.ch}
        </span>
      ))}
    </div>
  );
};

/** 4-color Google Search magnifying glass mark. */
export const GoogleSearchIcon: React.FC<IconSize> = ({ size = 64, style }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" style={{ display: "block", ...style }}>
    <path d="M21 8a13 13 0 0 1 11.4 6.72" stroke="#EA4335" strokeWidth={5.5} strokeLinecap="round" />
    <path d="M32.4 14.72A13 13 0 0 1 30.19 30.19" stroke="#4285F4" strokeWidth={5.5} strokeLinecap="round" />
    <path d="M30.19 30.19A13 13 0 0 1 11.81 30.19" stroke="#34A853" strokeWidth={5.5} strokeLinecap="round" />
    <path d="M11.81 30.19A13 13 0 0 1 21 8" stroke="#FBBC05" strokeWidth={5.5} strokeLinecap="round" />
    <line x1={31.2} y1={31.2} x2={41} y2={41} stroke="#4285F4" strokeWidth={6} strokeLinecap="round" />
  </svg>
);

/** Classic 4-color Gmail M envelope mark. */
export const GmailIcon: React.FC<IconSize> = ({ size = 64, style }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: "block", ...style }}>
    <path fill="#4285F4" d="M6 15.5V37a2.5 2.5 0 0 0 2.5 2.5H13V21.2L6 15.5z" />
    <path fill="#34A853" d="M42 15.5V37a2.5 2.5 0 0 1-2.5 2.5H35V21.2l7-5.7z" />
    <path fill="#FBBC05" d="M35 12v9.2l7-5.7v-2.6a4.1 4.1 0 0 0-6.6-3.2L35 12z" />
    <path fill="#EA4335" d="M13 21.2V12l11 8.4L35 12v9.2L24 29.6 13 21.2z" />
    <path fill="#C5221F" d="M6 12.9v2.6l7 5.7V12l-.4-.3A4.1 4.1 0 0 0 6 12.9z" />
  </svg>
);

/** Authentic 4-color Google Drive triangle mark (official clean geometry). */
export const GoogleDriveIcon: React.FC<IconSize> = ({ size = 64, style }) => (
  <svg width={size} height={size} viewBox="0 0 87.3 78" style={{ display: "block", ...style }}>
    <path
      d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5z"
      fill="#0066DA"
    />
    <path
      d="M43.65 25L29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3L1.2 48.5C.4 49.9 0 51.45 0 53h27.5z"
      fill="#00AC47"
    />
    <path
      d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 11.5z"
      fill="#EA4335"
    />
    <path
      d="M43.65 25L57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2z"
      fill="#00832D"
    />
    <path
      d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"
      fill="#2684FC"
    />
    <path
      d="M73.4 26.5l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25 59.8 53h27.45c0-1.55-.4-3.1-1.2-4.5z"
      fill="#FFBA00"
    />
  </svg>
);

/** Clean Google Docs sheet icon. */
export const GoogleDocsIcon: React.FC<IconSize> = ({ size = 64, style }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: "block", ...style }}>
    <path fill="#4285F4" d="M12 4h18l10 10v28a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
    <path fill="#A1C2FA" d="M30 4l10 10H30V4z" />
    <rect x={16} y={21} width={16} height={3} rx={1.5} fill="#FFFFFF" />
    <rect x={16} y={28} width={16} height={3} rx={1.5} fill="#FFFFFF" />
    <rect x={16} y={35} width={10} height={3} rx={1.5} fill="#FFFFFF" />
  </svg>
);

/** Gemini 4-point sparkle with unique SVG gradient ID. */
export const GeminiIcon: React.FC<IconSize> = ({ size = 64, style }) => {
  const gradId = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: "block", ...style }}>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={C.geminiStart} />
          <stop offset="52%" stopColor={C.geminiMid} />
          <stop offset="100%" stopColor={C.geminiEnd} />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M24 2C24 14.2 33.8 24 46 24C33.8 24 24 33.8 24 46C24 33.8 14.2 24 2 24C14.2 24 24 14.2 24 2Z"
      />
    </svg>
  );
};

/** 4-color Google Maps location pin. */
export const GoogleMapsIcon: React.FC<IconSize> = ({ size = 64, style }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: "block", ...style }}>
    <path fill="#1A73E8" d="M24 4a14 14 0 0 0-11 5.3l8.1 6.8A5.5 5.5 0 0 1 24 12.5V4z" />
    <path fill="#EA4335" d="M24 4v8.5a5.5 5.5 0 0 1 5.5 5.5c0 1.4-.5 2.7-1.4 3.6l8.2 6.8A14 14 0 0 0 24 4z" />
    <path fill="#FBBC05" d="M13 9.3A14 14 0 0 0 10 18c0 4.2 1.8 7.9 4.5 10.9l6.6-12.8L13 9.3z" />
    <path fill="#34A853" d="M28.1 21.6A5.5 5.5 0 0 1 24 23.5c-1.8 0-3.4-.9-4.4-2.2l-5.1 7.6C18.5 34.4 24 41.2 24 44c0-2.8 8.3-11.2 12.3-15.6l-8.2-6.8z" />
    <circle cx={24} cy={18} r={4.8} fill="#FFFFFF" />
  </svg>
);

/** Crisp classic pixel-grid Chrome offline T-Rex dinosaur icon. */
export const ChromeDinoIcon: React.FC<{ size?: number; color?: string; style?: React.CSSProperties }> = ({
  size = 96,
  color = "#475569",
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", ...style }}>
    <path d="M12 2h7v1h1v5h-4v1h3v1h-5v2h2v2h-1v-1h-1v4h-1v2h-1v2h1v1h-2v-3h-1v-1H9v2h1v1H8v-3H7v-1H6v-1H5v-1H4v-1H3v-5h1v2h1v1h2v-1h1v-1h1v-1h1v-1h2V2zm2 1v1h1V3h-1z" />
  </svg>
);

/** Institutional shield + radar magnifier mark for Komdigi. */
export const KomdigiShieldIcon: React.FC<{ size?: number; color?: string; accent?: string }> = ({
  size = 64,
  color = "#1A73E8",
  accent = "#0CC0DF",
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" style={{ display: "block" }}>
    <path
      d="M24 4L8 10v13c0 10.2 6.8 18.6 16 21 9.2-2.4 16-10.8 16-21V10L24 4z"
      fill={color}
      fillOpacity={0.14}
      stroke={color}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <circle cx={23} cy={22} r={6.5} stroke={accent} strokeWidth={3} />
    <line x1={27.8} y1={26.8} x2={32.5} y2={31.5} stroke={accent} strokeWidth={3.2} strokeLinecap="round" />
    <circle cx={23} cy={22} r={2.2} fill={color} />
  </svg>
);

export const INDONESIA_CITIES = [
  { name: "Medan", x: 96, y: 112, dx: 0, dy: -16 },
  { name: "Jakarta", x: 244, y: 262, dx: -30, dy: -16 },
  { name: "Bandung", x: 280, y: 278, dx: 18, dy: 24 },
  { name: "Surabaya", x: 356, y: 276, dx: 12, dy: -16 },
  { name: "Makassar", x: 468, y: 218, dx: 16, dy: 22 },
];

/** Clean smooth-contour archipelago map of Indonesia with non-overlapping outage ripples. */
export const IndonesiaMapSvg: React.FC<{
  width?: number;
  height?: number;
  pulseProgress?: number;
  active?: boolean;
}> = ({ width = 820, height = 340, pulseProgress = 0, active = true }) => (
  <svg width={width} height={height} viewBox="0 0 820 340" style={{ display: "block", overflow: "visible" }}>
    <g fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.34)" strokeWidth={1.6} strokeLinejoin="round">
      {/* Sumatra */}
      <path d="M36 74 C56 76 80 96 102 122 C122 145 148 166 172 194 C188 214 206 232 200 246 C192 254 174 242 154 226 C132 206 106 184 88 158 C66 130 42 104 30 82 Z" />
      {/* Java */}
      <path d="M210 250 C236 250 264 256 294 260 C326 265 356 264 384 270 C392 274 388 282 374 284 C346 286 312 284 280 280 C248 276 222 270 206 260 Z" />
      {/* Bali & Nusa Tenggara */}
      <path d="M398 274 C412 274 424 278 424 284 C414 288 400 284 396 278 Z" />
      <path d="M432 276 C452 274 474 276 494 278 C510 280 518 286 508 290 C486 294 458 292 436 288 Z" />
      <path d="M522 280 C536 276 550 278 552 286 C542 292 526 290 520 286 Z" />
      {/* Kalimantan */}
      <path d="M268 152 C276 126 300 100 326 88 C348 78 370 86 392 102 C408 114 424 128 416 146 C408 164 404 186 388 202 C370 216 346 218 320 214 C296 210 276 196 268 176 Z" />
      {/* Sulawesi */}
      <path d="M452 132 C474 124 504 114 528 118 C540 122 536 134 520 138 C504 142 484 146 482 158 C482 168 504 164 516 172 C522 178 510 186 496 184 C484 182 484 198 498 212 C510 226 510 242 498 242 C486 240 480 220 474 206 C468 218 466 238 456 238 C446 236 446 214 450 192 C452 174 446 152 452 132 Z" />
      {/* Maluku */}
      <path d="M558 134 C570 132 580 144 584 160 C574 164 562 158 556 146 Z" />
      <path d="M548 198 C568 194 588 198 594 210 C580 218 558 216 546 208 Z" />
      {/* Papua */}
      <path d="M622 140 C642 132 664 134 684 146 C710 156 742 158 772 172 C790 184 794 216 786 240 C772 246 746 236 720 228 C694 220 672 214 652 198 C634 182 618 164 622 140 Z" />
    </g>

    {/* Animated City Outage Ripples */}
    {active &&
      INDONESIA_CITIES.map((city, idx) => {
        const t = (pulseProgress + idx * 0.21) % 1;
        const r = 7 + t * 38;
        const opacity = (1 - t) * 0.85;
        return (
          <g key={city.name}>
            <circle cx={city.x} cy={city.y} r={r} fill="none" stroke={C.gRed} strokeWidth={2.2} opacity={opacity} />
            <circle cx={city.x} cy={city.y} r={r * 0.55} fill={C.gRed} fillOpacity={opacity * 0.22} />
            <circle cx={city.x} cy={city.y} r={5.5} fill={C.gRedLight} stroke="#FFFFFF" strokeWidth={1.8} />
            <text
              x={city.x + city.dx}
              y={city.y + city.dy}
              textAnchor="middle"
              fill="rgba(255,255,255,0.9)"
              fontFamily={FONT.mono}
              fontSize={13}
              fontWeight={800}
            >
              {city.name}
            </text>
          </g>
        );
      })}
  </svg>
);
