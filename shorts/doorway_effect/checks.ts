// Doorway Effect · CHECKS WITHOUT RENDERING: camera path and contacts on all 1,769 frames.
import { checkCamera } from "../../checkers/camera_check";
import { checkContacts, capsuleAir } from "../../checkers/contacts";
import { type Pose3 } from "../../kit/character/skeleton";
import { doorCam, FRAMES, HEIGHT, CUTS, D_SCALE, MIND_Y, SOFA, COUNTER, FRIDGE } from "./layout";
import { heroPose, clerkPose } from "./acting";
import { HERO } from "./cast";

const m = (p: [number, number, number]): [number, number, number] => [p[0] * D_SCALE, p[1] * D_SCALE, p[2] * D_SCALE];
const body = (pose: Pose3, width = 1) => ({
  x: pose.hips[0] * D_SCALE,
  z: pose.hips[2] * D_SCALE,
  y0: pose.hips[1] * D_SCALE,
  y1: (pose.hips[1] + 2.2) * D_SCALE,
  r: 0.365 * width * D_SCALE,
});

const sofaBody = { x: SOFA.at[0], z: SOFA.at[1], y0: 0, y1: 0.9, r: 0.42 };
const fridgeBody = { x: FRIDGE.at[0], z: FRIDGE.at[1], y0: 0, y1: FRIDGE.h, r: 0.42 };
const counterMid = { x: (COUNTER.x0 + COUNTER.x1) / 2, z: COUNTER.z, y0: 0, y1: COUNTER.h, r: 0.4 };
const ANKLE = 0.034 * D_SCALE;

const cam = checkCamera({
  frames: FRAMES,
  height: HEIGHT,
  shot: doorCam,
  cuts: CUTS,
  limits: { maxCuts: 12, loop: true },
});

const con = checkContacts({
  frames: FRAMES,
  feet: [
    { name: "hero right foot", foot: (F) => m(heroPose(F).footR.p), ground: ANKLE },
    { name: "hero left foot", foot: (F) => m(heroPose(F).footL.p), ground: ANKLE },
    { name: "clerk right foot", foot: (F) => m(clerkPose(F).footR.p), ground: MIND_Y + ANKLE },
    { name: "clerk left foot", foot: (F) => m(clerkPose(F).footL.p), ground: MIND_Y + ANKLE },
  ],
  clear: [
    { name: "hero ↔ sofa", air: (F) => capsuleAir(body(heroPose(F), HERO.style.width), sofaBody) },
    { name: "hero ↔ fridge", air: (F) => capsuleAir(body(heroPose(F), HERO.style.width), fridgeBody) },
    { name: "hero ↔ counter", air: (F) => capsuleAir(body(heroPose(F), HERO.style.width), counterMid) },
  ],
});

console.log(["CAMERA", ...cam.lines, "", "CONTACTS", ...con.lines, "", `RESULT: ${cam.pass && con.pass ? "PASS" : "FAIL"}`].join("\n"));
process.exit(cam.pass && con.pass ? 0 : 1);
