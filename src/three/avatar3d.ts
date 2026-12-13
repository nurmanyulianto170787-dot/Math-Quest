import * as THREE from 'three';
import { AvatarConfig } from '../types/game';

export interface Avatar3DRig {
  root: THREE.Group;
  visual: THREE.Group;
  leftLegPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  leftArmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  headPivot: THREE.Group;
  capeMesh?: THREE.Mesh;
  walkPhase: number;
  celebrationTime: number;
}

export function buildAvatar3D(avatar: AvatarConfig): Avatar3DRig {
  const root = new THREE.Group();
  const visual = new THREE.Group();
  root.add(visual);

  const primaryColor = new THREE.Color(avatar.color || '#0d9488');
  const darkerColor = primaryColor.clone().multiplyScalar(0.65);

  const skinColor =
    avatar.base === 'owl'
      ? 0xfef3c7
      : avatar.base === 'otter'
      ? 0xd6a47a
      : avatar.base === 'astronaut'
      ? 0xf8fafc
      : 0xfde2c4;

  const outfitMat = new THREE.MeshStandardMaterial({
    color: primaryColor,
    roughness: 0.62,
    metalness: 0.08,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: darkerColor,
    roughness: 0.78,
    metalness: 0.05,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: skinColor,
    roughness: 0.58,
    metalness: 0.02,
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.85,
    metalness: 0.05,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    roughness: 0.25,
    metalness: 0.78,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.22,
    metalness: 0.1,
  });
  const whiteMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.35,
    metalness: 0.02,
  });

  // Left Leg (pivoted at hip y = 0.72)
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.2, 0.72, 0);
  const leftLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.5, 0.32), trimMat);
  leftLegMesh.position.y = -0.25;
  leftLegMesh.castShadow = true;
  const leftBoot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.38), bootMat);
  leftBoot.position.set(0, -0.61, 0.03);
  leftBoot.castShadow = true;
  leftLegPivot.add(leftLegMesh, leftBoot);

  // Right Leg (pivoted at hip y = 0.72)
  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.2, 0.72, 0);
  const rightLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.5, 0.32), trimMat);
  rightLegMesh.position.y = -0.25;
  rightLegMesh.castShadow = true;
  const rightBoot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.38), bootMat);
  rightBoot.position.set(0, -0.61, 0.03);
  rightBoot.castShadow = true;
  rightLegPivot.add(rightLegMesh, rightBoot);

  visual.add(leftLegPivot, rightLegPivot);

  // Torso (centered around y = 1.07)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.44), outfitMat);
  torso.position.set(0, 1.08, 0);
  torso.castShadow = true;
  torso.receiveShadow = true;
  visual.add(torso);

  // Chest Star Emblem
  const emblem = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 6), goldMat);
  emblem.rotation.x = Math.PI / 2;
  emblem.position.set(0, 1.12, 0.22);
  visual.add(emblem);

  // Backpack / Jetpack
  const backpack = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.52, 0.24),
    avatar.base === 'astronaut' ? whiteMat : trimMat
  );
  backpack.position.set(0, 1.1, -0.32);
  backpack.castShadow = true;
  visual.add(backpack);

  if (avatar.base === 'astronaut') {
    const thrusterGeo = new THREE.CylinderGeometry(0.08, 0.11, 0.18, 12);
    const thrusterL = new THREE.Mesh(thrusterGeo, goldMat);
    thrusterL.position.set(-0.14, 0.82, -0.32);
    const thrusterR = new THREE.Mesh(thrusterGeo, goldMat);
    thrusterR.position.set(0.14, 0.82, -0.32);
    visual.add(thrusterL, thrusterR);
  }

  // Optional Flowing Cape accessory
  let capeMesh: THREE.Mesh | undefined;
  if (avatar.accessory === 'cape') {
    const capeMat = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      roughness: 0.75,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    capeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.84, 0.05), capeMat);
    capeMesh.position.set(0, 1.04, -0.45);
    capeMesh.rotation.x = 0.16;
    capeMesh.castShadow = true;
    visual.add(capeMesh);
  }

  // Arms (pivoted at shoulder y = 1.38)
  const makeArm = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.52, 1.38, 0);
    const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 0.26), outfitMat);
    sleeve.position.y = -0.2;
    sleeve.castShadow = true;
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.24), skinMat);
    hand.position.y = -0.5;
    hand.castShadow = true;
    pivot.add(sleeve, hand);
    return pivot;
  };
  const leftArmPivot = makeArm(-1);
  const rightArmPivot = makeArm(1);
  visual.add(leftArmPivot, rightArmPivot);

  // Head (pivoted at neck y = 1.46)
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.46, 0);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.64, 0.64), skinMat);
  head.position.y = 0.34;
  head.castShadow = true;
  headPivot.add(head);

  // Eyes (facing +Z forward direction)
  const eyeWhiteGeo = new THREE.SphereGeometry(0.085, 12, 12);
  const pupilGeo = new THREE.SphereGeometry(0.05, 10, 10);

  const leftEyeW = new THREE.Mesh(eyeWhiteGeo, whiteMat);
  leftEyeW.position.set(-0.15, 0.38, 0.31);
  const leftPupil = new THREE.Mesh(pupilGeo, eyeMat);
  leftPupil.position.set(-0.15, 0.38, 0.36);

  const rightEyeW = new THREE.Mesh(eyeWhiteGeo, whiteMat);
  rightEyeW.position.set(0.15, 0.38, 0.31);
  const rightPupil = new THREE.Mesh(pupilGeo, eyeMat);
  rightPupil.position.set(0.15, 0.38, 0.36);
  headPivot.add(leftEyeW, leftPupil, rightEyeW, rightPupil);

  // Species details
  if (avatar.base === 'owl') {
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 4), goldMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 0.28, 0.37);
    const tuftGeo = new THREE.ConeGeometry(0.1, 0.22, 4);
    const tuftL = new THREE.Mesh(tuftGeo, outfitMat);
    tuftL.position.set(-0.24, 0.72, 0.04);
    tuftL.rotation.z = 0.22;
    const tuftR = new THREE.Mesh(tuftGeo, outfitMat);
    tuftR.position.set(0.24, 0.72, 0.04);
    tuftR.rotation.z = -0.22;
    headPivot.add(beak, tuftL, tuftR);
  } else if (avatar.base === 'otter') {
    const earGeo = new THREE.SphereGeometry(0.11, 10, 10);
    const earL = new THREE.Mesh(earGeo, trimMat);
    earL.position.set(-0.33, 0.56, 0);
    const earR = new THREE.Mesh(earGeo, trimMat);
    earR.position.set(0.33, 0.56, 0);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), eyeMat);
    nose.position.set(0, 0.27, 0.35);
    headPivot.add(earL, earR, nose);
  } else if (avatar.base === 'astronaut') {
    const visorGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.34, 0.14),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.14,
        metalness: 0.68,
        transparent: true,
        opacity: 0.55,
      })
    );
    visorGlass.position.set(0, 0.38, 0.31);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.06, 8, 18), outfitMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.05, 0);
    headPivot.add(visorGlass, collar);
  } else {
    // Explorer hair cap
    const hair = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.18, 0.68), trimMat);
    hair.position.set(0, 0.62, -0.01);
    headPivot.add(hair);
  }

  // Head accessories
  if (avatar.accessory === 'hat') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.06, 18), trimMat);
    brim.position.set(0, 0.69, 0.02);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.36, 0.26, 16), outfitMat);
    crown.position.set(0, 0.83, 0.02);
    headPivot.add(brim, crown);
  } else if (avatar.accessory === 'crown') {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.28, 0.14, 12), goldMat);
    band.position.set(0, 0.73, 0);
    headPivot.add(band);
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.18, 4), goldMat);
      spike.position.set(Math.cos(ang) * 0.22, 0.86, Math.sin(ang) * 0.22);
      headPivot.add(spike);
    }
  } else if (avatar.accessory === 'visor') {
    const sciVisor = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.18, 0.12),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x0891b2,
        emissiveIntensity: 0.65,
        roughness: 0.15,
        metalness: 0.75,
      })
    );
    sciVisor.position.set(0, 0.4, 0.34);
    headPivot.add(sciVisor);
  }

  visual.add(headPivot);

  return {
    root,
    visual,
    leftLegPivot,
    rightLegPivot,
    leftArmPivot,
    rightArmPivot,
    headPivot,
    capeMesh,
    walkPhase: 0,
    celebrationTime: 0,
  };
}

export function animateAvatar3D(
  rig: Avatar3DRig,
  dt: number,
  horizontalSpeed: number,
  isGrounded: boolean,
  isCelebrating: boolean
) {
  if (isCelebrating) {
    rig.celebrationTime += dt * 7;
    const bounce = Math.abs(Math.sin(rig.celebrationTime)) * 0.45;
    rig.visual.position.y = bounce;
    rig.visual.rotation.y += dt * 4.5;
    rig.leftArmPivot.rotation.x = -2.6;
    rig.rightArmPivot.rotation.x = -2.6;
    rig.leftLegPivot.rotation.x = Math.sin(rig.celebrationTime) * 0.3;
    rig.rightLegPivot.rotation.x = -Math.sin(rig.celebrationTime) * 0.3;
    return;
  }

  rig.visual.rotation.y = THREE.MathUtils.damp(rig.visual.rotation.y, 0, 10, dt);

  if (!isGrounded) {
    // Dynamic mid-air Roblox jump pose
    rig.leftArmPivot.rotation.x = THREE.MathUtils.damp(rig.leftArmPivot.rotation.x, -2.15, 14, dt);
    rig.rightArmPivot.rotation.x = THREE.MathUtils.damp(rig.rightArmPivot.rotation.x, -0.5, 14, dt);
    rig.leftLegPivot.rotation.x = THREE.MathUtils.damp(rig.leftLegPivot.rotation.x, 0.5, 14, dt);
    rig.rightLegPivot.rotation.x = THREE.MathUtils.damp(rig.rightLegPivot.rotation.x, -0.35, 14, dt);
    rig.visual.position.y = THREE.MathUtils.damp(rig.visual.position.y, 0, 12, dt);
  } else if (horizontalSpeed > 0.35) {
    rig.walkPhase += dt * (4.5 + horizontalSpeed * 1.15);
    const swing = Math.sin(rig.walkPhase) * Math.min(0.85, horizontalSpeed * 0.11);
    rig.leftLegPivot.rotation.x = swing;
    rig.rightLegPivot.rotation.x = -swing;
    rig.leftArmPivot.rotation.x = -swing * 0.9;
    rig.rightArmPivot.rotation.x = swing * 0.9;
    rig.visual.position.y = Math.abs(Math.cos(rig.walkPhase)) * 0.06;
    rig.headPivot.rotation.z = Math.sin(rig.walkPhase) * 0.04;
  } else {
    rig.walkPhase += dt * 2.2;
    rig.leftLegPivot.rotation.x = THREE.MathUtils.damp(rig.leftLegPivot.rotation.x, 0, 12, dt);
    rig.rightLegPivot.rotation.x = THREE.MathUtils.damp(rig.rightLegPivot.rotation.x, 0, 12, dt);
    rig.leftArmPivot.rotation.x = THREE.MathUtils.damp(rig.leftArmPivot.rotation.x, 0.06 * Math.sin(rig.walkPhase), 10, dt);
    rig.rightArmPivot.rotation.x = THREE.MathUtils.damp(rig.rightArmPivot.rotation.x, -0.06 * Math.sin(rig.walkPhase), 10, dt);
    rig.visual.position.y = Math.sin(rig.walkPhase) * 0.025;
    rig.headPivot.rotation.z = 0;
  }

  if (rig.capeMesh) {
    const capeLift = horizontalSpeed > 0.4 ? 0.45 + Math.sin(rig.walkPhase * 1.4) * 0.14 : 0.16;
    rig.capeMesh.rotation.x = THREE.MathUtils.damp(rig.capeMesh.rotation.x, capeLift, 10, dt);
  }
}
