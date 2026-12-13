// Doorway Effect · SET PIECES & PROPS (metres).
import * as THREE from "three";
import { paintedWood, paintedMetal, flatPaint } from "../../kit/painted_wood";
import { roundedBox } from "../../kit/materials";
import {
  ROOM_H, DOOR_X, DOOR_HALF_W, DOOR_H,
  SOFA, COFFEE_TABLE, COUNTER, GLASS_AT, FRIDGE,
  MIND_Y, FILE_01_AT, FILE_02_AT, BIN_AT,
} from "./layout";

function makeSign(text: string, bg: string, fg: string, w = 0.72, h = 0.24): THREE.Mesh {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 170;
  const g = c.getContext("2d")!;
  g.fillStyle = bg;
  g.fillRect(0, 0, 512, 170);
  g.strokeStyle = "#1f1410";
  g.lineWidth = 14;
  g.strokeRect(7, 7, 498, 156);
  g.fillStyle = fg;
  g.font = "900 72px Arial, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 256, 88);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.65, metalness: 0 });
  const m = new THREE.Mesh(roundedBox(w, h, 0.04, 0.01), mat);
  m.castShadow = true;
  return m;
}

export function buildApartment() {
  const g = new THREE.Group();

  // Floors: Living Room (warm oak) and Kitchen (cream/sage tiles)
  const woodFloor = paintedWood({ base: "#c88d55", width: 0.22, seamWidth: 0.02, seed: 11 });
  const lrFloor = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.12, 5.8), woodFloor);
  lrFloor.position.set(-2.4, -0.06, 0);
  lrFloor.receiveShadow = true;
  g.add(lrFloor);

  const tileMat = flatPaint("#e4ece8", 0.55);
  const kFloor = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.12, 5.8), tileMat);
  kFloor.position.set(2.4, -0.06, 0);
  kFloor.receiveShadow = true;
  g.add(kFloor);

  // Rug in Living Room (sits 4 cm above floor to prevent z-fighting)
  const rug = new THREE.Mesh(roundedBox(2.4, 0.03, 1.8, 0.01), flatPaint("#d95d39", 0.85));
  rug.position.set(-2.9, 0.055, 0.25);
  g.add(rug);

  // Back walls (Living Room warm cream, Kitchen soft mint)
  const lrBack = new THREE.Mesh(new THREE.BoxGeometry(4.8, ROOM_H, 0.16), flatPaint("#f3e5cc", 0.78));
  lrBack.position.set(-2.4, ROOM_H / 2, -2.8);
  g.add(lrBack);

  const kBack = new THREE.Mesh(new THREE.BoxGeometry(4.8, ROOM_H, 0.16), flatPaint("#dcece5", 0.72));
  kBack.position.set(2.4, ROOM_H / 2, -2.8);
  g.add(kBack);

  // Living Room window + animated curtains
  const winFrame = new THREE.Mesh(roundedBox(1.5, 1.35, 0.12, 0.02), flatPaint("#fff9ef", 0.5));
  winFrame.position.set(-2.8, 1.65, -2.7);
  g.add(winFrame);
  const winGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 1.18), new THREE.MeshBasicMaterial({ color: "#bfe8ff" }));
  winGlass.position.set(-2.8, 1.65, -2.63);
  g.add(winGlass);

  const curtainL = new THREE.Mesh(roundedBox(0.32, 1.5, 0.08, 0.02), flatPaint("#3f7cac", 0.85));
  curtainL.position.set(-3.48, 1.62, -2.56);
  const curtainR = curtainL.clone();
  curtainR.position.set(-2.12, 1.62, -2.56);
  g.add(curtainL, curtainR);

  // Ceiling fan (living element)
  const fan = new THREE.Group();
  fan.position.set(-2.4, 2.82, -0.3);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.14, 14), paintedMetal("#4f5866"));
  fan.add(hub);
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Mesh(roundedBox(0.65, 0.02, 0.14, 0.005), paintedWood({ base: "#7c4d2b", seed: i + 3 }));
    b.position.x = 0.36;
    const arm = new THREE.Group();
    arm.rotation.y = (i * Math.PI) / 2;
    arm.add(b);
    fan.add(arm);
  }
  g.add(fan);

  // Sofa
  const sofaMat = flatPaint("#e07a3c", 0.82);
  const sofaBase = new THREE.Mesh(roundedBox(SOFA.w, SOFA.seatH, SOFA.d, 0.04), sofaMat);
  sofaBase.position.set(SOFA.at[0], SOFA.seatH / 2, SOFA.at[1]);
  sofaBase.castShadow = true;
  const sofaBack = new THREE.Mesh(roundedBox(SOFA.w, 0.55, 0.22, 0.04), sofaMat);
  sofaBack.position.set(SOFA.at[0], SOFA.seatH + 0.24, SOFA.at[1] - SOFA.d / 2 + 0.11);
  sofaBack.castShadow = true;
  g.add(sofaBase, sofaBack);

  // Coffee table
  const tableMat = paintedWood({ base: "#8b5a2b", seed: 22 });
  const tableTop = new THREE.Mesh(roundedBox(COFFEE_TABLE.w, 0.06, COFFEE_TABLE.d, 0.02), tableMat);
  tableTop.position.set(COFFEE_TABLE.at[0], COFFEE_TABLE.h, COFFEE_TABLE.at[1]);
  tableTop.castShadow = true;
  g.add(tableTop);

  // Dividing Doorway wall at x = DOOR_X (with central opening)
  const wallMat = flatPaint("#efe3cf", 0.75);
  const topWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, ROOM_H - DOOR_H, 5.8), wallMat);
  topWall.position.set(DOOR_X, DOOR_H + (ROOM_H - DOOR_H) / 2, 0);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, DOOR_H, 2.8 - DOOR_HALF_W), wallMat);
  leftWall.position.set(DOOR_X, DOOR_H / 2, -(DOOR_HALF_W + (2.8 - DOOR_HALF_W) / 2));
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, DOOR_H, 2.8 - DOOR_HALF_W), wallMat);
  rightWall.position.set(DOOR_X, DOOR_H / 2, DOOR_HALF_W + (2.8 - DOOR_HALF_W) / 2);
  g.add(topWall, leftWall, rightWall);

  // Doorframe + glowing threshold strip
  const frameMat = paintedWood({ base: "#6e4425", seed: 5 });
  const jambL = new THREE.Mesh(roundedBox(0.26, DOOR_H, 0.1, 0.015), frameMat);
  jambL.position.set(DOOR_X, DOOR_H / 2, -DOOR_HALF_W);
  const jambR = jambL.clone();
  jambR.position.set(DOOR_X, DOOR_H / 2, DOOR_HALF_W);
  const lintel = new THREE.Mesh(roundedBox(0.26, 0.12, DOOR_HALF_W * 2 + 0.1, 0.015), frameMat);
  lintel.position.set(DOOR_X, DOOR_H + 0.04, 0);
  g.add(jambL, jambR, lintel);

  const thresholdMat = new THREE.MeshStandardMaterial({ color: "#f6c445", emissive: "#f6c445", emissiveIntensity: 0.35, roughness: 0.4 });
  const threshold = new THREE.Mesh(roundedBox(0.18, 0.045, DOOR_HALF_W * 2, 0.01), thresholdMat);
  threshold.position.set(DOOR_X, 0.045, 0);
  g.add(threshold);

  // Kitchen Counter, Glass of Water, Fridge
  const counterW = COUNTER.x1 - COUNTER.x0;
  const counterBody = new THREE.Mesh(roundedBox(counterW, COUNTER.h, COUNTER.d, 0.02), flatPaint("#f7f4ec", 0.6));
  counterBody.position.set((COUNTER.x0 + COUNTER.x1) / 2, COUNTER.h / 2, COUNTER.z);
  counterBody.castShadow = true;
  const counterTop = new THREE.Mesh(roundedBox(counterW + 0.06, 0.06, COUNTER.d + 0.06, 0.015), paintedWood({ base: "#a97142", seed: 9 }));
  counterTop.position.set((COUNTER.x0 + COUNTER.x1) / 2, COUNTER.h + 0.02, COUNTER.z);
  g.add(counterBody, counterTop);

  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.045, 0.15, 16),
    new THREE.MeshStandardMaterial({ color: "#79d4ff", emissive: "#2da8ff", emissiveIntensity: 0.25, roughness: 0.15, metalness: 0.1 })
  );
  glass.position.set(GLASS_AT[0], GLASS_AT[1] + 0.125, GLASS_AT[2]);
  g.add(glass);

  const fridge = new THREE.Mesh(roundedBox(FRIDGE.w, FRIDGE.h, FRIDGE.d, 0.04), flatPaint("#c8dce4", 0.38));
  fridge.position.set(FRIDGE.at[0], FRIDGE.h / 2, FRIDGE.at[1]);
  fridge.castShadow = true;
  g.add(fridge);

  // Signs in English (per references/production_sheet.md)
  const sLR = makeSign("LIVING ROOM", "#fff7e6", "#2a1e16", 0.9, 0.26);
  sLR.position.set(-1.3, 2.25, -2.68);
  const sK = makeSign("KITCHEN", "#fff7e6", "#1d4d3e", 0.8, 0.26);
  sK.position.set(2.4, 2.25, -2.68);
  const sW = makeSign("WATER", "#3bb3f5", "#ffffff", 0.56, 0.2);
  sW.position.set(GLASS_AT[0], 1.55, -2.68);
  const sS1 = makeSign("SCENE 01", "#f4b942", "#1e1610", 0.62, 0.2);
  sS1.position.set(DOOR_X - 0.14, 2.48, 0);
  sS1.rotation.y = -Math.PI / 2;
  const sS2 = makeSign("SCENE 02", "#5ec29f", "#10241c", 0.62, 0.2);
  sS2.position.set(DOOR_X + 0.14, 2.48, 0);
  sS2.rotation.y = Math.PI / 2;
  g.add(sLR, sK, sW, sS1, sS2);

  return { g, fan, curtainL, curtainR, thresholdMat, glass };
}

export function buildMindCutaway() {
  const g = new THREE.Group();
  g.position.set(0, MIND_Y, 0);

  // Stylized glowing platform
  const floor = new THREE.Mesh(roundedBox(7.2, 0.16, 4.8, 0.04), flatPaint("#2b365e", 0.55));
  floor.position.set(0, -0.08, 0);
  floor.receiveShadow = true;
  g.add(floor);

  const back = new THREE.Mesh(new THREE.BoxGeometry(7.2, 3.6, 0.14), flatPaint("#344478", 0.65));
  back.position.set(0, 1.8, -2.2);
  g.add(back);

  // Giant FILE 01 hinged vault folder
  const file01 = new THREE.Group();
  file01.position.set(FILE_01_AT[0], 0, FILE_01_AT[2]);
  const f1Back = new THREE.Mesh(roundedBox(1.15, 1.55, 0.08, 0.02), flatPaint("#f2b84b", 0.55));
  f1Back.position.set(0, 0.85, -0.15);
  const f1LidPivot = new THREE.Group();
  f1LidPivot.position.set(-0.55, 0.85, 0);
  const f1Lid = new THREE.Mesh(roundedBox(1.15, 1.55, 0.08, 0.02), flatPaint("#ffd166", 0.5));
  f1Lid.position.set(0.55, 0, 0.15);
  const f1Sign = makeSign("FILE 01", "#202845", "#ffd166", 0.72, 0.24);
  f1Sign.position.set(0.55, 0.2, 0.21);
  f1LidPivot.add(f1Lid, f1Sign);
  file01.add(f1Back, f1LidPivot);
  g.add(file01);

  // FILE 02 folder
  const file02 = new THREE.Mesh(roundedBox(1.05, 1.45, 0.18, 0.02), flatPaint("#4cc9a0", 0.55));
  file02.position.set(FILE_02_AT[0] + 0.8, 0.8, -0.4);
  const f2Sign = makeSign("FILE 02", "#14382c", "#7bf1c8", 0.68, 0.22);
  f2Sign.position.set(FILE_02_AT[0] + 0.8, 1.0, -0.28);
  g.add(file02, f2Sign);

  // CLOSED bin
  const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.65, 16), paintedMetal("#4e5a78"));
  bin.position.set(BIN_AT[0], 0.34, BIN_AT[2]);
  const binSign = makeSign("CLOSED", "#c93b3b", "#ffffff", 0.58, 0.2);
  binSign.position.set(BIN_AT[0], 0.36, BIN_AT[2] + 0.42);
  g.add(bin, binSign);

  return { g, f1LidPivot };
}

export function buildThoughtOrb(): THREE.Group {
  const g = new THREE.Group();
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 20, 16),
    new THREE.MeshStandardMaterial({ color: "#72d8ff", emissive: "#32b5ff", emissiveIntensity: 0.7, roughness: 0.2, transparent: true, opacity: 0.9 })
  );
  const miniGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.045, 0.14, 12),
    new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#a6ebff", emissiveIntensity: 0.5 })
  );
  g.add(sphere, miniGlass);
  return g;
}
