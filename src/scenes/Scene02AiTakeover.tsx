import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, floatY, keys, lerp, shake } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { EditorialStrip } from "../components/Explainers";
import { KineticText } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

const CODE_LINES = [
  "const pipeline = await initRepo(2026);",
  "const model = await agent.load('autonomous');",
  "while (coding) { ai.assist(workflow); }",
  "// trend: 99% AI-native dev tools",
];

const AI_BARS = [92, 78, 96, 84];

export const Scene02AiTakeover: React.FC = () => {
  const frame = useCurrentFrame();
  const isTakeover = frame >= 76;
  const isLaugh = frame >= 145;

  const shk = shake(frame, 76, 12, 10);
  const camScale = keys(frame, [0, 72, 82, 145, 203], [1, 1.025, 1.06, 1.03, 1.05]);
  const pct = isTakeover ? Math.round(lerp(frame, [76, 134], [28, 99])) : Math.round(lerp(frame, [8, 70], [0, 28]));

  const scanY = lerp(frame, [6, 72], [0, 420]);
  const radius = 112;
  const circ = 2 * Math.PI * radius;
  const arcOffset = circ * (1 - pct / 100);
  const mascotX = keys(frame, [0, 140, 155, 203], [540, 540, 310, 310]);
  const laughBounce = isLaugh ? Math.abs(Math.sin((frame - 145) * 0.45)) * -16 : 0;

  return (
    <Background variant="editorialLight" drift={1.1} watermark="?" codeLabel="TREND · 2026">
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={780}>
        {/* Phase 1 (f < 76): Big Setup Headline + Square Scanning Code Block */}
        {!isTakeover && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
              paddingTop: 170,
              gap: 40,
              zIndex: 14,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <KineticText
                text="Satu hal yang"
                start={6}
                stagger={3}
                size={76}
                baseWeight={400}
                color={C.inkLight}
                variant="rise"
              />
              <KineticText
                text="jelas..."
                start={16}
                stagger={3}
                size={112}
                baseWeight={900}
                highlightWeight={900}
                highlight={["jelas..."]}
                highlightColor={C.cyanDeep}
                variant="rise"
              />
            </div>

            {/* Square Manual Code Block with Cyan Laser Scan Sweep */}
            <div
              style={{
                position: "relative",
                width: 880,
                height: 450,
                backgroundColor: C.obsidian,
                borderRadius: 0,
                padding: "36px 42px",
                border: "1px solid rgba(12, 192, 223, 0.28)",
                boxShadow: "0 28px 64px rgba(0,0,0,0.24)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  fontFamily: FONT.mono,
                  fontWeight: 700,
                  fontSize: 15,
                  letterSpacing: "0.18em",
                  color: C.cyanLight,
                }}
              >
                SCANNING 2026 CODEBASE · {pct}%
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {CODE_LINES.map((line, i) => {
                  const chars = Math.max(0, Math.floor((frame - (8 + i * 10)) * 1.4));
                  return (
                    <div
                      key={i}
                      style={{
                        fontFamily: FONT.mono,
                        fontWeight: 600,
                        fontSize: 24,
                        color: i === 3 ? C.cyanLight : C.inkDark,
                        opacity: chars > 0 ? 1 : 0.15,
                      }}
                    >
                      <span style={{ color: C.mutedDark, marginRight: 16 }}>0{i + 1}</span>
                      {line.slice(0, chars)}
                    </div>
                  );
                })}
              </div>

              <div style={{ width: "100%", height: 2, backgroundColor: "rgba(255,255,255,0.12)" }}>
                <div style={{ width: `${pct}%`, height: "100%", backgroundColor: C.cyan }} />
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: scanY,
                  height: 3,
                  background: `linear-gradient(90deg, transparent, ${C.cyanLight}, transparent)`,
                  boxShadow: `0 0 24px ${C.cyan}`,
                }}
              />
            </div>
          </div>
        )}

        {/* Phase 2 (f >= 76): Pitch-Black Vertical Column (leaves bottom stage clean for Mascot + Meme) */}
        <EditorialStrip
          bg={C.obsidian}
          direction="horizontal"
          at={76}
          left={140}
          width={800}
          top={145}
          bottom={690}
          zIndex={16}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              padding: "40px 48px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                fontFamily: FONT.mono,
                fontWeight: 700,
                fontSize: 16,
                letterSpacing: "0.24em",
                color: C.cyanLight,
              }}
            >
              2026 · TAKEOVER DETECTED
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <KineticText
                text="AI AMBIL"
                start={76}
                stagger={3}
                size={88}
                baseWeight={900}
                color={C.inkDark}
                variant="slam"
                letterSpacing={-0.05}
              />
              <KineticText
                text="ALIH"
                start={80}
                stagger={3}
                size={94}
                baseWeight={900}
                highlight={["ALIH"]}
                highlightColor={C.cyan}
                variant="slam"
                letterSpacing={-0.05}
              />
              <KineticText
                text="PROGRAMMING"
                start={84}
                stagger={3}
                size={62}
                baseWeight={500}
                color="rgba(247, 248, 249, 0.85)"
                variant="rise"
                letterSpacing={-0.04}
              />
            </div>

            {/* Animated Radial SVG Progress Arc + Giant Tabular 99% */}
            <div
              style={{
                position: "relative",
                width: 260,
                height: 260,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `translateY(${floatY(frame, 4, 0.07).toFixed(1)}px)`,
              }}
            >
              <svg width={260} height={260} style={{ transform: "rotate(-90deg)" }}>
                <circle cx={130} cy={130} r={radius} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={3} />
                <circle
                  cx={130}
                  cy={130}
                  r={radius}
                  fill="none"
                  stroke={C.cyan}
                  strokeWidth={6}
                  strokeDasharray={circ}
                  strokeDashoffset={arcOffset}
                  strokeLinecap="round"
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.sans,
                    fontWeight: 900,
                    fontSize: 78,
                    lineHeight: 0.9,
                    letterSpacing: "-0.05em",
                    color: C.cyanLight,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {pct}%
                </span>
                <span
                  style={{
                    marginTop: 6,
                    fontFamily: FONT.mono,
                    fontWeight: 600,
                    fontSize: 12,
                    letterSpacing: "0.2em",
                    color: C.mutedDark,
                  }}
                >
                  AI-POWERED
                </span>
              </div>
            </div>

            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
              {AI_BARS.map((target, idx) => {
                const wave = 0.8 + 0.2 * Math.sin(frame * 0.2 + idx);
                const w = Math.round(lerp(frame, [78 + idx * 5, 130 + idx * 5], [20, target]) * wave);
                return (
                  <div key={idx} style={{ width: "100%", height: 4, backgroundColor: "rgba(255,255,255,0.1)" }}>
                    <div
                      style={{
                        width: `${Math.min(100, w)}%`,
                        height: "100%",
                        backgroundColor: idx % 2 === 0 ? C.cyan : C.cyanLight,
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </EditorialStrip>

        {/* Full-Color Meme Cutout + Devtrine Cyan Backdrop Circle */}
        <MemeSticker
          src="memes/hontoni.jpg"
          x={820}
          y={1395}
          w={245}
          h={245}
          at={145}
          rotate={3}
          backdropCircle
        />

        {/* Expressive Devtrine Mascot Host */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={mascotX}
            y={1420 + laughBounce + floatY(frame, 5, 0.14)}
            size={126}
            expression={!isTakeover ? "curious" : !isLaugh ? "shocked" : "laughing"}
            tears={isLaugh ? 0.8 : 0}
            blink={autoBlink(frame, 14)}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Flash at={76} color={C.cyan} max={0.2} />

      <Subtitles
        tone="light"
        cues={[
          { from: 8, to: 64, text: "Dan satu hal yang kelihatan jelas...", hi: ["jelas..."] },
          {
            from: 76,
            to: 146,
            text: "AI benar-benar mengambil alih dunia programming!",
            hi: ["AI", "mengambil", "alih", "programming!"],
          },
          { from: 147, to: 196, text: "HAHAHA!", hi: ["HAHAHA!"] },
        ]}
      />

      <Sfx name="sus" at={8} volume={0.75} duration={38} />
      <Sfx name="vine_boom" at={76} volume={0.88} />
      <Sfx name="cinematic_hit" at={78} volume={0.78} duration={36} />
      <Sfx name="meme_haha" at={146} volume={0.9} duration={42} />
    </Background>
  );
};
