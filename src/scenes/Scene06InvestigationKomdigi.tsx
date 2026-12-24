import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, floatY, keys, lerp, shake, squash } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { GoogleGIcon } from "../components/GoogleKit";
import { KineticText } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import {
  ConcentricOrbitRings,
  FloatingUiCard,
  InlineHighlightText,
  TactileIconPill,
  TiltedTapeBadge,
} from "../components/StudioMotionKit";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

export const Scene06InvestigationKomdigi: React.FC = () => {
  const frame = useCurrentFrame();
  const isPhase2 = frame >= 96;
  const isKomdigi = frame >= 218;
  const shk = shake(frame, 142, 10, 8);
  const camScale = keys(frame, [0, 96, 142, 218, 296], [1, 1.03, 1.05, 1.02, 1.045]);

  const card1Blur = isKomdigi ? lerp(frame, [218, 232], [0, 3]) : 0;
  const card1Scale = isKomdigi ? lerp(frame, [218, 232], [1, 0.88]) : 1;
  const card1Y = isKomdigi ? lerp(frame, [218, 232], [650, 480]) : 650;
  const card1Op = isKomdigi ? lerp(frame, [218, 232], [1, 0.65]) : 1;

  const scanPos = ((frame * 2.4) % 120) - 10;
  const mX = 540 + Math.sin(frame * 0.06) * 44;
  const stampHop = frame >= 142 && frame < 156 ? Math.sin(((frame - 142) / 14) * Math.PI) * -32 : 0;
  const sqStamp = squash(frame, 156, 0.2);
  const mRot = isKomdigi ? Math.sin(frame * 0.1) * 6 : Math.sin(frame * 0.08) * 5;
  const mLookX = isKomdigi ? Math.sin(frame * 0.09) * 0.45 : Math.cos(frame * 0.06) * 0.55;

  return (
    <Background
      variant="editorialDark"
      drift={1.0}
      watermark="?"
      codeLabel="INVESTIGASI · 2026"
      accentColor={C.gYellow}
    >
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={700}>
        {/* Phase 1: Question */}
        {!isPhase2 && (
          <>
            <ConcentricOrbitRings
              cx={540}
              cy={690}
              radii={[150, 255, 360]}
              dark
              color="rgba(251, 188, 5, 0.25)"
              speed={0.5}
            />

            <TactileIconPill
              x={540}
              y={690}
              size={180}
              at={4}
              dark
              status="warn"
              statusAt={18}
              ringColor={C.gYellow}
              zIndex={22}
            >
              <GoogleGIcon size={92} />
            </TactileIconPill>

            <div
              style={{
                position: "absolute",
                top: 260,
                left: 68,
                right: 68,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                zIndex: 24,
              }}
            >
              <KineticText
                text="Tapi sebenarnya"
                start={6}
                stagger={3}
                size={48}
                baseWeight={500}
                color="rgba(255,255,255,0.78)"
                variant="rise"
              />
              <KineticText
                text="KENAPA BISA TERJADI?"
                start={16}
                stagger={3}
                size={76}
                baseWeight={900}
                color="#FFFFFF"
                highlight={["KENAPA", "TERJADI?"]}
                highlightColor={C.gYellow}
                variant="slam"
              />
            </div>
          </>
        )}

        {/* Phase 2: Stacked White/Dark Investigation Cards */}
        {isPhase2 && (
          <>
            <div
              style={{
                position: "absolute",
                top: 132,
                left: 72,
                right: 72,
                textAlign: "center",
                fontFamily: FONT.mono,
                fontWeight: 700,
                fontSize: 18,
                letterSpacing: "0.22em",
                color: C.gYellow,
                zIndex: 24,
              }}
            >
              LAPORAN TERAKHIR · STATUS RESMI
            </div>

            {/* Card 1: Google Official Statement */}
            <FloatingUiCard
              x={540}
              y={card1Y}
              w={840}
              at={98}
              scale={card1Scale}
              blurPx={card1Blur}
              opacity={card1Op}
              accentTopBar
              padding="34px 40px"
              zIndex={20}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <GoogleGIcon size={40} />
                  <span style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 30, color: C.inkLight }}>
                    Penyebab Resmi · Google
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontWeight: 700,
                    fontSize: 14,
                    color: C.gYellowDark,
                    backgroundColor: C.gYellowSoft,
                    padding: "6px 14px",
                    borderRadius: 999,
                  }}
                >
                  PENDING
                </span>
              </div>

              <InlineHighlightText
                text="Sampai laporan terakhir, penyebab pastinya belum diumumkan Google."
                hi={["belum", "diumumkan"]}
                hiColor={C.gYellowDark}
                hiBg={C.gYellowSoft}
                size={34}
                align="left"
              />
            </FloatingUiCard>

            {/* Yellow Tilted Tape Badge over Card 1 */}
            {!isKomdigi && (
              <TiltedTapeBadge
                text="BELUM DIUMUMKAN"
                x={710}
                y={530}
                at={142}
                rotate={6}
                bg={C.gYellow}
                color={C.obsidian}
                size={22}
                zIndex={35}
              />
            )}

            {/* Card 2: Komdigi Investigation */}
            {isKomdigi && (
              <FloatingUiCard
                x={540}
                y={855}
                w={860}
                at={218}
                dark
                padding="36px 40px"
                zIndex={25}
                style={{ border: `1px solid rgba(66, 133, 244, 0.35)` }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 22 }}>
                  <div
                    style={{
                      width: 78,
                      height: 78,
                      borderRadius: 20,
                      backgroundColor: "#FFFFFF",
                      boxShadow: "0 10px 24px rgba(0, 0, 0, 0.22)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Img
                      src={staticFile("image-vidio/komdigi-logo.svg")}
                      style={{ width: 58, height: 58, objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <span style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 34, color: "#FFFFFF" }}>
                      Komdigi RI
                    </span>
                    <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 16, letterSpacing: "0.12em", color: C.cyanLight }}>
                      STATUS: PENYELIDIKAN
                    </span>
                  </div>
                </div>

                {/* Animated Radar Scan Bar */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: 12,
                    borderRadius: 999,
                    backgroundColor: "rgba(56, 189, 248, 0.22)",
                    overflow: "hidden",
                    marginBottom: 28,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      bottom: 0,
                      left: `${scanPos}%`,
                      width: "38%",
                      borderRadius: 999,
                      background: `linear-gradient(90deg, transparent, #38BDF8, ${C.cyanLight}, transparent)`,
                      boxShadow: "0 0 18px rgba(56, 189, 248, 0.75)",
                    }}
                  />
                </div>

                <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 30, color: "rgba(255,255,255,0.88)" }}>
                  Masih menyelidiki sumber gangguan bersama pihak terkait.
                </div>
              </FloatingUiCard>
            )}
          </>
        )}

        {/* Detective Mascot */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={mX}
            y={1405 + stampHop + floatY(frame, 5, 0.12)}
            size={126}
            expression="detective"
            magnifyingGlass
            browColor={C.cyanLight}
            blink={autoBlink(frame, 15)}
            rotate={mRot}
            sx={sqStamp.sx}
            sy={sqStamp.sy}
            lookX={mLookX}
            lookY={-0.45}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Flash at={142} color={C.gYellow} max={0.14} />

      <Subtitles
        tone="dark"
        accentColor={C.gYellow}
        cues={[
          { from: 9, to: 89, text: "Tapi sebenarnya kenapa ini bisa terjadi?", hi: ["kenapa", "terjadi?"] },
          {
            from: 104,
            to: 206,
            text: "Sampai laporan terakhir, penyebab pastinya belum diumumkan Google.",
            hi: ["belum", "diumumkan", "Google."],
          },
          { from: 220, to: 288, text: "Komdigi juga masih melakukan penyelidikan.", hi: ["Komdigi", "penyelidikan."] },
        ]}
      />

      <Sfx name="sus" at={10} volume={0.72} duration={36} />
      <Sfx name="whoosh" at={98} volume={0.72} />
      <Sfx name="thud" at={142} volume={0.8} />
      <Sfx name="digital_sweep" at={218} volume={0.78} />
    </Background>
  );
};
