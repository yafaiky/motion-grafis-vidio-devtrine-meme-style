import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, easeOut, floatY, keys, lerp, squash } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import {
  GeminiIcon,
  GmailIcon,
  GoogleDriveIcon,
  GoogleSearchIcon,
} from "../components/GoogleKit";
import { Header } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import { FloatingUiCard, TactileIconPill } from "../components/StudioMotionKit";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

const MILESTONES = [
  { time: "15:30", label: "Gangguan", color: C.gRed, pos: 0 },
  { time: "16:26", label: "1.098 Peak", color: C.gRed, pos: 33 },
  { time: "17:20", label: "Mulai Pulih", color: C.gYellowDark, pos: 67 },
  { time: "18:00", label: "Normal", color: C.gGreen, pos: 100 },
];

const RECOVER_SERVICES = [
  { name: "Search", x: 195, Icon: GoogleSearchIcon, at: 120 },
  { name: "Gmail", x: 425, Icon: GmailIcon, at: 145 },
  { name: "Drive", x: 655, Icon: GoogleDriveIcon, at: 170 },
  { name: "Gemini", x: 885, Icon: GeminiIcon, at: 195 },
];

export const Scene08RecoveryTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const isNormal = frame >= 185;
  const camScale = keys(frame, [0, 120, 185, 325], [1, 1.02, 1.045, 1.03]);

  const progressPct =
    frame < 185
      ? lerp(frame, [14, 150], [34, 68], easeOut)
      : lerp(frame, [185, 212], [68, 100], easeOut);

  const hopAt = (at: number, amp = 20, dur = 14) =>
    frame >= at && frame < at + dur ? Math.sin(((frame - at) / dur) * Math.PI) * -amp : 0;
  const hop = hopAt(120) + hopAt(145) + hopAt(170) + (isNormal && frame < 205 ? Math.sin(((frame - 185) / 20) * Math.PI) * -48 : 0);
  const vSpin = frame >= 185 && frame < 205 ? lerp(frame, [185, 205], [0, 360]) : Math.sin(frame * 0.14) * 5;
  const sqWin = squash(frame, 205, 0.24);
  const mLookX = isNormal ? 0 : lerp(frame, [14, 185], [-0.55, 0.55]);
  const wJoy = isNormal ? Math.sin((frame - 185) * 0.42) * 16 : 0;

  return (
    <Background
      variant="studioGreen"
      drift={1.0}
      watermark="18:00"
      codeLabel="STATUS · PEMULIHAN"
      accentColor={C.gGreen}
    >
      <Camera scale={camScale} focusX={540} focusY={720}>
        <Header
          tone="light"
          kicker="PEMULIHAN LAYANAN"
          title="Kembali Normal"
          highlight={["Normal"]}
        />

        {/* Recovery Progress Card */}
        <FloatingUiCard x={540} y={615} w={900} at={6} padding="36px 44px" zIndex={20}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 34 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 32, color: C.inkLight }}>
                Timeline Pemulihan
              </span>
              <span style={{ fontFamily: FONT.mono, fontWeight: 600, fontSize: 15, color: C.mutedLight }}>
                SENIN, 21 DESEMBER 2026
              </span>
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                backgroundColor: isNormal ? C.gGreenSoft : C.gYellowSoft,
                color: isNormal ? C.gGreen : C.gYellowDark,
                padding: "10px 20px",
                borderRadius: 999,
                fontFamily: FONT.mono,
                fontWeight: 800,
                fontSize: 15,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  backgroundColor: isNormal ? C.gGreen : C.gYellowDark,
                }}
              />
              {isNormal ? "ALL NORMAL · 18:00" : "PEMULIHAN · 17:20"}
            </div>
          </div>

          {/* Horizontal Timeline Bar */}
          <div style={{ position: "relative", width: "100%", height: 14, borderRadius: 999, backgroundColor: "#E2E8F0" }}>
            <div
              style={{
                width: `${progressPct}%`,
                height: "100%",
                borderRadius: 999,
                background: isNormal
                  ? `linear-gradient(90deg, ${C.gRed}, ${C.gYellow}, ${C.gGreen})`
                  : `linear-gradient(90deg, ${C.gRed}, ${C.gYellow})`,
              }}
            />

            {MILESTONES.map((m) => {
              const reached = progressPct >= m.pos - 1;
              return (
                <div
                  key={m.time}
                  style={{
                    position: "absolute",
                    left: `${m.pos}%`,
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: reached ? 28 : 20,
                    height: reached ? 28 : 20,
                    borderRadius: "50%",
                    backgroundColor: reached ? m.color : "#CBD5E1",
                    border: "4px solid #FFFFFF",
                    boxShadow: reached ? `0 6px 16px ${m.color}55` : undefined,
                  }}
                />
              );
            })}
          </div>

          {/* Milestone Labels */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28 }}>
            {MILESTONES.map((m) => {
              const reached = progressPct >= m.pos - 1;
              return (
                <div key={m.time} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <span
                    style={{
                      fontFamily: FONT.sans,
                      fontWeight: 900,
                      fontSize: 28,
                      color: reached ? m.color : C.mutedLight,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {m.time}
                  </span>
                  <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, color: C.mutedLight }}>
                    {m.label}
                  </span>
                </div>
              );
            })}
          </div>
        </FloatingUiCard>

        {/* 4 Service Pills Flipping Red -> Green */}
        {RECOVER_SERVICES.map((svc, idx) => {
          const recovered = frame >= svc.at;
          const Icon = svc.Icon;
          return (
            <TactileIconPill
              key={svc.name}
              x={svc.x}
              y={1000}
              size={122}
              at={18 + idx * 5}
              status={recovered ? "ok" : "error"}
              statusAt={recovered ? svc.at : 18 + idx * 5}
              ringColor={recovered ? C.gGreen : "rgba(234,67,53,0.28)"}
              label={svc.name}
              labelColor={recovered ? C.gGreen : C.inkLight}
              floatPhase={idx * 0.9}
              zIndex={22}
            >
              <Icon size={62} />
            </TactileIconPill>
          );
        })}

        {/* Happy Mascot */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={540}
            y={1405 + hop + floatY(frame, 6, 0.14)}
            size={128}
            expression={isNormal ? "proud" : "curious"}
            blush={isNormal}
            blink={autoBlink(frame, 14)}
            rotate={vSpin}
            sx={sqWin.sx}
            sy={sqWin.sy}
            wingL={isNormal ? -28 + wJoy : undefined}
            wingR={isNormal ? 28 - wJoy : undefined}
            lookX={mLookX}
            lookY={isNormal ? -0.15 : -0.35}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Flash at={185} color={C.gGreen} max={0.18} />

      <Subtitles
        tone="light"
        accentColor={C.gGreen}
        cues={[
          {
            from: 12,
            to: 170,
            text: "Kabar baiknya, sekitar pukul 17.20 WIB layanan mulai pulih,",
            hi: ["17.20", "WIB", "mulai", "pulih,"],
          },
          {
            from: 182,
            to: 316,
            text: "dan sekitar pukul 18.00 WIB dilaporkan kembali normal.",
            hi: ["18.00", "WIB", "kembali", "normal."],
          },
        ]}
      />

      <Sfx name="shimmer" at={14} volume={0.62} duration={36} />
      <Sfx name="confirm" at={44} volume={0.78} />
      <Sfx name="pop" at={120} volume={0.75} />
      <Sfx name="pop" at={145} volume={0.75} />
      <Sfx name="pop" at={170} volume={0.75} />
      <Sfx name="level_up" at={186} volume={0.85} />
    </Background>
  );
};
