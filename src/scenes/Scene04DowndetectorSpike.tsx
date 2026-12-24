import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, easeOut, floatY, keys, lerp, shake, squash } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { EditorialStrip } from "../components/Explainers";
import { GoogleSearchIcon } from "../components/GoogleKit";
import { Header } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import { FloatingUiCard } from "../components/StudioMotionKit";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

const CHART_W = 810;
const CHART_H = 260;

// Normalized outage curve points (x: 0..CHART_W, y: 0..CHART_H where smaller y = higher reports)
const POINTS: [number, number][] = [
  [0, 240],
  [80, 236],
  [160, 232],
  [230, 210],
  [290, 198], // 15:30 WIB (~142 reports)
  [360, 178],
  [440, 142],
  [510, 96],
  [575, 24],  // 16:26 WIB (1.098 PEAK)
  [650, 74],
  [730, 134],
  [810, 170],
];

const linePath = POINTS.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
const areaPath = `${linePath} L ${CHART_W} ${CHART_H} L 0 ${CHART_H} Z`;

export const Scene04DowndetectorSpike: React.FC = () => {
  const frame = useCurrentFrame();
  const isPeak = frame >= 212;
  const shk = shake(frame, 212, 12, 10);
  const camScale = keys(frame, [0, 114, 212, 224, 366], [1, 1.02, 1.055, 1.03, 1.045]);

  const drawPct =
    frame < 114
      ? lerp(frame, [14, 100], [0.05, 0.38], easeOut)
      : lerp(frame, [114, 265], [0.38, 1.0], easeOut);

  const reportCount =
    frame < 212
      ? Math.round(lerp(frame, [14, 105], [0, 142], easeOut))
      : Math.round(lerp(frame, [212, 248], [142, 1098], easeOut));

  const timeLabel = frame < 114 ? "15:30 WIB" : frame < 212 ? "16:05 WIB" : "16:26 WIB";
  const hop1 = frame >= 114 && frame < 128 ? Math.sin(((frame - 114) / 14) * Math.PI) * -20 : 0;
  const hop = hop1 + (isPeak && frame < 232 ? Math.sin(((frame - 212) / 20) * Math.PI) * -44 : 0);
  const mascotX = keys(frame, [0, 114, 212, 260, 366], [320, 480, 620, 540, 540]);
  const sqPeak = squash(frame, 232, 0.24);
  const mLookX = frame < 212 ? lerp(frame, [14, 212], [-0.4, 0.45]) : 0;
  const wFlap = isPeak ? Math.sin((frame - 212) * 0.5) * 16 : 0;

  return (
    <Background
      variant="editorialLight"
      drift={1.0}
      watermark="1098"
      codeLabel="DATA · DOWNDETECTOR"
      accentColor={C.gRed}
    >
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={700}>
        <Header
          tone="light"
          kicker="DATA · DOWNDETECTOR ID"
          title="Lonjakan Laporan"
          highlight={["Laporan"]}
        />

        {/* Centerpiece Downdetector Live Graph Card */}
        <FloatingUiCard x={540} y={660} w={900} h={530} at={6} accentTopBar padding="30px 42px" zIndex={20}>
          {/* Top Row */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  backgroundColor: "#F1F5F9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <GoogleSearchIcon size={34} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontFamily: FONT.sans, fontWeight: 800, fontSize: 28, color: C.inkLight }}>
                  Google Search
                </span>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      backgroundColor: C.gRed,
                      opacity: 0.45 + 0.55 * Math.sin(frame * 0.28),
                    }}
                  />
                  <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 15, color: isPeak ? C.gRed : C.mutedLight }}>
                    {isPeak ? `PEAK · ${timeLabel}` : `REPORTING · ${timeLabel}`}
                  </span>
                </div>
              </div>
            </div>

            {/* Live Tabular Counter */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontWeight: 900,
                  fontSize: 66,
                  lineHeight: 0.92,
                  letterSpacing: "-0.04em",
                  color: isPeak ? C.gRed : C.inkLight,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {reportCount.toLocaleString("id-ID")}
              </span>
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontWeight: 700,
                  fontSize: 14,
                  letterSpacing: "0.14em",
                  color: C.mutedLight,
                  marginTop: 4,
                }}
              >
                LAPORAN
              </span>
            </div>
          </div>

          {/* Animated SVG Outage Spike Chart */}
          <div style={{ position: "relative", width: CHART_W, height: CHART_H + 40, marginTop: 18 }}>
            <svg width={CHART_W} height={CHART_H} viewBox={`0 0 ${CHART_W} ${CHART_H}`} style={{ overflow: "visible" }}>
              <defs>
                <linearGradient id="ddAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.gRed} stopOpacity={0.34} />
                  <stop offset="100%" stopColor={C.gRed} stopOpacity={0.02} />
                </linearGradient>
                <clipPath id="ddReveal">
                  <rect x={0} y={0} width={CHART_W * drawPct} height={CHART_H} />
                </clipPath>
              </defs>

              {/* Horizontal Guidelines */}
              {[40, 110, 180, 240].map((gy) => (
                <line
                  key={gy}
                  x1={0}
                  y1={gy}
                  x2={CHART_W}
                  y2={gy}
                  stroke="rgba(15,23,42,0.08)"
                  strokeWidth={1.2}
                  strokeDasharray="6 6"
                />
              ))}

              {/* Clipped Area & Line */}
              <g clipPath="url(#ddReveal)">
                <path d={areaPath} fill="url(#ddAreaGrad)" />
                <path d={linePath} fill="none" stroke={C.gRed} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
              </g>

              {/* 15:30 Marker */}
              {frame >= 46 && (
                <g>
                  <circle cx={290} cy={198} r={8} fill={C.gYellow} stroke="#FFFFFF" strokeWidth={3} />
                  <text
                    x={290}
                    y={178}
                    textAnchor="middle"
                    fill={C.gYellowDark}
                    fontFamily={FONT.mono}
                    fontSize={15}
                    fontWeight={800}
                  >
                    15:30
                  </text>
                </g>
              )}

              {/* 16:26 Peak Marker */}
              {frame >= 224 && (
                <g>
                  <circle
                    cx={575}
                    cy={24}
                    r={18 + Math.sin(frame * 0.24) * 5}
                    fill={C.gRed}
                    fillOpacity={0.2}
                  />
                  <circle cx={575} cy={24} r={10} fill={C.gRed} stroke="#FFFFFF" strokeWidth={3.5} />
                  <rect x={485} y={-28} width={180} height={36} rx={18} fill={C.gRed} />
                  <text
                    x={575}
                    y={-4}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily={FONT.mono}
                    fontSize={16}
                    fontWeight={900}
                  >
                    1.098 LAPORAN
                  </text>
                </g>
              )}
            </svg>

            {/* X-Axis Timestamps */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 12,
                fontFamily: FONT.mono,
                fontWeight: 700,
                fontSize: 15,
                color: C.mutedLight,
              }}
            >
              <span>15:00</span>
              <span style={{ color: C.gYellowDark }}>15:30</span>
              <span style={{ color: isPeak ? C.gRed : C.mutedLight }}>16:26</span>
              <span>17:00</span>
            </div>
          </div>
        </FloatingUiCard>

        {/* Bottom Dark Summary Strip */}
        <EditorialStrip bg={C.studioDark} direction="horizontal" at={212} top={1015} height={195} zIndex={22}>
          <div
            style={{
              width: "100%",
              padding: "0 72px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {[
              { top: "15:30 WIB", bot: "MULAI LAPOR", col: C.gYellow },
              { top: "16:26 WIB", bot: "PUNCAK ERROR", col: C.gRedLight },
              { top: "1.098", bot: "TOTAL LAPORAN", col: "#FFFFFF" },
            ].map((item, idx) => (
              <React.Fragment key={item.top}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <span style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 44, color: item.col, fontVariantNumeric: "tabular-nums" }}>
                    {item.top}
                  </span>
                  <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, letterSpacing: "0.14em", color: C.mutedDark }}>
                    {item.bot}
                  </span>
                </div>
                {idx < 2 && <div style={{ width: 1, height: 64, backgroundColor: "rgba(255,255,255,0.16)" }} />}
              </React.Fragment>
            ))}
          </div>
        </EditorialStrip>

        {/* Mascot */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={mascotX}
            y={1405 + hop + floatY(frame, 5, 0.12)}
            size={124}
            expression={isPeak ? "shocked" : "curious"}
            blink={autoBlink(frame, 18)}
            sx={sqPeak.sx}
            sy={sqPeak.sy}
            rotate={isPeak ? Math.sin((frame - 212) * 0.35) * 6 : Math.sin(frame * 0.1) * 4}
            wingL={isPeak ? -32 + wFlap : undefined}
            wingR={isPeak ? 32 - wFlap : undefined}
            lookX={mLookX}
            lookY={-0.45}
            sweat={isPeak ? 0.85 : 0}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Flash at={212} color={C.gRed} max={0.18} />

      <Subtitles
        tone="light"
        accentColor={C.gRed}
        cues={[
          {
            from: 10,
            to: 102,
            text: "Gangguan mulai dilaporkan sekitar pukul setengah empat sore.",
            hi: ["setengah", "empat", "sore."],
          },
          { from: 114, to: 204, text: "Dan pada pukul 16.26 WIB,", hi: ["16.26", "WIB,"] },
          {
            from: 212,
            to: 356,
            text: "laporan Google Search di Downdetector mencapai 1.098 laporan!",
            hi: ["Downdetector", "1.098", "laporan!"],
          },
        ]}
      />

      <Sfx name="notification" at={14} volume={0.78} />
      <Sfx name="whoosh_small" at={114} volume={0.72} />
      <Sfx name="impact" at={212} volume={0.85} />
      <Sfx name="level_up" at={245} volume={0.75} />
    </Background>
  );
};
