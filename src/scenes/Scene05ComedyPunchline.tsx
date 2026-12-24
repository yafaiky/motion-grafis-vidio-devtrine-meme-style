import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, easeOut, floatY, keys, lerp, shake, squash } from "../lib/anim";
import { IconWrench } from "../components/Icons";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { ChromeDinoIcon, GoogleSearchIcon, GoogleWordmark } from "../components/GoogleKit";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { FloatingUiCard, TiltedTapeBadge } from "../components/StudioMotionKit";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

const QUERY = "kenapa google error?";

export const Scene05ComedyPunchline: React.FC = () => {
  const frame = useCurrentFrame();
  const isErrorCard = frame >= 70;
  const isPunchline = frame >= 104;
  const shk = shake(frame, 104, 12, 8);
  const camScale = keys(frame, [0, 68, 104, 165], [1, 1.025, 1.06, 1.04]);

  const chars = Math.min(QUERY.length, Math.max(0, Math.floor((frame - 10) * 0.45)));
  const cursorX = lerp(frame, [42, 63], [860, 815], easeOut);
  const cursorY = lerp(frame, [42, 63], [740, 560], easeOut);
  const cursorOp = frame >= 40 ? lerp(frame, [72, 88], [1, 0]) : 0;

  const mascotX = keys(frame, [0, 100, 118, 165], [540, 540, 310, 310]);
  const confHop = frame >= 70 && frame < 84 ? Math.sin(((frame - 70) / 14) * Math.PI) * -26 : 0;
  const laughBounce = isPunchline ? Math.abs(Math.sin((frame - 104) * 0.48)) * -20 : 0;
  const sqConf = squash(frame, 84, 0.2);
  const mLookX = frame < 68 ? lerp(frame, [10, 62], [-0.6, 0.6]) : frame < 104 ? 0 : 0.45;
  const mRot = isPunchline
    ? Math.sin((frame - 104) * 0.42) * 10
    : isErrorCard
      ? -9
      : Math.sin(frame * 0.12) * 3;
  const wFlap = isPunchline ? Math.sin((frame - 104) * 0.52) * 18 : 0;

  return (
    <Background
      variant="studioLight"
      drift={1.0}
      watermark="404"
      codeLabel="IRONI · 2026"
      accentColor={C.gYellowDark}
    >
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={700}>
        {/* Google Wordmark */}
        <div
          style={{
            position: "absolute",
            top: 290,
            left: 540,
            transform: "translate(-50%, -50%)",
            zIndex: 20,
          }}
        >
          <GoogleWordmark size={118} />
        </div>

        {/* Clean White Google Search Bar Card */}
        <FloatingUiCard x={540} y={555} w={840} at={4} radius={999} padding="20px 28px" zIndex={22}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <GoogleSearchIcon size={36} />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontWeight: 600,
                  fontSize: 32,
                  color: chars > 0 ? C.inkLight : C.mutedLight,
                }}
              >
                {chars > 0 ? QUERY.slice(0, chars) : "Cari solusi..."}
                {frame < 68 && Math.floor(frame / 10) % 2 === 0 ? "|" : ""}
              </span>
            </div>
            <div
              style={{
                backgroundColor: frame >= 64 && frame < 72 ? C.gBlueLight : C.gBlue,
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 22,
                padding: "12px 26px",
                borderRadius: 999,
              }}
            >
              Cari
            </div>
          </div>
        </FloatingUiCard>

        {/* Pointer Cursor Clicking Search */}
        {cursorOp > 0 && (
          <svg
            width={44}
            height={44}
            viewBox="0 0 24 24"
            style={{
              position: "absolute",
              left: cursorX,
              top: cursorY,
              opacity: cursorOp,
              pointerEvents: "none",
              zIndex: 42,
              filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.3))",
            }}
          >
            <path d="M4 2L20 11L12.5 13.5L10 21L4 2Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth={1.3} strokeLinejoin="round" />
          </svg>
        )}

        {/* Offline Dino Error Card */}
        {isErrorCard && (
          <FloatingUiCard x={540} y={880} w={820} at={70} padding="36px 42px" zIndex={21}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <div style={{ transform: `translateX(${Math.sin(frame * 0.25) * 6}px)` }}>
                <ChromeDinoIcon size={108} color="#475569" />
              </div>
              <div style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 42, color: C.inkLight, letterSpacing: "-0.03em" }}>
                Google juga bingung...
              </div>
              <div
                style={{
                  fontFamily: FONT.mono,
                  fontWeight: 700,
                  fontSize: 18,
                  color: C.gRed,
                  backgroundColor: C.gRedSoft,
                  padding: "8px 20px",
                  borderRadius: 999,
                }}
              >
                ERR_CONNECTION_FAILED
              </div>
            </div>
          </FloatingUiCard>
        )}

        {/* Yellow Tilted Tape Badge Punchline */}
        <TiltedTapeBadge
          text="BUTUH SOLUSI"
          icon={<IconWrench size={22} color={C.obsidian} strokeWidth={2.4} />}
          x={745}
          y={750}
          at={104}
          rotate={8}
          bg={C.gYellow}
          color={C.obsidian}
          size={24}
        />

        {/* Meme Sticker */}
        <MemeSticker
          src="memes/tertawa_terluka.jpg"
          x={805}
          y={1360}
          w={242}
          h={242}
          at={106}
          rotate={-3}
          rounded={18}
        />

        {/* Mascot Laughing */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={mascotX}
            y={1395 + confHop + laughBounce + floatY(frame, 5, 0.14)}
            size={128}
            expression={isPunchline ? "laughing" : isErrorCard ? "confused" : "happy"}
            tears={isPunchline ? 0.9 : 0}
            blink={autoBlink(frame, 14)}
            rotate={mRot}
            sx={sqConf.sx}
            sy={sqConf.sy}
            wingL={isPunchline ? -24 + wFlap : undefined}
            wingR={isPunchline ? 24 - wFlap : undefined}
            lookX={mLookX}
            lookY={isPunchline ? -0.15 : -0.35}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Flash at={104} color={C.gYellow} max={0.18} />

      <Subtitles
        tone="light"
        accentColor={C.gBlue}
        cues={[
          { from: 12, to: 99, text: "Bayangin, mau cari solusi di Google,", hi: ["solusi", "Google,"] },
          { from: 104, to: 160, text: "eh Google-nya sendiri yang butuh solusi!", hi: ["Google-nya", "butuh", "solusi!"] },
        ]}
      />

      <Sfx name="typing" at={12} volume={0.72} duration={48} />
      <Sfx name="meme_click" at={66} volume={0.85} />
      <Sfx name="funny_fail" at={72} volume={0.78} />
      <Sfx name="meme_haha" at={106} volume={0.88} duration={42} />
    </Background>
  );
};
