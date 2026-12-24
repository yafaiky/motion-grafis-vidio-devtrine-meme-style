import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, floatY, keys, lerp, spr, squash } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { FlowPacket } from "../components/Explainers";
import { Header } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import {
  FloatingUiCard,
  InlineHighlightText,
  MinimalLaptop,
  MinimalServerRack,
  TiltedTapeBadge,
} from "../components/StudioMotionKit";
import { Subtitles } from "../components/Subtitles";

const FACTORS = [
  {
    id: "DNS",
    title: "DNS",
    sub: "Terjemahan Domain → IP",
    color: C.gBlue,
    bg: C.gBlueSoft,
    y: 525,
    at: 58,
  },
  {
    id: "ROUTING",
    title: "Routing Jaringan",
    sub: "Jalur Trafik Internet",
    color: C.gYellowDark,
    bg: C.gYellowSoft,
    y: 725,
    at: 112,
  },
  {
    id: "INFRA",
    title: "Infrastruktur Layanan",
    sub: "Server & Sistem Inti",
    color: C.gRed,
    bg: C.gRedSoft,
    y: 925,
    at: 162,
  },
];

export const Scene07TechnicalFactors: React.FC = () => {
  const frame = useCurrentFrame();
  const isVerdict = frame >= 226;
  const camScale = keys(frame, [0, 112, 226, 349], [1, 1.02, 1.045, 1.03]);

  const bgBlur = isVerdict ? lerp(frame, [226, 240], [0, 7]) : 0;
  const bgOpacity = isVerdict ? lerp(frame, [226, 240], [1, 0.42]) : 1;
  const bgScale = isVerdict ? lerp(frame, [226, 240], [1, 0.96]) : 1;

  const dynamicWm = frame < 112 ? "DNS" : frame < 162 ? "ROUTING" : frame < 226 ? "INFRA" : "STATUS";
  const mX = keys(frame, [0, 58, 112, 162, 226, 349], [540, 440, 540, 640, 540, 540]);
  const hopAt = (at: number, amp = 22, dur = 14) =>
    frame >= at && frame < at + dur ? Math.sin(((frame - at) / dur) * Math.PI) * -amp : 0;
  const mHop = hopAt(58) + hopAt(112) + hopAt(162) + hopAt(226, 28, 14);
  const sqVerd = squash(frame, 240, 0.2);
  const mLookX = frame < 112 ? -0.45 : frame < 162 ? 0 : frame < 226 ? 0.45 : Math.sin(frame * 0.08) * 0.35;
  const mRot = frame < 112 ? -6 : frame < 162 ? 0 : frame < 226 ? 6 : Math.sin(frame * 0.09) * 5;

  return (
    <Background
      variant="studioLight"
      drift={1.0}
      watermark={dynamicWm}
      codeLabel="ANALISIS · TEKNIS"
      accentColor={isVerdict ? C.gYellowDark : C.gBlue}
    >
      <Camera scale={camScale} focusX={540} focusY={720}>
        <Header
          tone="light"
          kicker="ANALISIS TEKNIS"
          title="3 Kemungkinan Teknis"
          highlight={["Teknis"]}
        />

        {/* Architecture Layer (blurs cleanly during verdict shift) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            filter: bgBlur > 0.1 ? `blur(${bgBlur.toFixed(1)}px)` : undefined,
            opacity: bgOpacity,
            transform: `scale(${bgScale.toFixed(4)})`,
            transformOrigin: "540px 725px",
            zIndex: 14,
          }}
        >
          {/* SVG Dashed Connections */}
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {FACTORS.map((f) => (
              <React.Fragment key={f.id}>
                <path
                  d={`M 218 725 Q 278 ${f.y} 335 ${f.y}`}
                  fill="none"
                  stroke={frame >= f.at ? f.color : "rgba(15,23,42,0.14)"}
                  strokeWidth={2.5}
                  strokeDasharray="8 8"
                />
                <path
                  d={`M 745 ${f.y} Q 802 ${f.y} 862 725`}
                  fill="none"
                  stroke={frame >= f.at ? f.color : "rgba(15,23,42,0.14)"}
                  strokeWidth={2.5}
                  strokeDasharray="8 8"
                />
              </React.Fragment>
            ))}
          </svg>

          {/* Animated Data Packets */}
          {FACTORS.map((f) => (
            <React.Fragment key={`pkt-${f.id}`}>
              <FlowPacket x1={218} y1={725} cx={278} cy={f.y} x2={335} y2={f.y} count={2} speed={0.025} color={f.color} at={f.at} size={5} />
              <FlowPacket x1={745} y1={f.y} cx={802} cy={f.y} x2={862} y2={725} count={2} speed={0.025} color={f.color} at={f.at + 6} size={5} />
            </React.Fragment>
          ))}

          {/* Left Minimalist Laptop */}
          <div style={{ position: "absolute", left: 122, top: 725, transform: "translate(-50%, -50%)" }}>
            <MinimalLaptop label="USER ID" accent={C.gBlue} />
          </div>

          {/* Right Minimalist Server Rack */}
          <div style={{ position: "absolute", left: 958, top: 725, transform: "translate(-50%, -50%)" }}>
            <MinimalServerRack label="GOOGLE" accent={C.gRed} />
          </div>

          {/* 3 Center Technical Factor Nodes */}
          {FACTORS.map((f, idx) => {
            const active = frame >= f.at && (idx === 2 || frame < FACTORS[idx + 1].at || isVerdict);
            const p = spr(frame, f.at, { damping: 14, stiffness: 210 });
            return (
              <div
                key={f.id}
                style={{
                  position: "absolute",
                  left: 540,
                  top: f.y,
                  width: 410,
                  transform: `translate(-50%, -50%) scale(${(active ? 1.04 : 0.96) * (frame >= f.at ? 0.92 + 0.08 * p : 0.92)})`,
                  backgroundColor: "#FFFFFF",
                  borderRadius: 22,
                  border: `2px solid ${active ? f.color : "rgba(15,23,42,0.08)"}`,
                  boxShadow: active
                    ? `0 24px 48px ${f.color}2e`
                    : "0 16px 34px rgba(15,23,42,0.08)",
                  padding: "20px 26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  opacity: frame >= f.at ? 1 : 0.52,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 28, color: active ? f.color : C.inkLight }}>
                    {f.title}
                  </span>
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      backgroundColor: frame >= f.at ? f.color : "#CBD5E1",
                    }}
                  />
                </div>
                <span style={{ fontFamily: FONT.mono, fontWeight: 600, fontSize: 15, color: C.mutedLight }}>
                  {f.sub}
                </span>
              </div>
            );
          })}
        </div>

        {/* Depth-of-Field Verdict Card */}
        {isVerdict && (
          <>
            <FloatingUiCard x={540} y={765} w={840} at={226} accentTopBar padding="44px 44px" zIndex={28}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                <InlineHighlightText
                  text="Tapi belum ada bukti bahwa salah satunya menjadi penyebab kejadian ini."
                  hi={["belum", "ada", "bukti"]}
                  hiColor={C.gYellowDark}
                  hiBg={C.gYellowSoft}
                  size={40}
                  align="center"
                />
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontWeight: 700,
                    fontSize: 16,
                    letterSpacing: "0.14em",
                    color: C.mutedLight,
                  }}
                >
                  HANYA KEMUNGKINAN TEKNIS UMUM
                </span>
              </div>
            </FloatingUiCard>

            <TiltedTapeBadge
              text="BELUM ADA BUKTI"
              x={540}
              y={590}
              at={234}
              rotate={-4}
              bg={C.gYellow}
              color={C.obsidian}
              size={24}
              zIndex={34}
            />
          </>
        )}

        {/* Mascot */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={mX}
            y={1405 + mHop + floatY(frame, 5, 0.12)}
            size={126}
            expression={isVerdict ? "detective" : "curious"}
            magnifyingGlass={isVerdict}
            blink={autoBlink(frame, 9)}
            rotate={mRot}
            sx={sqVerd.sx}
            sy={sqVerd.sy}
            lookX={mLookX}
            lookY={-0.38}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Subtitles
        tone="light"
        accentColor={isVerdict ? C.gYellowDark : C.gBlue}
        cues={[
          {
            from: 10,
            to: 112,
            text: "Secara teknis, gangguan seperti ini bisa berkaitan dengan DNS,",
            hi: ["DNS,"],
          },
          {
            from: 112,
            to: 214,
            text: "routing jaringan, atau infrastruktur layanan.",
            hi: ["routing", "jaringan,", "infrastruktur"],
          },
          {
            from: 228,
            to: 339,
            text: "Tapi belum ada bukti bahwa salah satunya menjadi penyebab kejadian ini.",
            hi: ["belum", "ada", "bukti"],
          },
        ]}
      />

      <Sfx name="pop" at={58} volume={0.76} />
      <Sfx name="pop" at={114} volume={0.76} />
      <Sfx name="pop" at={164} volume={0.76} />
      <Sfx name="whoosh_small" at={226} volume={0.75} />
      <Sfx name="notification" at={234} volume={0.78} />
    </Background>
  );
};
