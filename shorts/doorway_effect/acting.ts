// Doorway Effect · THE ACTING: pure functions of frame F (in D, 1 D = 0.5 m).
import { local, type Pose3, type V3, type Face } from "../../kit/character/skeleton";
import { stepWalk, talk, blinkAt, faceChange, ramp, mix, mix3, type StepPlan } from "../../kit/character/motion";
import { HERO, HERO_CONFUSED, HERO_SHOCKED, HERO_GRIN, CLERK } from "./cast";
import { doorCam, m2D, D_SCALE, MIND_Y, CLERK_AT } from "./layout";
import wordsData from "./words_ar.json";

export const HAND_R = 0.08 * D_SCALE;
const D2 = (p: [number, number]): [number, number] => [m2D(p[0]), m2D(p[1])];
const towards = (p: [number, number], q: [number, number]) => Math.atan2(q[0] - p[0], q[1] - p[1]);
const dl = (turn: number, right: number, up: number, front: number): V3 => local([0, 0, 0], turn, right, up, front);

const WORDS = (wordsData as { w: string; a: number; b: number }[]).map((x) => ({
  t: x.w,
  f0: Math.round(x.a * 30),
  f1: Math.round(x.b * 30),
}));

const speaking = (base: Face, f: number): Face => {
  const s = talk(f, WORDS);
  return s.talking ? { ...base, mouth: "talk", talk: s.mouth } : base;
};

type WalkSeg = { f0: number; from: [number, number]; to: [number, number]; steps: number; backward?: boolean };
const HERO_WALKS: WalkSeg[] = [
  { f0: 14, from: [-2.8, 0.25], to: [-0.85, 0.0], steps: 6 },
  { f0: 92, from: [-0.85, 0.0], to: [1.55, 0.0], steps: 6 },
  { f0: 770, from: [1.55, 0.0], to: [-1.15, 0.0], steps: 8, backward: true },
  { f0: 1060, from: [-1.15, 0.0], to: [1.45, 0.0], steps: 8 },
  { f0: 1270, from: [1.45, 0.0], to: [1.95, -0.75], steps: 4 },
  { f0: 1482, from: [1.95, -0.75], to: [-0.65, 0.0], steps: 8 },
  { f0: 1580, from: [-0.65, 0.0], to: [-2.8, 0.25], steps: 8 },
];

function makePlan(seg: WalkSeg): { plan: StepPlan; heading: number; end: number } {
  const from = D2(seg.from), to = D2(seg.to);
  const heading = towards(from, to);
  const dist = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const L = Math.max(0.15, (dist - 0.07) / Math.max(1, seg.steps - 1));
  return {
    plan: { f0: seg.f0, origin: from, heading, L, width: 0.17, steps: seg.steps, height: 1.21, drop: 0.11 },
    heading,
    end: seg.f0 + Math.ceil(seg.steps * 10.6),
  };
}

const PLANS = HERO_WALKS.map(makePlan);

export function heroPose(f: number): Pose3 {
  // Pick active or most recently completed walk segment
  let idx = 0;
  for (let i = 0; i < PLANS.length; i++) {
    if (f >= PLANS[i].plan.f0) idx = i;
  }
  const { plan, heading } = PLANS[idx];
  let w = stepWalk(plan, f);
  // Smooth two-step pivot in the 6 frames before the next walk starts so planted feet never slide
  if (idx + 1 < PLANS.length && f >= PLANS[idx + 1].plan.f0 - 6 && f < PLANS[idx + 1].plan.f0) {
    const nf = PLANS[idx + 1].plan.f0;
    const prev = stepWalk(plan, nf - 7);
    const next = stepWalk(PLANS[idx + 1].plan, nf);
    if (f < nf - 3) {
      const t = (f - (nf - 6)) / 3;
      const p: V3 = [mix(prev.footR.p[0], next.footR.p[0], t), 0.034 + 0.12 * Math.sin(Math.PI * t), mix(prev.footR.p[2], next.footR.p[2], t)];
      w = { ...w, footR: { p, heading: mix(prev.footR.heading, next.footR.heading, t) }, footL: prev.footL };
    } else {
      const t = (f - (nf - 3)) / 3;
      const p: V3 = [mix(prev.footL.p[0], next.footL.p[0], t), 0.034 + 0.12 * Math.sin(Math.PI * t), mix(prev.footL.p[2], next.footL.p[2], t)];
      w = { ...w, footR: next.footR, footL: { p, heading: mix(prev.footL.heading, next.footL.heading, t) } };
    }
  }
  const camPos = doorCam(f).pos.map(m2D) as V3;
  const hx = w.hips[0], hz = w.hips[2];
  const camTurn = towards([hx, hz], [camPos[0], camPos[2]]);
  const walkTurn = HERO_WALKS[idx].backward ? heading + Math.PI : heading;
  const moving = f >= plan.f0 && f < PLANS[idx].end;
  const turn = moving ? mix(walkTurn, camTurn, 0.45) : camTurn * 0.85;

  const sw = moving ? 0.26 * w.forwardR : 0;
  let handR: V3 = local(w.hips, turn, 0.5, 0.32, 0.12 - sw);
  let handL: V3 = local(w.hips, turn, -0.5, 0.32, 0.12 + sw);

  // Beat gestures
  // 1) Scratch head in confusion (f160..244)
  const scr = ramp(f, 160, 172) * (1 - ramp(f, 232, 244));
  handR = mix3(handR, local(w.hips, turn, 0.38, 1.85, 0.15 + 0.06 * Math.sin(f * 0.6)), scr);

  // 2) Tap forehead (f255..345)
  const tap = ramp(f, 255, 268) * (1 - ramp(f, 330, 345));
  handR = mix3(handR, local(w.hips, turn, 0.25, 1.65, 0.38 + 0.05 * Math.sin(f * 0.8)), tap);

  // 3) Cupping hand while speaking aloud (f1065..1245)
  const cup = ramp(f, 1065, 1080) * (1 - ramp(f, 1230, 1245));
  handR = mix3(handR, local(w.hips, turn, 0.28, 1.38, 0.44), cup);

  // 4) Holding the solid glowing water-orb with both hands (f1320..1560)
  const hold = ramp(f, 1320, 1340) * (1 - ramp(f, 1545, 1565));
  handR = mix3(handR, local(w.hips, turn, 0.32, 0.95, 0.55), hold);
  handL = mix3(handL, local(w.hips, turn, -0.32, 0.95, 0.55), hold);

  // Face transitions
  const c1 = ramp(f, 145, 160) * (1 - ramp(f, 345, 360));
  const s1 = ramp(f, 520, 540) * (1 - ramp(f, 675, 690));
  const g1 = ramp(f, 920, 935) * (1 - ramp(f, 1040, 1055));
  const g2 = ramp(f, 1480, 1495);

  let face: Face = HERO.face;
  if (c1 > 0.01) face = faceChange(face, HERO_CONFUSED, c1);
  if (s1 > 0.01) face = faceChange(face, HERO_SHOCKED, s1);
  if (g1 > 0.01) face = faceChange(face, HERO_GRIN, g1);
  if (g2 > 0.01) face = faceChange(face, HERO_GRIN, g2);
  face = { ...face, blink: Math.max(face.blink ?? 0, blinkAt(f, [28, 125, 220, 310, 810, 980, 1140, 1360, 1520, 1690])) };

  // Subtle breathing
  const breath = 0.015 * Math.sin(f * 0.14);
  return {
    hips: [w.hips[0], w.hips[1] + breath, w.hips[2]],
    turn,
    lean: [0, moving ? 0.04 * w.env : 0.01 * Math.sin(f * 0.1)],
    footR: w.footR,
    footL: w.footL,
    handR,
    handL,
    elbowPoleR: dl(turn, 1, -0.3, -0.4),
    elbowPoleL: dl(turn, -1, -0.3, -0.4),
    kneePoleR: dl(turn, 0.2, 0, 1),
    kneePoleL: dl(turn, -0.2, 0, 1),
    head: { turn: 0.08 * Math.sin(f * 0.08), tilt: scr * 0.12 - tap * 0.06, dy: breath },
    face,
  };
}

export function clerkPose(f: number): Pose3 {
  const baseY = m2D(MIND_Y);
  const at = D2(CLERK_AT);
  const turn = 0.55;
  const hips: V3 = [at[0], baseY + 1.21, at[1]];
  const floor: V3 = [at[0], baseY + 0.034, at[1]];
  const slam = ramp(f, 515, 535) * (1 - ramp(f, 560, 580));
  const point = ramp(f, 380, 405) * (1 - ramp(f, 480, 495));

  let handR = local(hips, turn, 0.52, 0.36, 0.15);
  handR = mix3(handR, local(hips, turn, 0.85, 1.25, 0.55), point);
  handR = mix3(handR, local(hips, turn, 0.45, 0.85, 0.55), slam);
  const handL = local(hips, turn, -0.5, 0.34, 0.14);

  let face = speaking({ ...CLERK.face, blink: blinkAt(f, [375, 460, 550, 640, 720]) }, f);
  return {
    hips,
    turn,
    lean: [0, -0.02 + 0.05 * slam],
    footR: { p: local(floor, turn, 0.28, 0, 0), heading: turn - 0.3 },
    footL: { p: local(floor, turn, -0.32, 0, 0.1), heading: turn + 0.3 },
    kneePoleR: dl(turn, 0.5, 0, 0.8),
    kneePoleL: dl(turn, -0.5, 0, 0.8),
    handR,
    handL,
    elbowPoleR: dl(turn, 1, -0.2, -0.3),
    elbowPoleL: dl(turn, -1, -0.2, -0.3),
    head: { turn: 0.1 * Math.sin(f * 0.07), tilt: -0.04 * slam },
    face,
  };
}

export const POSES = [
  { id: "hero", pose: heroPose, style: HERO.style },
  { id: "clerk", pose: clerkPose, style: CLERK.style },
];
