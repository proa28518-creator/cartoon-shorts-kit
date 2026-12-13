// Doorway Effect · LAYOUT: pure numbers and pure functions (metres & frames, no three.js, no browser).
// Characters work in D (head widths): 1 D = D_SCALE m.

export const FPS = 30, FRAMES = 1769, WIDTH = 1080, HEIGHT = 1920;
export const D_SCALE = 0.5;
export const m2D = (m: number) => m / D_SCALE;

// ---------- Apartment marks (metres, y = 0 is the floor) ----------
export const ROOM_H = 3.0;
export const DOOR_X = 0.0;
export const DOOR_HALF_W = 0.72;
export const DOOR_H = 2.25;

export const SOFA = { at: [-3.0, -0.55] as [number, number], w: 1.8, d: 0.85, seatH: 0.44 };
export const COFFEE_TABLE = { at: [-2.8, 0.95] as [number, number], w: 0.95, d: 0.55, h: 0.42 };
export const COUNTER = { x0: 1.3, x1: 3.9, z: -2.1, d: 0.72, h: 0.9 };
export const GLASS_AT: [number, number, number] = [2.25, COUNTER.h, -1.95];
export const FRIDGE = { at: [4.0, -1.95] as [number, number], w: 0.82, d: 0.75, h: 1.95 };

// ---------- Mind Cutaway stage (elevated cleanly at y = 6.0 m) ----------
export const MIND_Y = 6.0;
export const FILE_01_AT: [number, number, number] = [-0.6, MIND_Y, 0.0];
export const FILE_02_AT: [number, number, number] = [1.2, MIND_Y, 0.0];
export const BIN_AT: [number, number, number] = [1.45, MIND_Y, 0.0];
export const CLERK_AT: [number, number] = [-1.85, 0.25];

// ---------- Timing (frames, synced to hady-raie-fdvo12l12.wav at 30 fps) ----------
export const CUTS = [90, 245, 358, 495, 684, 760, 1047, 1264, 1479, 1566];

export const BEATS = {
  hookWalk: [12, 85] as [number, number],
  cross1: [90, 155] as [number, number],
  confused: [155, 244] as [number, number],
  foreheadTap: [245, 357] as [number, number],
  mindIntro: [358, 494] as [number, number],
  fileSlam: 535,
  binDrop: [684, 759] as [number, number],
  walkBack: [760, 905] as [number, number],
  orbReturn: [918, 1046] as [number, number],
  speakWalk: [1047, 1263] as [number, number],
  grabAndLink: [1264, 1478] as [number, number],
  marchThrough: [1479, 1565] as [number, number],
  endingLoop: [1566, 1768] as [number, number],
};

export type Shot = { pos: [number, number, number]; target: [number, number, number]; fov: number; roll: number };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: [number, number, number], b: [number, number, number], t: number): [number, number, number] =>
  [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const seg = (F: number, f0: number, f1: number) => Math.min(1, Math.max(0, (F - f0) / Math.max(1, f1 - f0)));

/** Pure function camera at frame F. Ends at exact f0 framing for seamless loop. */
export const doorCam = (F: number): Shot => {
  if (F < 90) {
    const t = seg(F, 0, 89);
    return { pos: lerp3([-1.4, 1.35, 2.25], [-0.95, 1.32, 2.0], t), target: lerp3([-2.8, 0.95, 0.1], [-1.6, 0.98, 0.05], t), fov: lerp(52, 48, t), roll: 0.6 * Math.sin(Math.PI * t) };
  }
  if (F < 245) {
    // Through the doorway: while crossing x = 0 the camera must stay inside the
    // opening (|z| < DOOR_HALF_W), otherwise it flies through the solid wall.
    if (F < 150) {
      const t = seg(F, 90, 149);
      return { pos: lerp3([-1.4, 1.33, 1.35], [0.0, 1.32, 0.32], t), target: lerp3([-0.85, 1.0, 0.0], [1.3, 1.0, 0.0], t), fov: lerp(50, 48, t), roll: 0.3 * Math.sin(Math.PI * t) };
    }
    const t = seg(F, 150, 244);
    return { pos: lerp3([0.0, 1.32, 0.32], [0.55, 1.3, 1.05], t), target: lerp3([1.3, 1.0, 0.0], [1.55, 1.05, 0.0], t), fov: lerp(48, 44, t), roll: 0.2 * (1 - t) };
  }
  if (F < 358) {
    const t = seg(F, 245, 357);
    return { pos: lerp3([0.65, 0.75, 2.1], [0.95, 0.95, 1.85], t), target: lerp3([1.6, 1.0, 0.0], [1.55, 1.05, 0.0], t), fov: lerp(54, 47, t), roll: -0.8 * t };
  }
  if (F < 495) {
    const t = seg(F, 358, 494);
    return { pos: lerp3([0.0, MIND_Y + 2.2, 4.3], [-0.4, MIND_Y + 1.8, 3.6], t), target: [0.0, MIND_Y + 0.9, 0.0], fov: lerp(62, 54, t), roll: 0.5 * Math.sin(Math.PI * t) };
  }
  if (F < 684) {
    const t = seg(F, 495, 683);
    const shake = F >= 535 && F <= 550 ? Math.sin((F - 535) * 1.9) * 0.06 * (1 - (F - 535) / 15) : 0;
    return { pos: lerp3([-1.7, MIND_Y + 0.7, 2.9], [-1.1, MIND_Y + 0.85, 2.45], t), target: [0.15, MIND_Y + 1.15 + shake, 0.0], fov: lerp(64, 56, t), roll: shake * 22 };
  }
  if (F < 760) {
    const t = seg(F, 684, 759);
    return { pos: lerp3([1.05, MIND_Y + 0.9, 1.65], [1.25, MIND_Y + 0.75, 1.35], t), target: [BIN_AT[0], MIND_Y + 0.35, 0.0], fov: lerp(46, 40, t), roll: 0 };
  }
  if (F < 1047) {
    // Walks backwards through the door: follow him through the opening (z ≈ 0.3).
    if (F < 860) {
      const t = seg(F, 760, 859);
      return { pos: lerp3([2.6, 1.32, 0.95], [0.0, 1.3, 0.3], t), target: lerp3([1.55, 1.0, 0.0], [-0.4, 1.0, 0.0], t), fov: lerp(50, 48, t), roll: -0.3 * Math.sin(Math.PI * t) };
    }
    const t = seg(F, 860, 1046);
    return { pos: lerp3([0.0, 1.3, 0.3], [-0.55, 1.26, 0.95], t), target: lerp3([-0.4, 1.0, 0.0], [-1.2, 1.02, 0.0], t), fov: lerp(48, 42, t), roll: 0 };
  }
  if (F < 1264) {
    // Camera leads him through the door so the sound rings stay on his face.
    if (F < 1145) {
      const t = seg(F, 1047, 1144);
      return { pos: lerp3([0.15, 1.32, 0.45], [2.75, 1.31, 0.7], t), target: lerp3([-1.15, 1.0, 0.0], [1.45, 1.0, 0.0], t), fov: lerp(52, 47, t), roll: 0.35 * Math.sin(Math.PI * t) };
    }
    const t = seg(F, 1145, 1263);
    return { pos: lerp3([2.75, 1.31, 0.7], [2.8, 1.3, 0.9], t), target: [1.45, 1.0, 0.0], fov: lerp(47, 46, t), roll: 0 };
  }
  if (F < 1479) {
    const t = seg(F, 1264, 1478);
    return { pos: lerp3([0.85, 1.38, 1.25], [1.35, 1.28, 0.55], t), target: lerp3([1.85, 0.95, -0.6], [2.15, 0.92, -1.4], t), fov: lerp(48, 42, t), roll: 0 };
  }
  if (F < 1566) {
    // Marches back through the door: stay in the living room, watch him come out
    // through the opening (no wall crossing, slow pull-back).
    const t = seg(F, 1479, 1565);
    return { pos: lerp3([-1.25, 1.4, 1.0], [-1.35, 1.36, 1.5], t), target: lerp3([0.6, 1.0, -0.2], [-0.4, 1.0, 0.0], t), fov: lerp(54, 52, t), roll: 0.3 * Math.sin(Math.PI * t) };
  }
  // Ending + Loop: pulls back smoothly to exact f0 framing
  const t = seg(F, 1566, FRAMES - 1);
  return {
    pos: lerp3([-0.6, 1.35, 2.3], [-1.4, 1.35, 2.25], t),
    target: lerp3([-1.2, 0.95, 0.0], [-2.8, 0.95, 0.1], t),
    fov: lerp(52, 52, t),
    roll: 0,
  };
};
