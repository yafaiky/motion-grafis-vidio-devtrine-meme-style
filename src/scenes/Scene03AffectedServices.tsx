import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, easeOutBack, floatY, keys, lerp, shake, spr, squash } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { EditorialPill } from "../components/Explainers";
import {
  GeminiIcon,
  GmailIcon,
  GoogleDriveIcon,
  GoogleGIcon,
  GoogleSearchIcon,
} from "../components/GoogleKit";
import { Header } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import {
  ConcentricOrbitRings,
  FloatingUiCard,
  TactileIconPill,
} from "../components/StudioMotionKit";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

const SERVICES = [
  { name: "Google Search", desc: "Pencarian Web", x: 255, y: 495, at: 12, Icon: GoogleSearchIcon },
  { name: "Gmail", desc: "Email & Notifikasi", x: 825, y: 495, at: 54, Icon: GmailIcon },
  { name: "Google Drive", desc: "Cloud Storage", x: 255, y: 690, at: 84, Icon: GoogleDriveIcon },
  { name: "Gemini", desc: "AI Assistant", x: 825, y: 690, at: 114, Icon: GeminiIcon },
];

export const Scene03AffectedServices: React.FC = () => {
  const frame = useCurrentFrame();
  const shk = shake(frame, 158, 9, 8);
  const camScale = keys(frame, [0, 80, 158, 204], [1, 1.02, 1.045, 1.03]);
  const mJump = lerp(frame, [0, 14], [1660, 1415], easeOutBack);
  const sq1 = squash(frame, 14, 0.2);
  const sq2 = squash(frame, 174, 0.22);
  const mHop = frame >= 158 && frame < 174 ? Math.sin(((frame - 158) / 16) * Math.PI) * -32 : 0;
  const mLookX =
    frame < 54 ? -0.65 : frame < 84 ? 0.65 : frame < 114 ? -0.65 : frame < 158 ? 0.65 : 0;
  const mLookY = frame < 84 ? -0.5 : frame < 158 ? -0.25 : -0.15;
  const mRot =
    frame < 54
      ? -7
      : frame < 84
        ? 7
        : frame < 114
          ? -6
          : frame < 158
            ? 6
            : Math.sin(frame * 0.35) * 11;
  const mExpr = frame < 54 ? "curious" : frame < 114 ? "confused" : frame < 158 ? "shocked" : "dizzy";

  return (
    <Background
      variant="studioLight"
      drift={1.0}
      watermark="DOWN"
      codeLabel="LAYANAN · TERDAMPAK"
      accentColor={C.gRed}
    >
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={720}>
        <Header
          tone="light"
          kicker="LAYANAN TERDAMPAK"
          title="Bukan Cuma Search"
          highlight={["Search"]}
        />

        {/* Orbit Stage */}
        <ConcentricOrbitRings
          cx={540}
          cy={590}
          radii={[142, 248, 345]}
          color="rgba(234, 67, 53, 0.16)"
          speed={0.25}
        />

        <TactileIconPill
          x={540}
          y={590}
          size={162}
          at={4}
          status={frame >= 158 ? "error" : "none"}
          statusAt={158}
          ringColor={frame >= 158 ? C.gRed : "rgba(234,67,53,0.28)"}
          zIndex={22}
        >
          <GoogleGIcon size={84} />
        </TactileIconPill>

        {SERVICES.map((svc, idx) => {
          const Icon = svc.Icon;
          return (
            <TactileIconPill
              key={svc.name}
              x={svc.x}
              y={svc.y}
              size={112}
              at={svc.at}
              status="error"
              statusAt={svc.at + 8}
              floatPhase={idx * 1.1}
              label={svc.name}
              zIndex={21}
            >
              <Icon size={58} />
            </TactileIconPill>
          );
        })}

        {/* Status Checklist Card */}
        <FloatingUiCard x={540} y={1025} w={870} at={8} accentTopBar padding="24px 32px" zIndex={20}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {SERVICES.map((svc) => {
              const hit = frame >= svc.at + 6;
              const p = spr(frame, svc.at, { damping: 14, stiffness: 220 });
              const Icon = svc.Icon;
              return (
                <div
                  key={svc.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: hit ? "rgba(234, 67, 53, 0.06)" : "#F8FAFC",
                    border: `1px solid ${hit ? "rgba(234, 67, 53, 0.25)" : "rgba(15,23,42,0.06)"}`,
                    borderRadius: 16,
                    padding: "12px 20px",
                    opacity: frame >= svc.at ? Math.min(1, p * 1.4) : 0.78,
                    transform: frame >= svc.at ? `translateX(${Math.round((1 - p) * 24)}px)` : undefined,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <Icon size={34} />
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontFamily: FONT.sans, fontWeight: 800, fontSize: 25, color: C.inkLight }}>
                        {svc.name}
                      </span>
                      <span style={{ fontFamily: FONT.mono, fontWeight: 600, fontSize: 13, color: C.mutedLight }}>
                        {svc.desc}
                      </span>
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: FONT.mono,
                      fontWeight: 800,
                      fontSize: 15,
                      letterSpacing: "0.08em",
                      color: hit ? "#FFFFFF" : "#475569",
                      backgroundColor: hit ? C.gRed : "#E2E8F0",
                      padding: "7px 16px",
                      borderRadius: 999,
                    }}
                  >
                    {hit ? "TERDAMPAK" : "CHECKING"}
                  </span>
                </div>
              );
            })}
          </div>
        </FloatingUiCard>

        {/* Bottom Verdict Pill */}
        <EditorialPill
          text="4 LAYANAN UTAMA DOWN"
          at={158}
          x={540}
          y={1255}
          style={{
            backgroundColor: C.gRed,
            color: "#FFFFFF",
            fontFamily: FONT.mono,
            fontSize: 20,
            boxShadow: "0 18px 36px rgba(234,67,53,0.34)",
          }}
        />

        {/* Expressive Devtrine Mascot */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={540}
            y={mJump + mHop + floatY(frame, 5, 0.13)}
            size={122}
            expression={mExpr}
            blink={autoBlink(frame, 12)}
            rotate={mRot}
            sx={sq1.sx * sq2.sx}
            sy={sq1.sy * sq2.sy}
            lookX={mLookX}
            lookY={mLookY}
            wingL={frame >= 158 ? -20 + Math.sin(frame * 0.45) * 18 : undefined}
            wingR={frame >= 158 ? 20 - Math.sin(frame * 0.45) * 18 : undefined}
            sweat={frame >= 158 ? 0.65 : 0}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Flash at={158} color={C.gRed} max={0.14} />

      <Subtitles
        tone="light"
        accentColor="#C5221F"
        cues={[
          { from: 9, to: 76, text: "Bukan cuma Google Search, tapi Gmail,", hi: ["Google", "Search,", "Gmail,"] },
          { from: 76, to: 152, text: "Google Drive, bahkan Gemini", hi: ["Google", "Drive,", "Gemini"] },
          { from: 158, to: 198, text: "juga ikut terdampak!", hi: ["terdampak!"] },
        ]}
      />

      <Sfx name="pop" at={12} volume={0.78} />
      <Sfx name="pop" at={54} volume={0.78} />
      <Sfx name="pop" at={84} volume={0.78} />
      <Sfx name="pop" at={114} volume={0.78} />
      <Sfx name="error_buzzer" at={158} volume={0.78} />
    </Background>
  );
};
