import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, easeOut, easeOutBack, keys, lerp, rand, shake, spr, squash } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { IconCheck, IconUserPlus } from "../components/Icons";
import { Sfx } from "../components/SoundEffect";
import {
  ConcentricOrbitRings,
  FloatingUiCard,
  InlineHighlightText,
} from "../components/StudioMotionKit";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

const BURST_COLORS = [C.cyan, C.gBlue, C.gRed, C.gYellow, C.gGreen];

const MICRO_DOTS = Array.from({ length: 20 }, (_, i) => ({
  ang: (i / 20) * Math.PI * 2,
  dist: 170 + rand(i * 5) * 290,
  col: BURST_COLORS[i % BURST_COLORS.length],
  size: i % 3 === 0 ? 12 : 8,
}));

export const Scene10DevtrineOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const isFollowed = frame >= 72;
  const shk = shake(frame, 6, 8, 8);
  const camScale = keys(frame, [0, 72, 176], [1, 1.025, 1.05]);

  const btnPress = frame >= 70 && frame < 77 ? 0.93 : 1;
  const bounceY = Math.abs(Math.sin(frame * 0.22)) * -14;
  const mPopY = lerp(frame, [0, 16], [620, 430], easeOutBack);
  const cHop = isFollowed && frame < 92 ? Math.sin(((frame - 72) / 20) * Math.PI) * -46 : 0;
  const cSpin = frame >= 72 && frame < 92 ? lerp(frame, [72, 92], [0, 360]) : Math.sin(frame * 0.14) * 5;
  const sqIn = squash(frame, 16, 0.22);
  const sqWin = squash(frame, 92, 0.24);
  const wWave = isFollowed ? Math.sin((frame - 72) * 0.45) * 18 : Math.sin(frame * 0.18) * 10;

  const cursorX = lerp(frame, [30, 68], [840, 650], easeOut);
  const cursorY = lerp(frame, [30, 68], [1140, 912], easeOut);
  const cursorOpacity = frame >= 28 ? lerp(frame, [96, 120], [1, 0]) : 0;
  const cursorScale = frame >= 70 && frame < 77 ? 0.84 : 1;

  const shockR = isFollowed ? lerp(frame, [72, 108], [90, 480], easeOut) : 0;
  const shockOp = isFollowed ? lerp(frame, [72, 108], [0.65, 0]) : 0;
  const logoPop = spr(frame, 4, { damping: 14, stiffness: 190 });
  const mLookX = frame >= 28 && frame < 72 ? lerp(frame, [30, 68], [0.55, 0.18]) : 0;

  return (
    <Background
      variant="studioLight"
      drift={1.0}
      watermark="DEVTRINE"
      codeLabel="FOLLOW · DEVTRINE"
      accentColor={C.cyan}
    >
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={780}>
        {/* Concentric Rings */}
        <ConcentricOrbitRings
          cx={540}
          cy={790}
          radii={[220, 340, 455]}
          color="rgba(12, 192, 223, 0.18)"
          speed={0.28}
        />

        {/* Expanding Shockwave */}
        {shockOp > 0 && (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 18 }}>
            <circle cx={540} cy={880} r={shockR} fill="none" stroke={C.cyan} strokeWidth={3} opacity={shockOp} />
          </svg>
        )}

        {/* Google 4-Color + Devtrine Cyan Micro-Dot Burst */}
        {MICRO_DOTS.map((d, i) => {
          const burst = spr(frame, 72, { damping: 14, stiffness: 150 });
          const dist = burst * d.dist;
          const x = 540 + Math.cos(d.ang) * dist;
          const y = 880 + Math.sin(d.ang) * dist;
          const fade = isFollowed ? lerp(frame, [104, 138], [1, 0]) : 0;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: d.size,
                height: d.size,
                borderRadius: "50%",
                backgroundColor: d.col,
                transform: "translate(-50%, -50%)",
                opacity: fade,
                zIndex: 26,
              }}
            />
          );
        })}

        {/* Hero Animated Devtrine Mascot above Card */}
        <div style={{ position: "relative", zIndex: 28 }}>
          <DevtrineMascot
            x={540}
            y={mPopY + cHop + bounceY}
            size={146 * logoPop}
            expression={frame < 40 ? "salute" : frame < 72 ? "amazed" : "proud"}
            blush
            blink={autoBlink(frame, 14)}
            rotate={cSpin}
            sx={sqIn.sx * sqWin.sx}
            sy={sqIn.sy * sqWin.sy}
            wingL={isFollowed ? -30 + wWave : undefined}
            wingR={isFollowed ? 30 - wWave : -40 + wWave}
            lookX={mLookX}
            lookY={frame >= 28 && frame < 72 ? 0.45 : 0}
            frame={frame}
            shadow
          />
        </div>

        {/* Reference-Video Style Pure-White Profile Follow Card */}
        <FloatingUiCard
          x={540}
          y={765}
          w={590}
          at={10}
          radius={36}
          accentTopBar
          padding="48px 42px"
          zIndex={24}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            {/* Circular Devtrine Logo Avatar with Cyan Ring */}
            <div
              style={{
                width: 128,
                height: 128,
                borderRadius: "50%",
                backgroundColor: "#F8FAFC",
                border: `4px solid ${C.cyan}`,
                boxShadow: `0 16px 36px ${C.cyanGlow}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Img
                src={staticFile("images/devtrine-logo-removebg.png")}
                style={{ width: 88, height: 88, objectFit: "contain" }}
              />
            </div>

            <div
              style={{
                fontFamily: FONT.sans,
                fontWeight: 900,
                fontSize: 42,
                letterSpacing: "-0.035em",
                color: C.inkLight,
              }}
            >
              Devtrine Studio
            </div>

            <div
              style={{
                fontFamily: FONT.mono,
                fontWeight: 600,
                fontSize: 18,
                color: C.mutedLight,
                marginBottom: 14,
              }}
            >
              @devtrinestudio · Tech & Digital
            </div>

            {/* Follow -> Followed Pill Button */}
            <div
              style={{
                backgroundColor: isFollowed ? C.cyan : C.obsidian,
                color: isFollowed ? C.obsidian : "#FFFFFF",
                borderRadius: 999,
                padding: "18px 62px",
                fontFamily: FONT.sans,
                fontWeight: 900,
                fontSize: 30,
                letterSpacing: "-0.02em",
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                transform: `scale(${btnPress})`,
                boxShadow: isFollowed
                  ? `0 18px 40px ${C.cyanGlow}`
                  : "0 16px 34px rgba(15,23,42,0.22)",
              }}
            >
              {isFollowed ? (
                <>
                  <IconCheck size={28} color={C.obsidian} strokeWidth={2.4} />
                  <span>Followed</span>
                </>
              ) : (
                <>
                  <IconUserPlus size={26} color="#FFFFFF" strokeWidth={2} />
                  <span>Follow</span>
                </>
              )}
            </div>
          </div>
        </FloatingUiCard>

        {/* Minimalist Pointer Cursor */}
        {cursorOpacity > 0 && (
          <svg
            width={46}
            height={46}
            viewBox="0 0 24 24"
            style={{
              position: "absolute",
              left: cursorX,
              top: cursorY,
              transform: `translate(-20%, -20%) scale(${cursorScale})`,
              opacity: cursorOpacity,
              pointerEvents: "none",
              zIndex: 45,
              filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.35))",
            }}
          >
            <path
              d="M4 2L20 11L12.5 13.5L10 21L4 2Z"
              fill="#FFFFFF"
              stroke={C.obsidian}
              strokeWidth={1.3}
              strokeLinejoin="round"
            />
          </svg>
        )}

        {/* Mixed-Weight Studio Closing Line */}
        <div
          style={{
            position: "absolute",
            top: 1125,
            left: 84,
            right: 84,
            display: "flex",
            justifyContent: "center",
            zIndex: 24,
          }}
        >
          <InlineHighlightText
            text="Follow Devtrine Studio biar makin paham dunia digital."
            hi={["paham", "dunia", "digital."]}
            hiColor={C.cyanDeep}
            hiBg={C.cyanSoft}
            size={42}
          />
        </div>
      </Camera>

      <Flash at={4} color={C.cyan} max={0.14} />

      <Subtitles
        tone="light"
        accentColor={C.cyanDeep}
        cues={[
          {
            from: 10,
            to: 84,
            text: "Follow Devtrine Studio untuk bahasan teknologi",
            hi: ["Follow", "Devtrine", "Studio", "teknologi"],
          },
          {
            from: 84,
            to: 156,
            text: "yang bikin kita makin paham dunia digital!",
            hi: ["paham", "dunia", "digital!"],
          },
        ]}
      />

      <Sfx name="shimmer" at={6} volume={0.6} duration={36} />
      <Sfx name="meme_click" at={72} volume={0.9} />
      <Sfx name="confetti" at={74} volume={0.78} />
    </Background>
  );
};
