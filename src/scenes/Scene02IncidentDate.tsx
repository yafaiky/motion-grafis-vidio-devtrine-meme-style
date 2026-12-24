import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, easeOutBack, floatY, keys, lerp, shake, spr, squash } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { EditorialPill } from "../components/Explainers";
import { GoogleGIcon, IndonesiaMapSvg } from "../components/GoogleKit";
import { KineticText } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import { FloatingUiCard } from "../components/StudioMotionKit";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

export const Scene02IncidentDate: React.FC = () => {
  const frame = useCurrentFrame();
  const shk = shake(frame, 8, 10, 8);
  const camScale = keys(frame, [0, 30, 120, 232], [1, 1.03, 1.015, 1.045]);
  const mapReveal = spr(frame, 118, { damping: 14, stiffness: 175 });
  const pulseDot = 0.45 + 0.55 * Math.sin(frame * 0.25);
  const mJump = lerp(frame, [0, 15], [1660, 1405], easeOutBack);
  const mRot = frame < 15 ? lerp(frame, [0, 15], [-180, 0]) : Math.sin(frame * 0.16) * 5;
  const sq1 = squash(frame, 15, 0.22);
  const sq2 = squash(frame, 138, 0.2);
  const mHop = frame >= 120 && frame < 138 ? Math.sin(((frame - 120) / 18) * Math.PI) * -34 : 0;
  const mLookX = frame >= 120 ? Math.sin((frame - 120) * 0.08) * 0.75 : 0;
  const wJit = frame >= 120 ? Math.sin(frame * 0.45) * 14 : Math.sin(frame * 0.2) * 6;

  return (
    <Background
      variant="editorialDark"
      drift={1.0}
      watermark="21"
      codeLabel="INCIDENT · 21 DES 2026"
      accentColor={C.gRed}
    >
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={700}>
        {/* Top Slam Badge */}
        <div
          style={{
            position: "absolute",
            top: 132,
            left: 72,
            right: 72,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            zIndex: 22,
          }}
        >
          <KineticText
            text="YUP!"
            start={4}
            stagger={2}
            size={104}
            baseWeight={900}
            color={C.gRedLight}
            variant="slam"
            letterSpacing={-0.05}
          />
        </div>

        {/* Date Incident Card */}
        <FloatingUiCard
          x={540}
          y={490}
          w={880}
          at={22}
          dark
          accentTopBar
          padding="36px 42px"
          zIndex={20}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  backgroundColor: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <GoogleGIcon size={32} />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontFamily: FONT.sans, fontWeight: 800, fontSize: 26, color: "#FFFFFF" }}>
                  Google Outage Report
                </span>
                <span style={{ fontFamily: FONT.mono, fontWeight: 600, fontSize: 15, color: C.mutedDark }}>
                  WILAYAH · INDONESIA
                </span>
              </div>
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                backgroundColor: "rgba(234, 67, 53, 0.18)",
                border: "1px solid rgba(234, 67, 53, 0.45)",
                borderRadius: 999,
                padding: "8px 18px",
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  backgroundColor: C.gRed,
                  opacity: pulseDot,
                }}
              />
              <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 15, color: C.gRedLight }}>
                INCIDENT LOG
              </span>
            </div>
          </div>

          <div
            style={{
              fontFamily: FONT.mono,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: "0.18em",
              color: C.gYellow,
              marginBottom: 8,
            }}
          >
            SENIN
          </div>
          <div
            style={{
              fontFamily: FONT.sans,
              fontWeight: 900,
              fontSize: 64,
              letterSpacing: "-0.02em",
              wordSpacing: "0.14em",
              lineHeight: 1.06,
              color: "#FFFFFF",
            }}
          >
            21 Desember 2026
          </div>
          <div
            style={{
              marginTop: 18,
              height: 2,
              width: `${Math.round(lerp(frame, [26, 70], [0, 100]))}%`,
              background: `linear-gradient(90deg, ${C.gBlue}, ${C.gRed}, ${C.gYellow}, ${C.gGreen})`,
            }}
          />
        </FloatingUiCard>

        {/* Stylized Indonesia Map with Pulsing Outage Ripples */}
        {frame >= 118 && (
          <div
            style={{
              position: "absolute",
              left: 540,
              top: 945,
              transform: `translate(-50%, -50%) scale(${(0.88 + 0.12 * mapReveal).toFixed(4)})`,
              opacity: Math.min(1, mapReveal * 1.4),
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 18,
            }}
          >
            <IndonesiaMapSvg
              width={880}
              height={365}
              pulseProgress={(frame - 118) * 0.025}
              active
            />
          </div>
        )}

        {/* Red Alert Pill below Map */}
        <EditorialPill
          text="GANGGUAN DI INDONESIA"
          at={138}
          x={540}
          y={1165}
          style={{
            backgroundColor: C.gRed,
            color: "#FFFFFF",
            boxShadow: "0 20px 44px rgba(234, 67, 53, 0.38)",
            fontFamily: FONT.mono,
            fontSize: 22,
            letterSpacing: "0.06em",
            padding: "16px 40px",
          }}
        />

        {/* Expressive Devtrine Mascot */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={540}
            y={mJump + mHop + floatY(frame, 5, 0.12)}
            size={126}
            expression={frame >= 120 ? "shocked" : "curious"}
            browColor={C.cyanLight}
            blink={autoBlink(frame, 16)}
            rotate={mRot}
            sx={sq1.sx * sq2.sx}
            sy={sq1.sy * sq2.sy}
            wingL={frame >= 120 ? -28 + wJit : 14 + wJit}
            wingR={frame >= 120 ? 28 - wJit : -10 - wJit}
            lookX={mLookX}
            lookY={-0.38}
            sweat={frame >= 120 ? 0.75 : 0}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Flash at={8} color={C.gRed} max={0.18} />

      <Subtitles
        tone="dark"
        accentColor={C.gRedLight}
        cues={[
          { from: 8, to: 23, text: "Yup!", hi: ["Yup!"] },
          { from: 26, to: 115, text: "Pada Senin, 21 Desember 2026,", hi: ["Senin,", "21", "Desember", "2026,"] },
          {
            from: 122,
            to: 226,
            text: "sejumlah layanan Google mengalami gangguan di Indonesia!",
            hi: ["Google", "gangguan", "Indonesia!"],
          },
        ]}
      />

      <Sfx name="cinematic_hit" at={8} volume={0.8} duration={36} />
      <Sfx name="whoosh" at={26} volume={0.72} />
      <Sfx name="notification" at={124} volume={0.8} />
      <Sfx name="thud" at={138} volume={0.72} />
    </Background>
  );
};
