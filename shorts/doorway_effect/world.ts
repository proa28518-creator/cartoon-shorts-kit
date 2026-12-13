// Doorway Effect · THE WORLD: Apartment + Mind Cutaway + Lighting + Animated Props. Metres.
import * as THREE from "three";
import { staticFile } from "remotion";
import { inkOutline, INK } from "../../kit/ink";
import { texBase, texturesReady } from "../../kit/materials";
import { applySiteLight } from "../../kit/character/paint";
import { ramp } from "../../kit/character/motion";
import { mountLights, skyUrls, type Hour, type Lights } from "./lights";
import { buildApartment, buildMindCutaway, buildThoughtOrb } from "./props";
import { heroPose } from "./acting";
import { D_SCALE, BIN_AT, MIND_Y, GLASS_AT, BEATS } from "./layout";

export type HourMix = { a: Hour; b?: Hour; k?: number };
export type World = ReturnType<typeof mountWorld>;

export const mountWorld = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  texBase(staticFile("tex/"));
  gl.toneMapping = THREE.NeutralToneMapping;
  gl.toneMappingExposure = 1.0;
  gl.localClippingEnabled = true;

  const root = new THREE.Group();
  const L: Lights = mountLights(scene, gl);

  const apt = buildApartment();
  const mind = buildMindCutaway();
  const orb = buildThoughtOrb();
  root.add(apt.g, mind.g, orb);

  // Sound-wave rings for "speak aloud" beat
  const rings = [0, 1, 2].map(() => {
    const m = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.025, 10, 28),
      new THREE.MeshBasicMaterial({ color: "#ffd23a", transparent: true, opacity: 0 })
    );
    root.add(m);
    return m;
  });

  // Glowing link ribbon (Hero orb -> Kitchen glass)
  const ribbonMat = new THREE.MeshBasicMaterial({ color: "#7bf1c8", transparent: true, opacity: 0.9 });
  const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 8), ribbonMat);
  ribbon.visible = false;
  root.add(ribbon);

  root.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).receiveShadow = true; });
  inkOutline(apt.g, { width: 0.018, min: 2.5, max: 6 });
  inkOutline(mind.g, { width: 0.02, min: 2.5, max: 6 });
  scene.add(root);

  const chars = new THREE.Group();
  chars.scale.setScalar(D_SCALE);
  root.add(chars);

  return {
    root,
    L,
    chars,
    load: async () => { await L.load(skyUrls(staticFile)); await texturesReady(); },
    update: (F: number, cam: THREE.PerspectiveCamera, h: HourMix) => {
      const t = F / 30;
      const e = L.blend(h.a, h.b ?? h.a, h.k ?? 0);
      L.light.fit(cam, 14, 8);
      scene.userData.camera = cam;
      INK.color.set("#24140c");

      // Living elements: fan & curtains
      apt.fan.rotation.y = t * 4.2;
      apt.curtainL.rotation.z = 0.04 * Math.sin(t * 2.1);
      apt.curtainR.rotation.z = -0.04 * Math.sin(t * 2.1 + 0.5);

      // Threshold color: amber normally, bright green when hero carries solid orb safely
      const safe = ramp(F, 1479, 1495);
      apt.thresholdMat.color.set("#f6c445").lerp(new THREE.Color("#4ade80"), safe);
      apt.thresholdMat.emissive.copy(apt.thresholdMat.color);

      // Mind Cutaway FILE 01 vault lid slam at f535
      const openK = 1 - ramp(F, BEATS.fileSlam - 12, BEATS.fileSlam);
      mind.f1LidPivot.rotation.y = -openK * 1.45;

      // Thought-orb position & visibility across all beats
      const hp = heroPose(F);
      const hx = hp.hips[0] * D_SCALE, hy = hp.hips[1] * D_SCALE, hz = hp.hips[2] * D_SCALE;
      const bob = 0.05 * Math.sin(t * 3.5);
      orb.visible = true;
      orb.scale.setScalar(1);

      if (F < 120) {
        orb.position.set(hx, hy + 1.35 + bob, hz);
      } else if (F < 145) {
        const k = ramp(F, 120, 145);
        orb.position.set(hx, hy + 1.35 + k * 0.4, hz);
        orb.scale.setScalar(Math.max(0.01, 1 - k));
        if (k > 0.95) orb.visible = false;
      } else if (F < 358) {
        orb.visible = false;
      } else if (F < 684) {
        const dropK = ramp(F, 540, 680);
        orb.position.set(-0.2 + dropK * (BIN_AT[0] + 0.2), MIND_Y + 1.35 - dropK * 0.65, 0.1);
      } else if (F < 760) {
        const k = ramp(F, 684, 720);
        orb.position.set(BIN_AT[0], MIND_Y + 0.7 - k * 0.45, BIN_AT[2]);
        orb.scale.setScalar(Math.max(0.01, 1 - k * 0.8));
      } else if (F < 918) {
        orb.visible = false;
      } else if (F < 1320) {
        const pop = ramp(F, 918, 932);
        orb.scale.setScalar(0.2 + 0.8 * pop);
        orb.position.set(hx, hy + 1.35 + bob, hz);
      } else if (F < 1565) {
        const hold = ramp(F, 1320, 1340);
        orb.position.set(hx, hy + 1.35 * (1 - hold) + 0.45 * hold, hz + 0.28 * hold);
      } else {
        orb.position.set(hx, hy + 1.35 + bob, hz);
      }

      // Sound-wave rings during "speak aloud" (f1060..1250)
      const speakOn = F >= 1060 && F <= 1250;
      rings.forEach((r, idx) => {
        r.visible = speakOn;
        if (speakOn) {
          const ph = ((F - 1060 + idx * 14) % 42) / 42;
          r.position.set(hx + 0.35 + ph * 0.7, hy + 0.95, hz + 0.15);
          r.rotation.y = Math.PI / 2;
          r.scale.setScalar(0.4 + ph * 1.1);
          (r.material as THREE.MeshBasicMaterial).opacity = (1 - ph) * 0.85;
        }
      });

      // Glowing ribbon link (f1380..1478)
      const linkOn = F >= 1380 && F <= 1478;
      ribbon.visible = linkOn;
      if (linkOn) {
        const p0 = orb.position.clone();
        const p1 = new THREE.Vector3(GLASS_AT[0], GLASS_AT[1] + 0.12, GLASS_AT[2]);
        const mid = p0.clone().add(p1).multiplyScalar(0.5);
        ribbon.position.copy(mid);
        ribbon.scale.set(1, p0.distanceTo(p1), 1);
        ribbon.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize());
      }

      return { ...e, night: 0 };
    },
    siteLight: (group: THREE.Object3D, e: { character: { color: string; ambient: string } }) => {
      applySiteLight(group, { color: e.character.color, ambient: e.character.ambient, lamps: [] });
    },
  };
};
