import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT, W } from "../theme";
import { autoBlink, floatY, keys, lerp, shake, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { EditorialPill, FlowPacket, ProjectShowcase } from "../components/Explainers";
import { IconCrown } from "../components/Icons";
import { Header } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

const AGENTS = [
  { name: "Claude Code", icon: "image-vidio/github2026/claude.svg", x: 220, at: 142 },
  { name: "Codex", icon: "image-vidio/github2026/openai.png", x: 540, at: 184 },
  { name: "Gemini CLI", icon: "image-vidio/github2026/gemini.svg", x: 860, at: 206 },
];

export const Scene03Repo5CcSwitch: React.FC = () => {
  const frame = useCurrentFrame();
  const isUnified = frame >= 248;
  const isPunchline = frame >= 340;

  const shk = shake(frame, 30, 8, 8);
  const camScale = keys(frame, [0, 56, 142, 248, 340, 456], [1, 1.025, 1.045, 1.02, 1.045, 1.02]);

  const activeTabIdx = isUnified ? -1 : frame >= 206 ? 2 : frame >= 184 ? 1 : 0;
  const indicatorLeft = isUnified
    ? 8
    : activeTabIdx === 0
      ? 8
      : activeTabIdx === 1
        ? 294
        : 580;
  const indicatorWidth = isUnified ? 864 : 284;

  const hubTop = 855;
  const agentY = 1120;
  const mascotX = keys(frame, [0, 332, 350, 456], [540, 540, 315, 315]);
  const laughBounce = isPunchline ? Math.abs(Math.sin((frame - 340) * 0.42)) * -14 : 0;

  return (
    <Background variant="editorialDark" drift={1.0} watermark="05" codeLabel="REPO #05 · HUB">
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={720}>
        <Header
          tone="dark"
          kicker="REPO 05 · farion1231/cc-switch"
          title="Nomor 5: CC Switch"
          highlight={["CC", "Switch"]}
        />

        {/* Upper Hero: Square Real CC Switch App UI Screenshot (borderRadius: 0) */}
        <ProjectShowcase
          src="image-vidio/github2026/projects/cc-switch-ui.png"
          x={540}
          y={555}
          w={910}
          h={450}
          at={10}
          dark
        />

        {/* Animated Unified Switch Hub Bar */}
        <div
          style={{
            position: "absolute",
            left: 100,
            top: hubTop,
            width: 880,
            height: 72,
            backgroundColor: C.obsidianSoft,
            borderRadius: 999,
            border: `1px solid ${isUnified ? C.cyan : "rgba(255,255,255,0.16)"}`,
            boxShadow: isUnified ? `0 18px 44px ${C.cyanGlow}` : "0 18px 44px rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 16px",
            zIndex: 20,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: indicatorLeft,
              top: 6,
              width: indicatorWidth,
              height: 58,
              borderRadius: 999,
              backgroundColor: C.cyan,
              opacity: isUnified ? 0.24 : 0.92,
            }}
          />
          {AGENTS.map((a, idx) => {
            const isActive = isUnified || idx === activeTabIdx;
            return (
              <div
                key={a.name}
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  position: "relative",
                  zIndex: 2,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontWeight: 800,
                    fontSize: 19,
                    letterSpacing: "0.06em",
                    color: isUnified ? C.cyanLight : isActive ? C.obsidian : C.mutedDark,
                  }}
                >
                  {isUnified ? `✓ ${a.name.toUpperCase()}` : a.name.toUpperCase()}
                </span>
              </div>
            );
          })}
        </div>

        {/* 1px Curved Hairline Connectors + Live Cyan FlowPacket Pulses */}
        <svg width={W} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 12 }}>
          {AGENTS.map((a) => {
            const p = lerp(frame, [60, 96], [0, 1]);
            return (
              <path
                key={a.name}
                d={`M 540,${hubTop + 72} Q ${(540 + a.x) / 2},${(hubTop + 72 + agentY - 64) / 2} ${a.x},${agentY - 64}`}
                fill="none"
                stroke={isUnified ? C.cyan : "rgba(255,255,255,0.18)"}
                strokeWidth={1.2}
                opacity={p}
              />
            );
          })}
        </svg>

        {!isPunchline &&
          AGENTS.map((a) => (
            <FlowPacket
              key={`pkt-${a.name}`}
              x1={540}
              y1={hubTop + 72}
              x2={a.x}
              y2={agentY - 64}
              cx={(540 + a.x) / 2}
              cy={(hubTop + 72 + agentY - 64) / 2}
              at={a.at}
              count={isUnified ? 3 : 2}
              speed={isUnified ? 0.036 : 0.024}
              color={C.cyanLight}
            />
          ))}

        {/* 3 Large Agent Medallions with Live Toggle Switches */}
        {!isPunchline &&
          AGENTS.map((a, idx) => {
            if (frame < a.at) return null;
            const p = spr(frame, a.at, { damping: 14, stiffness: 220 });
            const toggleOn = isUnified || frame >= a.at + 10;
            const knobX = isUnified ? 28 : toggleOn ? 24 : 4;
            const fy = floatY(frame, 5, 0.075, idx * 1.3);

            return (
              <div
                key={a.name}
                style={{
                  position: "absolute",
                  left: a.x,
                  top: agentY + fy,
                  transform: `translate(-50%, -50%) scale(${p.toFixed(4)})`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  zIndex: 18,
                }}
              >
                <div
                  style={{
                    width: 122,
                    height: 122,
                    borderRadius: "50%",
                    backgroundColor: C.paperLight,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: isUnified
                      ? `0 20px 44px ${C.cyanGlow}`
                      : "0 18px 40px rgba(0, 0, 0, 0.45)",
                  }}
                >
                  <Img src={staticFile(a.icon)} style={{ width: 60, height: 60, objectFit: "contain" }} />
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 52,
                      height: 26,
                      borderRadius: 999,
                      backgroundColor: isUnified ? C.cyan : "rgba(255,255,255,0.18)",
                      position: "relative",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: knobX,
                        top: 3,
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        backgroundColor: isUnified ? C.obsidian : C.white,
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontFamily: FONT.mono,
                      fontWeight: 700,
                      fontSize: 16,
                      letterSpacing: "0.06em",
                      color: isUnified ? C.cyanLight : C.inkDark,
                    }}
                  >
                    {a.name}
                  </span>
                </div>
              </div>
            );
          })}

        {/* Punchline Stacked Capsules + Full-Color Cutout (f >= 340) */}
        {isPunchline && (
          <>
            <EditorialPill text="3 ASISTEN AI" dark={false} at={340} x={355} y={1075} />
            <EditorialPill
              text="ADMIN TETAP MANUSIA"
              accent
              icon={<IconCrown size={26} color={C.obsidian} />}
              at={352}
              x={355}
              y={1175}
            />
            <MemeSticker
              src="memes/admin.jpg"
              x={845}
              y={1350}
              w={350}
              h={350}
              at={342}
              rotate={3}
              backdropCircle
            />
          </>
        )}

        {/* Expressive Devtrine Mascot Host */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={mascotX}
            y={1420 + laughBounce + floatY(frame, 5, 0.14)}
            size={122}
            expression={!isUnified ? "curious" : !isPunchline ? "happy" : "laughing"}
            blush={isUnified && !isPunchline}
            blink={autoBlink(frame, 10)}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Flash at={30} color={C.cyan} max={0.14} />

      <Subtitles
        tone="dark"
        cues={[
          { from: 6, to: 54, text: "Nomor 5, CC Switch!", hi: ["5,", "CC", "Switch!"] },
          {
            from: 63,
            to: 178,
            text: "Tool ini membantu mengelola berbagai AI coding agent seperti Claude Code,",
            hi: ["AI", "coding", "agent", "Claude", "Code,"],
          },
          { from: 184, to: 238, text: "Codex, dan Gemini CLI.", hi: ["Codex,", "Gemini", "CLI."] },
          {
            from: 248,
            to: 322,
            text: "Jadi, nggak perlu ribet mengatur semuanya satu per satu.",
            hi: ["nggak", "perlu", "ribet"],
          },
          { from: 340, to: 382, text: "Punya banyak asisten,", hi: ["banyak", "asisten,"] },
          {
            from: 384,
            to: 450,
            text: "yang jadi admin tetap manusia! hahaha",
            hi: ["admin", "tetap", "manusia!"],
          },
        ]}
      />

      <Sfx name="whoosh" at={6} volume={0.75} />
      <Sfx name="impact" at={30} volume={0.85} />
      <Sfx name="pop" at={142} volume={0.85} />
      <Sfx name="pop" at={184} volume={0.85} />
      <Sfx name="pop" at={206} volume={0.85} />
      <Sfx name="confirm" at={250} volume={0.85} />
      <Sfx name="rimshot" at={385} volume={0.85} />
    </Background>
  );
};
