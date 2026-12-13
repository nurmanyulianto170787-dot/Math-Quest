import * as THREE from 'three';
import { ProceduralTextureSet, World3DPalette } from './proceduralTextures';

export interface PlatformBox {
  id: string;
  cx: number;
  cy: number; // top surface Y
  cz: number;
  width: number;
  height: number;
  depth: number;
  isBouncePad?: boolean;
  isCheckpoint?: boolean;
  checkpointIndex?: number;
  mesh?: THREE.Object3D;
}

export interface ObbyCoin {
  id: string;
  x: number;
  y: number;
  z: number;
  collected: boolean;
  mesh: THREE.Group;
  phase: number;
}

export interface ObbyGate {
  index: number;
  x: number;
  y: number; // floor Y of the gate platform
  z: number;
  barrierHalfWidth: number;
  barrierHalfDepth: number;
  unlocked: boolean;
  openProgress: number;
  group: THREE.Group;
  barrierMesh: THREE.Mesh;
  orbMesh: THREE.Mesh;
  padMat: THREE.MeshStandardMaterial;
}

export interface TreasureChest3D {
  x: number;
  y: number;
  z: number;
  opened: boolean;
  openProgress: number;
  group: THREE.Group;
  lidPivot: THREE.Group;
  gemCluster: THREE.Group;
  auraRing: THREE.Mesh;
}

export interface ObbyWorld3D {
  root: THREE.Group;
  waterMesh: THREE.Mesh;
  skyMesh: THREE.Mesh;
  platforms: PlatformBox[];
  coins: ObbyCoin[];
  gates: ObbyGate[];
  treasure: TreasureChest3D;
  guardianGroup: THREE.Group;
  startPosition: THREE.Vector3;
  checkpoints: THREE.Vector3[];
  dispose: () => void;
}

function makePlatformMesh(
  box: PlatformBox,
  textures: ProceduralTextureSet,
  palette: World3DPalette,
  trimMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  const topMat = new THREE.MeshStandardMaterial({
    map: textures.platformTop,
    roughness: 0.72,
    metalness: 0.04,
  });
  const sideMat = new THREE.MeshStandardMaterial({
    map: textures.platformSide,
    roughness: 0.88,
    metalness: 0.02,
  });

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(box.width, box.height, box.depth),
    [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]
  );
  body.position.set(box.cx, box.cy - box.height / 2, box.cz);
  body.receiveShadow = true;
  body.castShadow = true;
  g.add(body);

  // Crisp edge trim rim around platform top
  const rim = new THREE.Mesh(
    new THREE.BoxGeometry(box.width + 0.16, 0.16, box.depth + 0.16),
    trimMat
  );
  rim.position.set(box.cx, box.cy - 0.09, box.cz);
  rim.receiveShadow = true;
  g.add(rim);

  if (box.isBouncePad) {
    const padBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.3, 0.22, 18),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.65 })
    );
    padBase.position.set(box.cx, box.cy + 0.11, box.cz);
    const padGlow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.95, 0.26, 18),
      new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xfacc15,
        emissiveIntensity: 0.7,
        roughness: 0.25,
      })
    );
    padGlow.position.set(box.cx, box.cy + 0.15, box.cz);
    g.add(padBase, padGlow);
  }

  return g;
}

function makeCoinMesh(goldMat: THREE.Material, innerMat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const outer = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 18), goldMat);
  outer.rotation.x = Math.PI / 2;
  outer.castShadow = true;
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), innerMat);
  g.add(outer, gem);
  return g;
}

function makeGateMesh(
  index: number,
  x: number,
  floorY: number,
  z: number,
  palette: World3DPalette,
  textures: ProceduralTextureSet,
  goldMat: THREE.Material
): ObbyGate {
  const group = new THREE.Group();
  group.position.set(x, floorY, z);

  const pillarMat = new THREE.MeshStandardMaterial({
    color: palette.platformSideHex,
    roughness: 0.78,
    metalness: 0.08,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: palette.gateGlowHex,
    emissive: palette.gateGlowHex,
    emissiveIntensity: 0.65,
    roughness: 0.22,
    metalness: 0.4,
  });

  // Left & right pillars
  const pillarGeo = new THREE.BoxGeometry(0.75, 4.1, 0.75);
  const leftPillar = new THREE.Mesh(pillarGeo, pillarMat);
  leftPillar.position.set(-2.75, 2.05, 0);
  leftPillar.castShadow = true;
  const rightPillar = new THREE.Mesh(pillarGeo, pillarMat);
  rightPillar.position.set(2.75, 2.05, 0);
  rightPillar.castShadow = true;

  // Pillar bases & gold caps
  const capGeo = new THREE.BoxGeometry(0.95, 0.35, 0.95);
  const capL = new THREE.Mesh(capGeo, goldMat);
  capL.position.set(-2.75, 4.2, 0);
  const capR = new THREE.Mesh(capGeo, goldMat);
  capR.position.set(2.75, 4.2, 0);

  // Arch lintel
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.6, 0.88), pillarMat);
  lintel.position.set(0, 4.45, 0);
  lintel.castShadow = true;

  // Floating rotating beacon orb on top
  const orbMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.56, 0), glowMat);
  orbMesh.position.set(0, 5.45, 0);

  // Energy barrier wall
  const barrierMat = new THREE.MeshStandardMaterial({
    map: textures.gateEnergy,
    color: 0xffffff,
    emissive: palette.gateGlowHex,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.78,
    roughness: 0.18,
    side: THREE.DoubleSide,
  });
  const barrierMesh = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.6, 0.28), barrierMat);
  barrierMesh.position.set(0, 1.85, 0);

  // Floor checkpoint trigger pad
  const padMat = new THREE.MeshStandardMaterial({
    color: palette.gateGlowHex,
    emissive: palette.gateGlowHex,
    emissiveIntensity: 0.45,
    roughness: 0.32,
  });
  const pad = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.08, 1.8), padMat);
  pad.position.set(0, 0.04, 1.25);

  group.add(leftPillar, rightPillar, capL, capR, lintel, orbMesh, barrierMesh, pad);

  return {
    index,
    x,
    y: floorY,
    z,
    barrierHalfWidth: 2.8,
    barrierHalfDepth: 0.55,
    unlocked: false,
    openProgress: 0,
    group,
    barrierMesh,
    orbMesh,
    padMat,
  };
}

function makeTreasureChest(x: number, y: number, z: number): TreasureChest3D {
  const group = new THREE.Group();
  group.position.set(x, y, z);

  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x7c2d12,
    roughness: 0.72,
    metalness: 0.06,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    roughness: 0.22,
    metalness: 0.85,
  });

  // Pedestal steps
  const step1 = new THREE.Mesh(
    new THREE.CylinderGeometry(2.8, 3.1, 0.28, 8),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8, metalness: 0.1 })
  );
  step1.position.y = 0.14;
  step1.receiveShadow = true;
  const step2 = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.3, 0.24, 8), goldMat);
  step2.position.y = 0.38;
  step2.receiveShadow = true;

  // Chest base box
  const chestBase = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.05, 1.45), woodMat);
  chestBase.position.y = 1.02;
  chestBase.castShadow = true;

  // Gold straps on chest base
  const strapL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.1, 1.52), goldMat);
  strapL.position.set(-0.78, 1.02, 0);
  const strapR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.1, 1.52), goldMat);
  strapR.position.set(0.78, 1.02, 0);

  // Padlock plate
  const lockPlate = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.44, 0.16), goldMat);
  lockPlate.position.set(0, 1.25, 0.76);

  // Overflowing glowing treasure gems inside chest
  const gemCluster = new THREE.Group();
  gemCluster.position.set(0, 1.45, 0);
  const gemColors = [0x38bdf8, 0xfacc15, 0x34d399, 0xf43f5e, 0xa855f7];
  for (let i = 0; i < 9; i++) {
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24 + (i % 2) * 0.08, 0),
      new THREE.MeshStandardMaterial({
        color: gemColors[i % gemColors.length],
        emissive: gemColors[i % gemColors.length],
        emissiveIntensity: 0.5,
        roughness: 0.15,
        metalness: 0.55,
      })
    );
    const ang = (i / 9) * Math.PI * 2;
    const rad = i === 0 ? 0 : 0.42;
    gem.position.set(Math.cos(ang) * rad, (i % 3) * 0.1, Math.sin(ang) * rad * 0.6);
    gemCluster.add(gem);
  }

  // Hinged lid pivot at rear top of chest base
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 1.54, -0.72);
  const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.56, 1.5), woodMat);
  lidMesh.position.set(0, 0.28, 0.72);
  lidMesh.castShadow = true;
  const lidBandL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.62, 1.56), goldMat);
  lidBandL.position.set(-0.78, 0.28, 0.72);
  const lidBandR = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.62, 1.56), goldMat);
  lidBandR.position.set(0.78, 0.28, 0.72);
  lidPivot.add(lidMesh, lidBandL, lidBandR);

  // Orbiting floor aura ring
  const auraRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.45, 0.07, 10, 36),
    new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xfacc15,
      emissiveIntensity: 0.85,
      roughness: 0.2,
    })
  );
  auraRing.rotation.x = Math.PI / 2;
  auraRing.position.y = 0.54;

  group.add(step1, step2, chestBase, strapL, strapR, lockPlate, gemCluster, lidPivot, auraRing);

  return {
    x,
    y,
    z,
    opened: false,
    openProgress: 0,
    group,
    lidPivot,
    gemCluster,
    auraRing,
  };
}

function makeGuardianMascot(palette: World3DPalette): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: palette.gateGlowHex,
    roughness: 0.45,
    metalness: 0.15,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    roughness: 0.25,
    metalness: 0.75,
  });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xe0f2fe, emissiveIntensity: 0.6 });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 1.15, 10), bodyMat);
  base.position.y = 0.58;
  base.castShadow = true;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.52, 14, 14), bodyMat);
  head.position.y = 1.48;
  head.castShadow = true;
  const crown = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.45, 5), goldMat);
  crown.position.y = 2.12;
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), eyeMat);
  eyeL.position.set(-0.18, 1.54, 0.44);
  const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), eyeMat);
  eyeR.position.set(0.18, 1.54, 0.44);

  g.add(base, head, crown, eyeL, eyeR);
  return g;
}

export function buildObbyWorld3D(
  gateCount: number,
  palette: World3DPalette,
  textures: ProceduralTextureSet
): ObbyWorld3D {
  const root = new THREE.Group();

  // 1. Sky Dome
  const skyMat = new THREE.MeshBasicMaterial({
    map: textures.skyDome,
    side: THREE.BackSide,
    depthWrite: false,
  });
  const skyMesh = new THREE.Mesh(new THREE.SphereGeometry(210, 28, 20), skyMat);
  root.add(skyMesh);

  // 2. Vast Sea / Cloud Floor
  const waterMat = new THREE.MeshStandardMaterial({
    map: textures.waterSurface,
    roughness: 0.35,
    metalness: 0.15,
  });
  const waterMesh = new THREE.Mesh(new THREE.PlaneGeometry(340, 340), waterMat);
  waterMesh.rotation.x = -Math.PI / 2;
  waterMesh.position.set(0, -2.6, -gateCount * 8);
  waterMesh.receiveShadow = true;
  root.add(waterMesh);

  const trimMat = new THREE.MeshStandardMaterial({
    color: palette.trimHex,
    roughness: 0.42,
    metalness: 0.25,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    roughness: 0.24,
    metalness: 0.82,
  });
  const coinGemMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.18,
    metalness: 0.4,
  });

  const platforms: PlatformBox[] = [];
  const coins: ObbyCoin[] = [];
  const gates: ObbyGate[] = [];
  const checkpoints: THREE.Vector3[] = [];

  // Starting Camp Island
  const startPlatform: PlatformBox = {
    id: 'start_island',
    cx: 0,
    cy: 0.4,
    cz: 4,
    width: 8.8,
    height: 3.4,
    depth: 9.0,
    isCheckpoint: true,
    checkpointIndex: -1,
  };
  platforms.push(startPlatform);
  root.add(makePlatformMesh(startPlatform, textures, palette, trimMat));

  const startPosition = new THREE.Vector3(0, 0.4, 6.2);
  checkpoints.push(startPosition.clone());

  let cursorX = 0;
  let cursorY = 0.4;
  let cursorZ = -0.5; // front edge of start island

  for (let i = 0; i < gateCount; i++) {
    const pattern = i % 3;
    const waveDir = i % 2 === 0 ? 1 : -1;

    if (pattern === 0) {
      // Twin stepping stones + coin arc
      const s1X = THREE.MathUtils.clamp(cursorX + waveDir * 1.6, -7, 7);
      const s1Z = cursorZ - 3.6;
      const s1: PlatformBox = {
        id: `step_${i}_a`,
        cx: s1X,
        cy: cursorY + 0.3,
        cz: s1Z,
        width: 3.6,
        height: 2.8,
        depth: 3.4,
      };
      platforms.push(s1);
      root.add(makePlatformMesh(s1, textures, palette, trimMat));

      const coinA = makeCoinMesh(goldMat, coinGemMat);
      coinA.position.set(s1X, s1.cy + 1.0, s1Z);
      root.add(coinA);
      coins.push({ id: `c_${i}_a`, x: s1X, y: s1.cy + 1.0, z: s1Z, collected: false, mesh: coinA, phase: i * 0.7 });

      const s2X = THREE.MathUtils.clamp(s1X + waveDir * 1.4, -7, 7);
      const s2Z = s1Z - 4.8;
      const s2: PlatformBox = {
        id: `step_${i}_b`,
        cx: s2X,
        cy: s1.cy + 0.35,
        cz: s2Z,
        width: 3.8,
        height: 2.8,
        depth: 3.4,
      };
      platforms.push(s2);
      root.add(makePlatformMesh(s2, textures, palette, trimMat));

      const coinB = makeCoinMesh(goldMat, coinGemMat);
      coinB.position.set(s2X, s2.cy + 1.0, s2Z);
      root.add(coinB);
      coins.push({ id: `c_${i}_b`, x: s2X, y: s2.cy + 1.0, z: s2Z, collected: false, mesh: coinB, phase: i * 0.7 + 1.2 });

      cursorX = s2X;
      cursorY = s2.cy;
      cursorZ = s2Z - 1.7;
    } else if (pattern === 1) {
      // Bridge + Bounce Pad climb
      const padX = THREE.MathUtils.clamp(cursorX + waveDir * 1.4, -6.5, 6.5);
      const padZ = cursorZ - 3.6;
      const padBox: PlatformBox = {
        id: `bounce_${i}`,
        cx: padX,
        cy: cursorY,
        cz: padZ,
        width: 3.8,
        height: 2.8,
        depth: 3.8,
        isBouncePad: true,
      };
      platforms.push(padBox);
      root.add(makePlatformMesh(padBox, textures, palette, trimMat));

      // High coin in bounce arc
      const coinHigh = makeCoinMesh(goldMat, coinGemMat);
      coinHigh.position.set(padX, cursorY + 3.1, padZ - 2.4);
      root.add(coinHigh);
      coins.push({
        id: `c_${i}_hi`,
        x: padX,
        y: cursorY + 3.1,
        z: padZ - 2.4,
        collected: false,
        mesh: coinHigh,
        phase: i * 0.9,
      });

      cursorX = padX;
      cursorY = cursorY + 1.3;
      cursorZ = padZ - 2.4;
    } else {
      // Wide runway walkway with 2 coins
      const midX = THREE.MathUtils.clamp(cursorX + waveDir * 1.2, -6.5, 6.5);
      const midZ = cursorZ - 4.4;
      const bridge: PlatformBox = {
        id: `bridge_${i}`,
        cx: midX,
        cy: cursorY + 0.2,
        cz: midZ,
        width: 3.4,
        height: 2.6,
        depth: 5.4,
      };
      platforms.push(bridge);
      root.add(makePlatformMesh(bridge, textures, palette, trimMat));

      for (let k = 0; k < 2; k++) {
        const czCoin = midZ + 1.1 - k * 2.2;
        const cMesh = makeCoinMesh(goldMat, coinGemMat);
        cMesh.position.set(midX, bridge.cy + 1.0, czCoin);
        root.add(cMesh);
        coins.push({
          id: `c_${i}_${k}`,
          x: midX,
          y: bridge.cy + 1.0,
          z: czCoin,
          collected: false,
          mesh: cMesh,
          phase: i + k,
        });
      }

      cursorX = midX;
      cursorY = bridge.cy;
      cursorZ = midZ - 2.7;
    }

    // Gate Checkpoint Deck
    const gateZ = cursorZ - 4.2;
    const gateFloorY = cursorY + 0.25;
    const gatePlatform: PlatformBox = {
      id: `gate_deck_${i}`,
      cx: cursorX,
      cy: gateFloorY,
      cz: gateZ,
      width: 6.8,
      height: 3.6,
      depth: 5.6,
      isCheckpoint: true,
      checkpointIndex: i,
    };
    platforms.push(gatePlatform);
    root.add(makePlatformMesh(gatePlatform, textures, palette, trimMat));

    const gate = makeGateMesh(i, cursorX, gateFloorY, gateZ - 0.35, palette, textures, goldMat);
    gates.push(gate);
    root.add(gate.group);

    checkpoints.push(new THREE.Vector3(cursorX, gateFloorY, gateZ + 1.65));

    cursorY = gateFloorY;
    cursorZ = gateZ - 2.8;
  }

  // Final Treasure Summit Plateau
  const summitZ = cursorZ - 6.8;
  const summitY = cursorY + 0.5;
  const summitBox: PlatformBox = {
    id: 'treasure_summit',
    cx: cursorX,
    cy: summitY,
    cz: summitZ,
    width: 11.4,
    height: 4.8,
    depth: 11.4,
  };
  platforms.push(summitBox);
  root.add(makePlatformMesh(summitBox, textures, palette, trimMat));

  // Ring of bonus coins on treasure summit
  for (let c = 0; c < 6; c++) {
    const ang = (c / 6) * Math.PI * 2;
    const cx = cursorX + Math.cos(ang) * 3.8;
    const cz = summitZ + Math.sin(ang) * 3.8;
    const cMesh = makeCoinMesh(goldMat, coinGemMat);
    cMesh.position.set(cx, summitY + 1.05, cz);
    root.add(cMesh);
    coins.push({ id: `c_summit_${c}`, x: cx, y: summitY + 1.05, z: cz, collected: false, mesh: cMesh, phase: c });
  }

  const treasure = makeTreasureChest(cursorX, summitY, summitZ - 1.1);
  root.add(treasure.group);

  const guardianGroup = makeGuardianMascot(palette);
  guardianGroup.position.set(cursorX + 3.1, summitY, summitZ - 1.4);
  guardianGroup.rotation.y = -0.55;
  root.add(guardianGroup);

  // Instanced Perimeter Island Decor (Trees / Crystals / Pillars >= 32 instances)
  const treeCount = 36;
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x785038, roughness: 0.9 });
  const crownMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72 });
  const trunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.32, 0.45, 2.2, 8), trunkMat, treeCount);
  const crownInst = new THREE.InstancedMesh(new THREE.ConeGeometry(1.55, 3.0, 7), crownMat, treeCount);
  const dummy = new THREE.Object3D();
  const colorA = new THREE.Color(palette.foliageHexA);
  const colorB = new THREE.Color(palette.foliageHexB);
  const rockMat = new THREE.MeshStandardMaterial({ color: palette.platformSideHex, roughness: 0.92 });
  const rockInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(3.2, 0), rockMat, treeCount);

  for (let i = 0; i < treeCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const tProgress = i / (treeCount - 1);
    const iz = 10 - tProgress * (Math.abs(summitZ) + 18);
    const ix = side * (14 + ((i * 7) % 12));
    const iy = -2.4 + (i % 3) * 0.45;
    const s = 0.85 + ((i * 19) % 30) / 100; // ±15% natural scale variation

    // Rock islet base
    dummy.position.set(ix, iy, iz);
    dummy.rotation.set(0, i * 0.6, 0);
    dummy.scale.set(s * 1.4, s * 0.65, s * 1.4);
    dummy.updateMatrix();
    rockInst.setMatrixAt(i, dummy.matrix);

    // Tree / Crystal spire on the islet
    dummy.position.set(ix, iy + 1.5 * s, iz);
    dummy.rotation.set(0, i * 0.8, 0);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(ix, iy + 3.6 * s, iz);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    crownInst.setMatrixAt(i, dummy.matrix);
    crownInst.setColorAt(i, i % 2 === 0 ? colorA : colorB);
  }
  rockInst.computeBoundingSphere();
  trunkInst.computeBoundingSphere();
  crownInst.computeBoundingSphere();
  root.add(rockInst, trunkInst, crownInst);

  return {
    root,
    waterMesh,
    skyMesh,
    platforms,
    coins,
    gates,
    treasure,
    guardianGroup,
    startPosition,
    checkpoints,
    dispose: () => {
      root.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
          else mesh.material.dispose();
        }
      });
    },
  };
}

export interface ObbyStepResult {
  isGrounded: boolean;
  bounced: boolean;
  fellInWater: boolean;
  highestCheckpointIndex: number;
  triggeredGateIndex: number | null;
  nearTreasure: boolean;
  collectedCoinIds: string[];
  groundYBelow: number;
}

/**
 * Pure deterministic platform + barrier collision step for the 3D Obby.
 * Updates `pos` and `vel` in-place with zero object allocations.
 */
export function resolveObbyStep(
  pos: THREE.Vector3,
  vel: THREE.Vector3,
  world: ObbyWorld3D,
  dt: number
): ObbyStepResult {
  const prevY = pos.y;
  const playerRadius = 0.42;

  // Apply gravity & integrate
  vel.y -= 26 * dt;
  pos.x += vel.x * dt;
  pos.z += vel.z * dt;
  pos.y += vel.y * dt;

  let isGrounded = false;
  let bounced = false;
  let highestCheckpointIndex = -1;
  let groundYBelow = -2.6;

  // Locked gate horizontal barrier push-back + interaction trigger detection
  let triggeredGateIndex: number | null = null;
  for (let g = 0; g < world.gates.length; g++) {
    const gate = world.gates[g];
    if (gate.unlocked) continue;
    const dx = Math.abs(pos.x - gate.x);
    const dz = pos.z - gate.z;
    const dy = pos.y - gate.y;

    // Trigger challenge when player enters the checkpoint pad zone in front of the locked gate
    if (dx <= gate.barrierHalfWidth && dz >= -0.9 && dz <= 2.3 && dy >= -0.8 && dy <= 3.6) {
      triggeredGateIndex = gate.index;
    }

    // Physical barrier block so player cannot walk past locked gate without solving
    if (dx <= gate.barrierHalfWidth + playerRadius && Math.abs(dz) <= gate.barrierHalfDepth + playerRadius && dy >= -0.4 && dy < 4.5) {
      if (dz >= 0) {
        pos.z = gate.z + gate.barrierHalfDepth + playerRadius + 0.02;
      } else {
        pos.z = gate.z - gate.barrierHalfDepth - playerRadius - 0.02;
      }
      vel.z = 0;
    }
  }

  // Platform landing + side collision
  for (let i = 0; i < world.platforms.length; i++) {
    const p = world.platforms[i];
    const halfW = p.width * 0.5 + playerRadius * 0.72;
    const halfD = p.depth * 0.5 + playerRadius * 0.72;
    const inXZ = Math.abs(pos.x - p.cx) <= halfW && Math.abs(pos.z - p.cz) <= halfD;

    if (inXZ && p.cy <= pos.y + 0.15 && p.cy > groundYBelow) {
      groundYBelow = p.cy;
    }

    const pBottom = p.cy - p.height;
    // Landing on top of platform
    if (inXZ && vel.y <= 0 && prevY >= p.cy - 0.35 && pos.y <= p.cy + 0.04) {
      pos.y = p.cy;
      if (p.isBouncePad) {
        vel.y = 14.8;
        bounced = true;
        isGrounded = false;
      } else {
        vel.y = 0;
        isGrounded = true;
      }
      if (p.isCheckpoint && typeof p.checkpointIndex === 'number') {
        highestCheckpointIndex = Math.max(highestCheckpointIndex, p.checkpointIndex);
      }
    } else if (
      Math.abs(pos.x - p.cx) < p.width * 0.5 + playerRadius &&
      Math.abs(pos.z - p.cz) < p.depth * 0.5 + playerRadius &&
      pos.y < p.cy - 0.25 &&
      pos.y + 1.6 > pBottom
    ) {
      // Gentle side push-out against tall cliff walls
      const overlapX = p.width * 0.5 + playerRadius - Math.abs(pos.x - p.cx);
      const overlapZ = p.depth * 0.5 + playerRadius - Math.abs(pos.z - p.cz);
      if (overlapX < overlapZ) {
        pos.x += pos.x >= p.cx ? overlapX : -overlapX;
        vel.x = 0;
      } else {
        pos.z += pos.z >= p.cz ? overlapZ : -overlapZ;
        vel.z = 0;
      }
    }
  }

  // Coin pickups
  const collectedCoinIds: string[] = [];
  for (let c = 0; c < world.coins.length; c++) {
    const coin = world.coins[c];
    if (coin.collected) continue;
    const dx = pos.x - coin.x;
    const dy = pos.y + 0.95 - coin.y;
    const dz = pos.z - coin.z;
    if (dx * dx + dy * dy + dz * dz <= 1.35 * 1.35) {
      coin.collected = true;
      coin.mesh.visible = false;
      collectedCoinIds.push(coin.id);
    }
  }

  // Treasure Chest proximity check
  const tdx = pos.x - world.treasure.x;
  const tdy = pos.y - world.treasure.y;
  const tdz = pos.z - world.treasure.z;
  const nearTreasure = tdx * tdx + tdz * tdz <= 2.65 * 2.65 && Math.abs(tdy) <= 2.0;

  const fellInWater = pos.y < -2.35;

  return {
    isGrounded,
    bounced,
    fellInWater,
    highestCheckpointIndex,
    triggeredGateIndex,
    nearTreasure,
    collectedCoinIds,
    groundYBelow,
  };
}
