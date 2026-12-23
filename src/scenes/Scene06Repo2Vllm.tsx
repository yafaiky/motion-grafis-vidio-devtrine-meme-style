import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, H, W } from "../theme";
import { autoBlink, floatY, keys, lerp, shake } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { EditorialPill, FlowPacket, ProjectShowcase } from "../components/Explainers";
import { IconZap } from "../components/Icons";
import { Header } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";

const KV_BLOCKS = Array.from({ length: 24 }, (_, i) => i);

export const Scene06Repo2Vllm: React.FC = () => {
  const frame = useCurrentFrame();
  const isConcurrent = frame >= 152;
  const isBurnout = frame >= 264;

  const shk = shake(frame, 26, 8, 8);
  const camScale = keys(frame, [0, 62, 152, 264, 331], [1, 1.025, 1.045, 1.02, 1.04]);
  const userCount = Math.round(lerp(frame, [152, 240], [24, 1200]));
  const tempVal = isBurnout ? Math.round(lerp(frame, [264, 276], [72, 38])) : Math.round(lerp(frame, [40, 240], [54, 72]));
  const tempBarPct = isBurnout ? lerp(frame, [264, 276], [76, 36]) : lerp(frame, [40, 240], [52, 76]);
  const mascotX = keys(frame, [0, 258, 275, 331], [540, 540, 555, 555]);
  const laughBounce = isBurnout ? Math.abs(Math.sin((frame - 264) * 0.45)) * -14 : 0;

  return (
    <Background variant="editorialLight" drift={1.0} watermark="02" codeLabel="REPO #02 · ENGINE">
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={740}>
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}>
          <path
            d="M -120,1220 Q 420,980 620,660 T 1200,300"
            fill="none"
            stroke="rgba(12, 192, 223, 0.08)"
            strokeWidth={28}
            strokeLinecap="round"
          />
        </svg>

        <Header
          tone="light"
          kicker="REPO 02 · vllm-project/vllm"
          title="Nomor 2: vLLM"
          highlight={["2:", "vLLM"]}
        />

        {/* Upper Hero: Square Real vLLM Project Visual (borderRadius: 0) */}
        <ProjectShowcase
          src="image-vidio/github2026/projects/vllm-card.png"
          x={540}
          y={495}
          w={910}
          h={365}
          at={10}
          dark={false}
          fit="contain"
        />

        {/* Top Stat Row: Giant Rolling Counter + GPU Efficiency */}
        <div
          style={{
            position: "absolute",
            top: 710,
            left: 84,
            right: 84,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            zIndex: 16,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: FONT.sans,
                fontWeight: 900,
                fontSize: 102,
                lineHeight: 0.9,
                letterSpacing: "-0.055em",
                color: C.cyanDeep,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {isConcurrent ? `${userCount.toLocaleString("en-US")}+` : "100+"}
            </div>
            <div
              style={{
                fontFamily: FONT.mono,
                fontWeight: 700,
                fontSize: 17,
                letterSpacing: "0.2em",
                color: C.inkLight,
                marginTop: 6,
              }}
            >
              PENGGUNA BERSAMAAN
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <span
              style={{
                fontFamily: FONT.mono,
                fontWeight: 900,
                fontSize: 42,
                color: C.inkLight,
              }}
            >
              {isConcurrent ? "98%" : "44%"}
            </span>
            <span
              style={{
                fontFamily: FONT.mono,
                fontWeight: 700,
                fontSize: 14,
                letterSpacing: "0.16em",
                color: C.mutedLight,
              }}
            >
              GPU EFFICIENCY
            </span>
          </div>
        </div>

        {/* Square Animated PagedAttention KV-Cache & Thermal Engine Panel (borderRadius: 0) */}
        <div
          style={{
            position: "absolute",
            top: 865,
            left: 84,
            width: 912,
            height: 275,
            backgroundColor: C.obsidian,
            borderRadius: 0,
            border: "1px solid rgba(12, 192, 223, 0.28)",
            boxShadow: "0 28px 64px rgba(0,0,0,0.22)",
            padding: "22px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            zIndex: 16,
          }}
        >
          <div style={{ width: 170, display: "flex", flexDirection: "column", gap: 16 }}>
            <span
              style={{
                fontFamily: FONT.mono,
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: "0.16em",
                color: C.cyanLight,
              }}
            >
              REQUESTS
            </span>
            {[0, 1, 2, 3].map((r) => (
              <div key={r} style={{ height: 3, width: "100%", backgroundColor: "rgba(255,255,255,0.12)", position: "relative" }}>
                <div
                  style={{
                    position: "absolute",
                    left: `${((frame * 3.5 + r * 24) % 90)}%`,
                    top: -3,
                    width: 16,
                    height: 9,
                    borderRadius: 999,
                    backgroundColor: C.cyanLight,
                    boxShadow: `0 0 12px ${C.cyan}`,
                  }}
                />
              </div>
            ))}
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontFamily: FONT.mono,
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: "0.18em",
                color: C.mutedDark,
              }}
            >
              PAGEDATTENTION KV-CACHE BLOCKS
            </span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 48px)", gap: 8 }}>
              {KV_BLOCKS.map((idx) => {
                const unlockFrame = isConcurrent ? 152 + idx * 3 : 20 + idx * 6;
                const active = frame >= unlockFrame && (isConcurrent || idx < 10);
                const shimmer = 0.7 + 0.3 * Math.sin(frame * 0.16 + idx * 0.5);
                return (
                  <div
                    key={idx}
                    style={{
                      width: 48,
                      height: 34,
                      borderRadius: 0,
                      backgroundColor: active
                        ? idx % 3 === 0
                          ? C.cyanLight
                          : C.cyan
                        : "rgba(255,255,255,0.08)",
                      opacity: active ? shimmer : 1,
                    }}
                  />
                );
              })}
            </div>
          </div>

          <div style={{ width: 155, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: FONT.mono,
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: "0.16em",
                color: C.mutedDark,
              }}
            >
              SERVER TEMP
            </span>
            <div
              style={{
                width: 32,
                height: 140,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.1)",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                alignItems: "flex-end",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: `${Math.round(tempBarPct)}%`,
                  backgroundColor: isBurnout ? C.cyan : C.alert,
                  borderRadius: 999,
                }}
              />
            </div>
            <span
              style={{
                fontFamily: FONT.mono,
                fontWeight: 900,
                fontSize: 19,
                color: isBurnout ? C.cyanLight : C.alert,
              }}
            >
              {tempVal}°C {isBurnout ? "CHILL" : ""}
            </span>
          </div>
        </div>

        <FlowPacket x1={120} y1={1005} x2={340} y2={1005} at={152} count={3} speed={0.032} color={C.cyanLight} />

        {/* Bottom Anti-Burnout Pill + Full-Color Cutout (f >= 264) */}
        {isBurnout && (
          <>
            <EditorialPill
              text="SERVER CHILL · ANTI BURNOUT"
              icon={<IconZap size={24} color={C.cyanLight} />}
              dark
              at={264}
              x={315}
              y={1240}
              style={{ padding: "14px 28px" }}
            />
            <MemeSticker
              src="memes/burnout.jpg"
              x={845}
              y={1335}
              w={245}
              h={245}
              at={265}
              rotate={-3}
              backdropCircle
            />
          </>
        )}

        {/* Expressive Devtrine Mascot Host */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={mascotX}
            y={1435 + laughBounce + floatY(frame, 5, 0.14)}
            size={120}
            expression={isBurnout ? "laughing" : isConcurrent ? "amazed" : "curious"}
            blink={autoBlink(frame, 10)}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Subtitles
        tone="light"
        cues={[
          { from: 6, to: 54, text: "Nomor 2, vLLM!", hi: ["2,", "vLLM!"] },
          {
            from: 62,
            to: 146,
            text: "Ini engine untuk menjalankan model AI dengan efisien,",
            hi: ["engine", "efisien,"],
          },
          {
            from: 152,
            to: 244,
            text: "terutama saat banyak pengguna mengakses AI secara bersamaan.",
            hi: ["banyak", "pengguna", "bersamaan."],
          },
          { from: 264, to: 326, text: "Biar server nggak gampang burnout! hahaha", hi: ["server", "burnout!"] },
        ]}
      />

      <Sfx name="whoosh" at={6} volume={0.75} />
      <Sfx name="impact" at={26} volume={0.85} />
      <Sfx name="digital_sweep" at={152} volume={0.78} />
      <Sfx name="funny_fail" at={266} volume={0.8} />
    </Background>
  );
};
