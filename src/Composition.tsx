import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile } from "remotion";
import timelineData from "./timeline-data.json";
import { AUDIO, C } from "./theme";
import { lerp } from "./lib/anim";
import { BLINK_DURATION, BlinkWipe } from "./components/Transition";
import { Scene01HookError } from "./scenes/Scene01HookError";
import { Scene02IncidentDate } from "./scenes/Scene02IncidentDate";
import { Scene03AffectedServices } from "./scenes/Scene03AffectedServices";
import { Scene04DowndetectorSpike } from "./scenes/Scene04DowndetectorSpike";
import { Scene05ComedyPunchline } from "./scenes/Scene05ComedyPunchline";
import { Scene06InvestigationKomdigi } from "./scenes/Scene06InvestigationKomdigi";
import { Scene07TechnicalFactors } from "./scenes/Scene07TechnicalFactors";
import { Scene08RecoveryTimeline } from "./scenes/Scene08RecoveryTimeline";
import { Scene09EcosystemReflection } from "./scenes/Scene09EcosystemReflection";
import { Scene10DevtrineOutro } from "./scenes/Scene10DevtrineOutro";

const SCENE_COMPONENTS: Record<string, React.FC> = {
  hookError: Scene01HookError,
  incidentDate: Scene02IncidentDate,
  affectedServices: Scene03AffectedServices,
  downdetectorSpike: Scene04DowndetectorSpike,
  comedyPunchline: Scene05ComedyPunchline,
  investigationKomdigi: Scene06InvestigationKomdigi,
  technicalFactors: Scene07TechnicalFactors,
  recoveryTimeline: Scene08RecoveryTimeline,
  ecosystemReflection: Scene09EcosystemReflection,
  devtrineOutro: Scene10DevtrineOutro,
};

let cursor = 0;
export const TIMELINE = timelineData.scenes.map((s) => {
  const from = cursor;
  cursor += s.duration;
  return { ...s, from };
});
export const TOTAL_FRAMES = cursor; // 2710 frames = 90.33s @ 30fps

export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.studioDark,
        overflow: "hidden",
        WebkitFontSmoothing: "antialiased",
        textRendering: "geometricPrecision",
      }}
    >
      {/* Background Music with loop + automatic fade-in/out */}
      <Audio
        src={staticFile("audio/bgm/bgm.wav")}
        loop
        volume={(f) => {
          const fadeIn = lerp(f, [0, 18], [0, 1]);
          const fadeOut = lerp(f, [TOTAL_FRAMES - 35, TOTAL_FRAMES], [1, 0]);
          return AUDIO.bgm * fadeIn * fadeOut;
        }}
      />

      {/* Master Voice-Over (public/audio/vo/sync-vo.wav) */}
      <Audio src={staticFile("audio/vo/sync-vo.wav")} volume={AUDIO.vo} />

      {/* 10 Modular Google Down Scenes */}
      {TIMELINE.map((sc) => {
        const Comp = SCENE_COMPONENTS[sc.id];
        return (
          <Sequence key={sc.id} from={sc.from} durationInFrames={sc.duration} name={sc.title}>
            <Comp />
          </Sequence>
        );
      })}

      {/* Signature Devtrine BlinkWipe Transitions with Google Chromatic Bar */}
      {TIMELINE.slice(1).map((sc) => (
        <Sequence
          key={`wipe-${sc.id}`}
          from={sc.from - BLINK_DURATION / 2}
          durationInFrames={BLINK_DURATION}
          name={`Transition → ${sc.id}`}
        >
          <BlinkWipe />
        </Sequence>
      ))}

      {/* Minimal Borderless Devtrine Studio Brand Mark (Top-Right Safe Area) */}
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 48,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(255, 255, 255, 0.94)",
          boxShadow: "0 10px 26px rgba(15, 23, 42, 0.14)",
          borderRadius: "50%",
          width: 60,
          height: 60,
          zIndex: 90,
        }}
      >
        <Img
          src={staticFile("images/devtrine-logo-removebg.png")}
          style={{ width: 42, height: 42, objectFit: "contain" }}
        />
      </div>
    </AbsoluteFill>
  );
};
