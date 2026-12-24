import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, floatY, keys, lerp, squash } from "../lib/anim";
import { IconAlert, IconShield } from "../components/Icons";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { EditorialPill } from "../components/Explainers";
import {
  GeminiIcon,
  GmailIcon,
  GoogleDocsIcon,
  GoogleDriveIcon,
  GoogleGIcon,
  GoogleMapsIcon,
  GoogleSearchIcon,
} from "../components/GoogleKit";
import { KineticText } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import {
  ConcentricOrbitRings,
  FloatingUiCard,
  TactileIconPill,
} from "../components/StudioMotionKit";
import { Subtitles } from "../components/Subtitles";

const ORBIT_APPS = [
  { name: "Search", Icon: GoogleSearchIcon, deg: 0 },
  { name: "Gmail", Icon: GmailIcon, deg: 60 },
  { name: "Drive", Icon: GoogleDriveIcon, deg: 120 },
  { name: "Docs", Icon: GoogleDocsIcon, deg: 180 },
  { name: "Maps", Icon: GoogleMapsIcon, deg: 240 },
  { name: "Gemini", Icon: GeminiIcon, deg: 300 },
];

export const Scene09EcosystemReflection: React.FC = () => {
  const frame = useCurrentFrame();
  const isFlicker = frame >= 155 && frame < 225;
  const isPoll = frame >= 256;

  const camScale = keys(frame, [0, 134, 256, 368], [1, 1.03, 1.05, 1.03]);
  const orbitBlur = isPoll ? lerp(frame, [256, 272], [0, 8]) : 0;
  const orbitOpacity = isPoll ? lerp(frame, [256, 272], [1, 0.35]) : 1;

  const flickAmt = isFlicker ? (Math.sin(frame * 0.9) > 0.2 ? 0.55 : 1) : 1;
  const mascotX = keys(frame, [0, 252, 270, 368], [540, 540, 800, 800]);
  const shiverX = isFlicker ? Math.sin(frame * 1.6) * 6 : 0;
  const sqPoll = squash(frame, 272, 0.2);
  const pollHop = frame >= 256 && frame < 272 ? Math.sin(((frame - 256) / 16) * Math.PI) * -28 : 0;
  const mLookX = isPoll ? -0.55 : Math.cos(frame * 0.04) * 0.7;
  const mLookY = isPoll ? -0.25 : -0.35 + Math.sin(frame * 0.04) * 0.2;
  const mRot = isPoll ? -7 : isFlicker ? Math.sin(frame * 0.6) * 7 : Math.sin(frame * 0.1) * 4;
  const radius = 280;

  return (
    <Background
      variant="editorialDark"
      drift={1.0}
      watermark="2.5H"
      codeLabel="REFLEKSI · EKOSISTEM"
      accentColor={isFlicker ? C.gRed : C.gBlue}
    >
      <Camera scale={camScale} focusX={540} focusY={700}>
        {/* Top Kinetic Headline */}
        <div
          style={{
            position: "absolute",
            top: 130,
            left: 68,
            right: 68,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            zIndex: 24,
          }}
        >
          {!isPoll ? (
            <>
              <KineticText
                text="2,5 JAM TANPA GOOGLE"
                start={6}
                stagger={3}
                size={46}
                baseWeight={800}
                color={C.gBlueLight}
                variant="rise"
              />
              <KineticText
                text="1 Ekosistem Digital"
                start={128}
                stagger={3}
                size={68}
                baseWeight={900}
                color="#FFFFFF"
                highlight={["1", "Ekosistem"]}
                highlightColor={isFlicker ? C.gRedLight : C.gYellow}
                variant="rise"
              />
            </>
          ) : (
            <KineticText
              text="PERTANYAANNYA..."
              start={256}
              stagger={3}
              size={54}
              baseWeight={900}
              color={C.gBlueLight}
              variant="rise"
            />
          )}
        </div>

        {/* Orbiting Ecosystem Layer */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            filter: orbitBlur > 0.1 ? `blur(${orbitBlur.toFixed(1)}px)` : undefined,
            opacity: orbitOpacity,
            zIndex: 14,
          }}
        >
          <ConcentricOrbitRings
            cx={540}
            cy={700}
            radii={[175, radius, 390]}
            dark
            color={isFlicker ? "rgba(234,67,53,0.3)" : "rgba(138,180,248,0.22)"}
            speed={0.4}
          />

          {/* Tether Dashed Lines */}
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {ORBIT_APPS.map((app) => {
              const ang = ((app.deg + frame * 0.45) * Math.PI) / 180;
              const ax = 540 + Math.cos(ang) * radius;
              const ay = 700 + Math.sin(ang) * radius;
              return (
                <line
                  key={app.name}
                  x1={540}
                  y1={700}
                  x2={ax}
                  y2={ay}
                  stroke={isFlicker ? "rgba(234,67,53,0.45)" : "rgba(255,255,255,0.2)"}
                  strokeWidth={2}
                  strokeDasharray="6 8"
                />
              );
            })}
          </svg>

          {/* Central Google Hub Pill */}
          <TactileIconPill
            x={540}
            y={700}
            size={182}
            at={6}
            opacity={flickAmt}
            status={isFlicker ? "error" : "none"}
            statusAt={158}
            ringColor={isFlicker ? C.gRed : C.gBlueLight}
            zIndex={22}
          >
            <GoogleGIcon size={94} />
          </TactileIconPill>

          {/* 6 Orbiting App Pills */}
          {ORBIT_APPS.map((app, idx) => {
            const ang = ((app.deg + frame * 0.45) * Math.PI) / 180;
            const shakeX = isFlicker ? Math.sin(frame * 1.4 + idx) * 5 : 0;
            const ax = 540 + Math.cos(ang) * radius + shakeX;
            const ay = 700 + Math.sin(ang) * radius;
            const Icon = app.Icon;
            return (
              <TactileIconPill
                key={app.name}
                x={ax}
                y={ay}
                size={98}
                at={12 + idx * 5}
                opacity={isFlicker ? 0.58 : 1}
                floatAmp={0}
                zIndex={20}
              >
                <Icon size={50} />
              </TactileIconPill>
            );
          })}
        </div>

        {/* Interactive Poll Card */}
        {isPoll && (
          <>
            <FloatingUiCard x={540} y={720} w={860} at={256} accentTopBar padding="40px 42px" zIndex={28}>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontWeight: 900,
                  fontSize: 42,
                  lineHeight: 1.18,
                  letterSpacing: "-0.03em",
                  color: C.inkLight,
                  textAlign: "center",
                  marginBottom: 30,
                }}
              >
                Kalau Google down lagi, masih bisa kerja tanpa Google?
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div
                  style={{
                    backgroundColor: C.gGreenSoft,
                    border: `2px solid ${C.gGreen}`,
                    borderRadius: 18,
                    padding: "20px 28px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: FONT.sans,
                    fontWeight: 800,
                    fontSize: 28,
                    color: C.gGreen,
                  }}
                >
                  <span>A. Bisa dong, santai!</span>
                  <span
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      backgroundColor: C.gGreen,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <IconShield size={24} color="#FFFFFF" strokeWidth={2.2} />
                  </span>
                </div>

                <div
                  style={{
                    backgroundColor: C.gRedSoft,
                    border: `2px solid ${C.gRed}`,
                    borderRadius: 18,
                    padding: "20px 28px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: FONT.sans,
                    fontWeight: 800,
                    fontSize: 28,
                    color: C.gRed,
                  }}
                >
                  <span>B. Panik total!</span>
                  <span
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      backgroundColor: C.gRed,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <IconAlert size={24} color="#FFFFFF" strokeWidth={2.4} />
                  </span>
                </div>
              </div>
            </FloatingUiCard>

            <EditorialPill
              text="JAWAB DI KOMEN ↓"
              at={284}
              x={540}
              y={1090}
              style={{
                backgroundColor: C.gBlue,
                color: "#FFFFFF",
                fontFamily: FONT.mono,
                fontSize: 22,
                boxShadow: "0 20px 44px rgba(66,133,244,0.38)",
              }}
            />

            <MemeSticker
              src="memes/berpikir.jpg"
              x={225}
              y={1375}
              w={230}
              h={230}
              at={264}
              rotate={-3}
              rounded={18}
            />
          </>
        )}

        {/* Mascot */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={mascotX + shiverX}
            y={1385 + pollHop + floatY(frame, 5, 0.13)}
            size={126}
            expression={isPoll ? "curious" : isFlicker ? "panic" : "happy"}
            browColor={C.cyanLight}
            blink={autoBlink(frame, 11)}
            rotate={mRot}
            sx={sqPoll.sx}
            sy={sqPoll.sy}
            lookX={mLookX}
            lookY={mLookY}
            sweat={isFlicker ? 0.85 : 0}
            wingL={isFlicker ? -34 + Math.sin(frame * 0.55) * 14 : undefined}
            wingR={isFlicker ? 34 - Math.sin(frame * 0.55) * 14 : undefined}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Subtitles
        tone="dark"
        accentColor={C.gBlueLight}
        cues={[
          {
            from: 11,
            to: 128,
            text: "Jadi, hampir dua setengah jam kita diingatkan",
            hi: ["dua", "setengah", "jam"],
          },
          {
            from: 134,
            to: 244,
            text: "bahwa ternyata hidup digital kita bergantung banget sama satu ekosistem!",
            hi: ["hidup", "digital", "satu", "ekosistem!"],
          },
          {
            from: 262,
            to: 360,
            text: "Kalau Google down lagi, kalian masih bisa kerja tanpa Google nggak?",
            hi: ["Google", "down", "tanpa", "Google"],
          },
        ]}
      />

      <Sfx name="cinematic_hit" at={12} volume={0.78} duration={38} />
      <Sfx name="whoosh_small" at={134} volume={0.72} />
      <Sfx name="notification" at={260} volume={0.82} />
    </Background>
  );
};
