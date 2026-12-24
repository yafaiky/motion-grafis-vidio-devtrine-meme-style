import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, easeOutBack, floatY, keys, lerp, shake, spr, squash } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { EditorialPill } from "../components/Explainers";
import {
  GmailIcon,
  GoogleDocsIcon,
  GoogleDriveIcon,
  GoogleGIcon,
  GoogleSearchIcon,
} from "../components/GoogleKit";
import { KineticText } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import {
  ConcentricOrbitRings,
  FloatingUiCard,
  ShatterExplosion,
  TactileIconPill,
} from "../components/StudioMotionKit";
import { Subtitles } from "../components/Subtitles";
import { Flash, Glitch } from "../components/Transition";

const ACTIVITIES = [
  { label: "Cari tugas kuliah", meta: "Google Search", at: 24, Icon: GoogleSearchIcon },
  { label: "Buka Gmail masuk", meta: "Gmail", at: 64, Icon: GmailIcon },
  { label: "Ngerjain dokumen", meta: "Google Docs", at: 100, Icon: GoogleDocsIcon },
];

export const Scene01HookError: React.FC = () => {
  const frame = useCurrentFrame();
  const isError = frame >= 146;

  const shk = shake(frame, 146, 16, 12);
  const camScale = keys(frame, [0, 30, 142, 150, 229], [1, 1.02, 1.01, 1.06, 1.035]);
  const mascotX = keys(frame, [0, 146, 164, 229], [540, 540, 300, 300]);
  const jumpUp = lerp(frame, [0, 18], [1680, 1410], easeOutBack);
  const flipRot =
    frame < 18
      ? lerp(frame, [0, 18], [360, 0])
      : isError
        ? Math.sin((frame - 146) * 0.45) * 9
        : Math.sin(frame * 0.14) * 5;
  const landSq = squash(frame, 18, 0.24);
  const errSq = squash(frame, 166, 0.22);
  const mSx = landSq.sx * errSq.sx;
  const mSy = landSq.sy * errSq.sy;

  const hopAt = (at: number, amp = 20, dur = 14) =>
    frame >= at && frame < at + dur ? Math.sin(((frame - at) / dur) * Math.PI) * -amp : 0;
  const hop = hopAt(24) + hopAt(64) + hopAt(100) + hopAt(146, 44, 20);

  const lookX =
    frame < 24
      ? 0
      : frame < 64
        ? -0.55
        : frame < 100
          ? 0.55
          : frame < 146
            ? 0.45
            : 0.45;
  const wingFlap = isError ? Math.sin((frame - 146) * 0.55) * 18 : Math.sin(frame * 0.35) * 14;
  const wingL = isError ? -38 + wingFlap : -18 + wingFlap;
  const wingR = isError ? 38 - wingFlap : 18 - wingFlap;

  return (
    <Background
      variant="studioLight"
      drift={1.0}
      watermark={isError ? "503" : "GOOGLE"}
      codeLabel={isError ? "ALERT · HTTP 503" : "SENIN · DES 2026"}
      accentColor={isError ? C.gRed : C.gBlue}
    >
      <Glitch start={146} duration={12}>
        <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={680}>
          {/* Orbit Rings */}
          <ConcentricOrbitRings
            cx={540}
            cy={600}
            radii={[148, 250, 355]}
            color={isError ? "rgba(234, 67, 53, 0.24)" : "rgba(66, 133, 244, 0.14)"}
            speed={isError ? 0.1 : 0.35}
          />

          {/* Top Title */}
          <div
            style={{
              position: "absolute",
              top: 128,
              left: 68,
              right: 68,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              zIndex: 24,
            }}
          >
            {!isError ? (
              <>
                <KineticText
                  text="Bayangin lagi santai..."
                  start={2}
                  stagger={3}
                  size={44}
                  baseWeight={500}
                  color={C.mutedLight}
                  variant="rise"
                  letterSpacing={-0.025}
                />
                <KineticText
                  text="pakai layanan Google"
                  start={8}
                  stagger={3}
                  size={66}
                  baseWeight={800}
                  color={C.inkLight}
                  highlight={["Google"]}
                  highlightColor={C.gBlue}
                  variant="rise"
                  letterSpacing={-0.04}
                />
              </>
            ) : (
              <>
                <KineticText
                  text="TIBA-TIBA..."
                  start={146}
                  stagger={2}
                  size={44}
                  baseWeight={800}
                  color={C.gRed}
                  variant="slam"
                  letterSpacing={0.04}
                />
                <KineticText
                  text="SEMUA ERROR!"
                  start={149}
                  stagger={3}
                  size={96}
                  baseWeight={900}
                  color={C.inkLight}
                  highlight={["ERROR!"]}
                  highlightColor={C.gRed}
                  variant="slam"
                  letterSpacing={-0.05}
                />
              </>
            )}
          </div>

          {/* Central & Orbiting Tactile Google Service Pills */}
          <TactileIconPill
            x={540}
            y={600}
            size={186}
            at={2}
            status={isError ? "error" : "none"}
            statusAt={148}
            ringColor={isError ? C.gRed : undefined}
            floatAmp={isError ? 2 : 6}
            zIndex={22}
          >
            <GoogleGIcon size={96} />
          </TactileIconPill>

          <TactileIconPill
            x={290}
            y={475}
            size={112}
            at={6}
            opacity={isError ? 1 : lerp(frame, [6, 30], [0.55, 1])}
            status={isError ? "error" : "none"}
            statusAt={151}
            floatPhase={0.8}
            zIndex={19}
          >
            <GoogleSearchIcon size={58} />
          </TactileIconPill>

          <TactileIconPill
            x={790}
            y={475}
            size={112}
            at={10}
            opacity={isError ? 1 : lerp(frame, [10, 62], [0.55, 1])}
            status={isError ? "error" : "none"}
            statusAt={153}
            floatPhase={1.9}
            zIndex={19}
          >
            <GmailIcon size={58} />
          </TactileIconPill>

          <TactileIconPill
            x={275}
            y={715}
            size={106}
            at={14}
            opacity={isError ? 1 : lerp(frame, [14, 78], [0.55, 1])}
            status={isError ? "error" : "none"}
            statusAt={155}
            floatPhase={2.8}
            zIndex={18}
          >
            <GoogleDriveIcon size={54} />
          </TactileIconPill>

          <TactileIconPill
            x={805}
            y={715}
            size={106}
            at={18}
            opacity={isError ? 1 : lerp(frame, [18, 98], [0.55, 1])}
            status={isError ? "error" : "none"}
            statusAt={157}
            floatPhase={3.6}
            zIndex={18}
          >
            <GoogleDocsIcon size={54} />
          </TactileIconPill>

          {/* Activity Checklist Card (pre-error) */}
          {!isError && (
            <FloatingUiCard x={540} y={1020} w={840} at={12} accentTopBar padding="28px 34px" zIndex={21}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 18,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.sans,
                    fontWeight: 800,
                    fontSize: 28,
                    letterSpacing: "-0.025em",
                    color: C.inkLight,
                  }}
                >
                  Aktivitas Hari Ini
                </span>
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontWeight: 700,
                    fontSize: 15,
                    letterSpacing: "0.08em",
                    color: C.gGreen,
                    backgroundColor: C.gGreenSoft,
                    padding: "6px 14px",
                    borderRadius: 999,
                  }}
                >
                  ONLINE
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {ACTIVITIES.map((item) => {
                  const done = frame >= item.at;
                  const p = spr(frame, item.at, { damping: 14, stiffness: 220 });
                  const Icon = item.Icon;
                  return (
                    <div
                      key={item.label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        backgroundColor: done ? "#F8FAFC" : "#FFFFFF",
                        border: `1px solid ${done ? "rgba(66,133,244,0.2)" : "rgba(15,23,42,0.06)"}`,
                        borderRadius: 16,
                        padding: "14px 20px",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <Icon size={34} />
                        <div style={{ display: "flex", flexDirection: "column" }}>
                          <span
                            style={{
                              fontFamily: FONT.sans,
                              fontWeight: 700,
                              fontSize: 26,
                              color: C.inkLight,
                            }}
                          >
                            {item.label}
                          </span>
                          <span
                            style={{
                              fontFamily: FONT.mono,
                              fontWeight: 600,
                              fontSize: 14,
                              color: C.mutedLight,
                            }}
                          >
                            {item.meta}
                          </span>
                        </div>
                      </div>
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: "50%",
                          backgroundColor: done ? C.gGreen : "#E2E8F0",
                          color: "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 900,
                          fontSize: 18,
                          transform: `scale(${done ? p.toFixed(3) : 1})`,
                        }}
                      >
                        {done ? "✓" : ""}
                      </div>
                    </div>
                  );
                })}
              </div>
            </FloatingUiCard>
          )}

          {/* Shatter Explosion of the Activity Card on Error */}
          <ShatterExplosion cx={540} cy={1020} at={146} count={10} duration={28} zIndex={26} />

          {/* Error Status Pill after Shatter */}
          {isError && (
            <EditorialPill
              text="HTTP 503 · SERVICE UNAVAILABLE"
              at={150}
              x={540}
              y={1015}
              style={{
                backgroundColor: C.gRed,
                color: "#FFFFFF",
                boxShadow: "0 20px 44px rgba(234, 67, 53, 0.36)",
                fontFamily: FONT.mono,
                fontSize: 22,
                padding: "18px 38px",
                zIndex: 38,
              }}
            />
          )}

          {/* Shocked Pikachu Meme */}
          <MemeSticker
            src="memes/shocked_pikachu.jpg"
            x={820}
            y={1360}
            w={240}
            h={240}
            at={166}
            rotate={3}
            backdropCircle
          />

          {/* Devtrine Mascot Host */}
          <div style={{ position: "relative", zIndex: 30 }}>
            <DevtrineMascot
              x={mascotX}
              y={jumpUp + hop + floatY(frame, 6, 0.12)}
              size={128}
              expression={isError ? "panic" : frame >= 24 && frame < 146 ? "amazed" : "happy"}
              blink={autoBlink(frame, 10)}
              rotate={flipRot}
              sx={mSx}
              sy={mSy}
              wingL={wingL}
              wingR={wingR}
              lookX={lookX}
              lookY={isError ? -0.2 : -0.32}
              sweat={isError ? 0.95 : 0}
              angerVein={isError}
              frame={frame}
              shadow={frame >= 18}
            />
          </div>
        </Camera>
      </Glitch>

      <Flash at={146} color={C.gRed} max={0.24} duration={10} />

      <Subtitles
        tone="light"
        accentColor={isError ? C.gRed : C.gBlue}
        cues={[
          { from: 2, to: 64, text: "Bayangin, lagi mau cari tugas,", hi: ["cari", "tugas,"] },
          { from: 64, to: 140, text: "buka Gmail, atau ngerjain dokumen...", hi: ["Gmail,", "dokumen..."] },
          { from: 147, to: 223, text: "tiba-tiba SEMUA GOOGLE ERROR!", hi: ["SEMUA", "GOOGLE", "ERROR!"] },
        ]}
      />

      <Sfx name="pop" at={6} volume={0.75} />
      <Sfx name="pop" at={24} volume={0.72} />
      <Sfx name="pop" at={64} volume={0.72} />
      <Sfx name="pop" at={100} volume={0.72} />
      <Sfx name="glitch" at={146} volume={0.85} />
      <Sfx name="error_buzzer" at={147} volume={0.82} />
      <Sfx name="vine_boom" at={149} volume={0.78} />
    </Background>
  );
};
