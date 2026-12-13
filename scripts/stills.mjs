// scripts/stills.mjs — render several stills from ONE Remotion bundle.
// usage: node scripts/stills.mjs <entry.tsx> <compositionId> <frame,frame,...> [outDir] [scale]
import path from "node:path";
import fs from "node:fs";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const [entryArg, id, framesArg, outDirArg = "out/stills", scaleArg = "0.5"] = process.argv.slice(2);

if (!entryArg || !id || !framesArg) {
  console.error("usage: node scripts/stills.mjs <entry> <compositionId> <frame,frame,...> [outDir] [scale]");
  process.exit(1);
}

const entry = path.resolve(entryArg);
const outDir = path.resolve(outDirArg);
const frames = framesArg
  .split(",")
  .map((s) => Number(s.trim()))
  .filter((n) => Number.isInteger(n) && n >= 0);
const scale = Number(scaleArg);

if (!frames.length || !Number.isFinite(scale) || scale <= 0) {
  console.error("bad frames or scale");
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
console.log(`bundling ${entry} ...`);
const serveUrl = await bundle({ entryPoint: entry, onProgress: () => {} });

const composition = await selectComposition({
  serveUrl,
  id,
  chromiumOptions: { gl: "swangle" },
  timeoutInMilliseconds: 120000,
});
console.log(`composition ${id}: ${composition.durationInFrames} frames, ${composition.width}x${composition.height} @ ${composition.fps} fps`);

for (const frame of frames) {
  if (frame >= composition.durationInFrames) {
    console.warn(`skip frame ${frame} (composition has ${composition.durationInFrames})`);
    continue;
  }
  const output = path.join(outDir, `still_${String(frame).padStart(4, "0")}.png`);
  await renderStill({
    composition,
    serveUrl,
    output,
    frame,
    scale,
    imageFormat: "png",
    overwrite: true,
    chromiumOptions: { gl: "swangle" },
    timeoutInMilliseconds: 120000,
  });
  console.log(`rendered ${output}`);
}
