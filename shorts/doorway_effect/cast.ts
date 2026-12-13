// Doorway Effect · THE CAST: data only (styles and resting faces).
import type { Style3 } from "../../kit/character/build";
import type { Face } from "../../kit/character/skeleton";

const SKIN = "#FFF2E2", SHIRT = "#F7F3EA";
const BASE = {
  stripeA: "#2F7ED8", stripeB: "#F7F3EA",
  bandana: "#E64A33", dots: "#FFF6E8",
  skin: SKIN, skinShade: [0.84, 0.80, 0.94] as [number, number, number],
};

export interface CastMember { id: string; style: Style3; face: Face }

/** The HERO: warm teal-blue home sweater over white tee, dark brown tousled hair, expressive eyes */
export const HERO: CastMember = {
  id: "hero",
  style: {
    ...BASE,
    width: 1.04,
    clothes: [
      { t: "plain", color: "#2D7FB8" },
      { t: "open", s0: 0.72, s1: 1.28, a0: 0.08, a1: 0.22, inner: SHIRT },
      { t: "band", s0: 0.22, s1: 0.34, color: "#1D4E78" },
    ],
    hat: null,
    hair: { color: "#2B1E1A", theta: 0.92, amp: 0.14, spikes: 7, tufts: 5, vol: 0.12 },
  },
  face: { eyes: "O", mouth: "smile", eyesY: 0.02, brows: { ang: 0.05, height: 0.02 } },
};

export const HERO_CONFUSED: Face = {
  eyes: "O", mouth: "wavy", mouthScale: 0.9, eyesY: 0.02, brows: { ang: -0.22, height: 0.06 },
};

export const HERO_SHOCKED: Face = {
  eyes: "O", mouth: "o", mouthOpen: 0.9, eyesY: 0.02, brows: { ang: 0.28, height: 0.10 },
};

export const HERO_GRIN: Face = {
  eyes: "arc", mouth: "laugh", mouthOpen: 0.75, eyesY: 0.02, brows: { ang: 0.16, height: 0.05 },
};

/** The MIND CLERK: crisp burgundy vest over white shirt, gold buttons, neat hair and mustache */
export const CLERK: CastMember = {
  id: "clerk",
  style: {
    ...BASE,
    width: 0.96,
    clothes: [
      { t: "plain", color: "#8C2D3B" },
      { t: "open", s0: 0.45, s1: 1.28, a0: 0.12, a1: 0.28, inner: SHIRT },
      { t: "buttons", ang: 0.42, s0: 0.62, s1: 0.92, n: 3, r: 0.035, color: "#F2C14E" },
      { t: "band", s0: 0.25, s1: 0.38, color: "#4E1B24" },
    ],
    hat: null,
    hair: { color: "#4A4340", theta: 0.78, amp: 0.04, spikes: 3 },
    mark: { t: "mustache" },
  },
  face: { eyes: "moon", lid: 0.35, mouth: "line", eyesY: 0.03, brows: { ang: -0.1, height: 0.01 } },
};
