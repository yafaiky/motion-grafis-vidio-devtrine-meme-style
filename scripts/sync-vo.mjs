// Voice-Over Synchronizer for Devtrine Studio — Google Down 2,5 Jam (89.57s / 2710 frames)
// Uses `public/audio/vo/sync-vo.wav` directly as the master VO track.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VO_FILE = path.join(ROOT, "public/audio/vo/sync-vo.wav");

if (!fs.existsSync(VO_FILE)) {
  console.error("Missing public/audio/vo/sync-vo.wav!");
  process.exit(1);
}

const buf = fs.readFileSync(VO_FILE);
const channels = buf.readUInt16LE(22);
const sampleRate = buf.readUInt32LE(24);
const bitsPerSample = buf.readUInt16LE(34);
let dataOffset = 12;
let dataSize = 0;
while (dataOffset < buf.length - 8) {
  const id = buf.toString("ascii", dataOffset, dataOffset + 4);
  const sz = buf.readUInt32LE(dataOffset + 4);
  if (id === "data") {
    dataSize = sz;
    dataOffset += 8;
    break;
  }
  dataOffset += 8 + sz;
}
const duration = dataSize / (sampleRate * channels * (bitsPerSample / 8));
console.log(
  `Master VO verified: public/audio/vo/sync-vo.wav (${(buf.length / 1024).toFixed(1)} KB, ${duration.toFixed(2)}s / ${Math.ceil(duration * 30)} frames @ 30fps)`,
);
