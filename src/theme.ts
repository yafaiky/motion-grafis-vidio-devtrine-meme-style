import { loadFont as loadInterTight } from "@remotion/google-fonts/InterTight";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const interTight = loadInterTight("normal", { weights: ["400", "500", "600", "700", "800", "900"], subsets: ["latin"] });
const spaceGrotesk = loadSpaceGrotesk("normal", { weights: ["500", "600", "700"], subsets: ["latin"] });
const mono = loadMono("normal", { weights: ["500", "700", "800"], subsets: ["latin"] });

export const FONT = {
  sans: interTight.fontFamily,
  display: spaceGrotesk.fontFamily,
  mono: mono.fontFamily,
};

/**
 * Devtrine Studio Editorial Palette:
 * Devtrine Logo Cyan (#0CC0DF / #5EE1E6 / #0891B2), Pitch Black (#070707),
 * and Crisp Editorial Light Paper (#F4F2EE / #EAECEB).
 */
export const C = {
  // Editorial Neutral Canvases & Inks
  paperLight: "#F4F2EE",
  paperStone: "#EAECEB",
  obsidian: "#070707",
  obsidianSoft: "#111417",
  inkLight: "#0B0B0B",
  inkDark: "#F7F8F9",
  mutedLight: "#5F666C",
  mutedDark: "#8B949E",
  hairlineLight: "rgba(11, 11, 11, 0.14)",
  hairlineDark: "rgba(255, 255, 255, 0.15)",

  // Devtrine Brand Cyan Triad
  cyan: "#0CC0DF",
  cyanLight: "#5EE1E6",
  cyanDeep: "#0891B2",
  cyanPale: "#D9F7F9",
  cyanSoft: "rgba(12, 192, 223, 0.16)",
  cyanGlow: "rgba(12, 192, 223, 0.32)",

  // Dedicated alert color (only for disconnect / thermal warm start)
  alert: "#EF4444",

  // Google Brand Theme Tokens
  gBlue: "#4285F4",
  gBlueSoft: "rgba(66, 133, 244, 0.14)",
  gBlueLight: "#8AB4F8",
  gRed: "#EA4335",
  gRedSoft: "rgba(234, 67, 53, 0.14)",
  gRedLight: "#F28B82",
  gYellow: "#FBBC05",
  gYellowSoft: "rgba(251, 188, 5, 0.18)",
  gYellowDark: "#E37400",
  gGreen: "#34A853",
  gGreenSoft: "rgba(52, 168, 83, 0.15)",
  gGreenLight: "#81C995",
  geminiStart: "#4285F4",
  geminiMid: "#9B72CB",
  geminiEnd: "#D96570",
  studioBg: "#F5F6F8",
  studioDark: "#0F1115",
  studioSurface: "#171A21",

  // Aliases mapped cleanly to Devtrine Cyan + Pitch Black
  crimson: "#0CC0DF",
  crimsonBright: "#5EE1E6",
  crimsonSoft: "rgba(12, 192, 223, 0.16)",

  ghDark: "#070707",
  ghSurface: "#111417",
  ghSurface2: "#181C20",
  ghBorder: "rgba(255, 255, 255, 0.15)",
  ghPaper: "#F4F2EE",
  ghGrid: "rgba(11, 11, 11, 0.14)",
  ghGreen: "#0B0B0B",
  ghGreenBright: "#0CC0DF",
  ghGreenSoft: "#0CC0DF",
  ghPurple: "#0CC0DF",
  ghPurpleBright: "#5EE1E6",
  ghPurpleIce: "#F4F2EE",
  ghGold: "#0CC0DF",
  ghGoldLight: "#5EE1E6",
  ghBlue: "#0B0B0B",
  ghSky: "#F7F8F9",
  ghCoral: "#0CC0DF",

  agDeep: "#070707",
  agSurface: "#111417",
  agBlue: "#0CC0DF",
  agBlueBright: "#5EE1E6",
  agSky: "#F7F8F9",
  agIce: "#F4F2EE",
  agNeon: "#0CC0DF",
  agAmber: "#5EE1E6",
  agRed: "#0CC0DF",
  agGreen: "#0CC0DF",

  perlDeep: "#070707",
  perlTeal: "#0CC0DF",
  perlBlue: "#5EE1E6",
  perlSky: "#F7F8F9",
  perlIce: "#F4F2EE",
  camelGold: "#0CC0DF",
  camelDark: "#0891B2",
  camelSand: "#F4F2EE",
  neonOrange: "#0CC0DF",

  luaDeep: "#070707",
  luaNavy: "#0CC0DF",
  luaBlue: "#5EE1E6",
  luaSky: "#F7F8F9",
  luaIce: "#F4F2EE",
  purple: "#0CC0DF",
  purpleLight: "#F4F2EE",

  black: "#070707",
  charcoal: "#0B0B0B",
  ink: "#0B0B0B",
  slate: "#5F666C",
  paper: "#F4F2EE",
  paperGrid: "rgba(11, 11, 11, 0.14)",
  white: "#FFFFFF",
  yellow: "#5EE1E6",
  red: "#0CC0DF",
  green: "#0CC0DF",
  kraft: "#EAECEB",
  sepia: "#F4F2EE",
  sepiaDark: "#5F666C",
  sepiaInk: "#0B0B0B",
  sepiaRed: "#0891B2",
};

export const W = 1080;
export const H = 1920;

/** Safe area for TikTok / Reels / Shorts UI overlays. */
export const SAFE = { top: 220, bottom: 1540, left: 90, right: 990 };

/** Master Audio Volume Settings */
export const AUDIO = {
  sfx: 0.48,
  bgm: 0.15,
  vo: 1.0,
};
