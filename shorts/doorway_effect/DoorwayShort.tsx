// Doorway Effect · THE SHOT: 58.96 s vertical short with 2D card characters in a 3D apartment + Mind Cutaway.
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { addSkeletonOverlay, skeletonDebugDefault } from "../../kit/character/debug";
import { mountWorld } from "./world";
import { POSES } from "./acting";
import { doorCam, WIDTH, HEIGHT } from "./layout";
import type { Hour } from "./lights";
import wordsData from "./words_ar.json";

export type DoorwayProps = { hour?: Hour; skeleton?: boolean; captions?: boolean };

type WordItem = { t: string; f0: number; f1: number };
const ALL_WORDS: WordItem[] = (wordsData as { w: string; a: number; b: number }[]).map((x) => ({
  t: x.w,
  f0: Math.round(x.a * 30),
  f1: Math.round(x.b * 30),
}));

// Group into chunks of up to 5 words for crisp RTL captions
const CHUNKS: WordItem[][] = [];
for (let i = 0; i < ALL_WORDS.length; i += 5) {
  CHUNKS.push(ALL_WORDS.slice(i, i + 5));
}

const Inner: React.FC<{ hour: Hour; skeleton: boolean }> = ({ hour, skeleton }) => {
  const F = useCurrentFrame();
  const { camera, scene, gl, advance, invalidate } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);

  const [handle] = useState(() => delayRender("skies and textures"));
  useEffect(() => {
    (async () => {
      try { await W.load(); } catch (e) { console.error(e); }
      advance(performance.now());
      requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); });
    })();
  }, [W, handle, advance]);

  const s = doorCam(F);
  const cp = new THREE.Vector3(...s.pos);
  const tp = new THREE.Vector3(...s.target);
  const fwd = tp.clone().sub(cp).normalize();
  const up = new THREE.Vector3(0, 1, 0).applyAxisAngle(fwd, THREE.MathUtils.degToRad(s.roll));
  cam.position.copy(cp);
  cam.up.copy(up);
  cam.lookAt(tp);
  cam.fov = s.fov;
  cam.near = 0.05;
  cam.far = 500;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();

  const e = W.update(F, cam, { a: hour });

  const camD = W.chars.worldToLocal(cam.position.clone());
  const qInv = W.chars.getWorldQuaternion(new THREE.Quaternion()).invert();
  const keyD = new THREE.Vector3(...e.character.key.dir).applyQuaternion(qInv);
  const env: Env = {
    cam: [camD.x, camD.y, camD.z],
    light: [keyD.x, keyD.y, keyD.z],
    shadow: e.character.shadow,
    shadowStrength: e.character.shadowStrength,
    shadowLength: e.character.shadowLength,
  };

  useLayoutEffect(() => {
    const gs = POSES.map((c) => {
      const g = buildCharacter(c.pose(F), c.style, env);
      if (skeleton) addSkeletonOverlay(g);
      return g;
    });
    gs.forEach((g) => W.chars.add(g));
    W.siteLight(W.chars, e);
    invalidate();
    return () => gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); });
  });

  return null;
};

const Captions: React.FC = () => {
  const F = useCurrentFrame();
  const line = CHUNKS.find((l) => F >= l[0].f0 - 2 && F <= l[l.length - 1].f1 + 10);
  if (!line) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 460, pointerEvents: "none" }}>
      <div
        dir="rtl"
        style={{
          maxWidth: 920,
          textAlign: "center",
          fontFamily: "Tahoma, Arial, sans-serif",
          fontSize: 72,
          lineHeight: 1.3,
          fontWeight: 900,
        }}
      >
        {line.map((w, i) => {
          const on = F >= w.f0 && F <= w.f1 + 2;
          const shown = F >= w.f0;
          return (
            <span
              key={i}
              style={{
                color: on ? "#ffd23a" : "#ffffff",
                opacity: shown ? 1 : 0.25,
                WebkitTextStroke: "10px #1a1010",
                paintOrder: "stroke",
                marginLeft: 18,
                display: "inline-block",
                transform: `scale(${on ? 1.08 : 1})`,
              }}
            >
              {w.t}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const DoorwayShort: React.FC<DoorwayProps> = ({ hour = "afternoon", skeleton, captions = true }) => (
  <AbsoluteFill style={{ backgroundColor: "#cfe3f2" }}>
    <Audio src={staticFile("audio/doorway_voice.wav")} />
    <ThreeCanvas width={WIDTH} height={HEIGHT} shadows gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }} camera={{ fov: 50, near: 0.05, far: 500 }}>
      <Inner hour={hour} skeleton={skeleton ?? skeletonDebugDefault()} />
    </ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 64%, rgba(30,20,10,0.24) 100%)", pointerEvents: "none" }} />
    {captions && <Captions />}
  </AbsoluteFill>
);
