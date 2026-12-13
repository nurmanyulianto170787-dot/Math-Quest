import * as THREE from 'three';

export interface World3DPalette {
  id: string;
  skyTop: string;
  skyHorizon: string;
  fogHex: number;
  fogDensity: number;
  waterHex: string;
  waterDeepHex: string;
  platformTopHex: string;
  platformAccentHex: string;
  platformSideHex: string;
  trimHex: string;
  gateGlowHex: string;
  foliageHexA: string;
  foliageHexB: string;
  sunHex: number;
  hemiSkyHex: number;
  hemiGroundHex: number;
}

export const WORLD_3D_PALETTES: Record<string, World3DPalette> = {
  emerald_jungle: {
    id: 'emerald_jungle',
    skyTop: '#38bdf8',
    skyHorizon: '#bae6fd',
    fogHex: 0xb7e4f9,
    fogDensity: 0.0085,
    waterHex: '#0ea5e9',
    waterDeepHex: '#0284c7',
    platformTopHex: '#34d399',
    platformAccentHex: '#10b981',
    platformSideHex: '#785a40',
    trimHex: '#fef08a',
    gateGlowHex: '#14b8a6',
    foliageHexA: '#16a34a',
    foliageHexB: '#22c55e',
    sunHex: 0xfff5db,
    hemiSkyHex: 0xcffafe,
    hemiGroundHex: 0x3b5238,
  },
  coral_lagoon: {
    id: 'coral_lagoon',
    skyTop: '#2563eb',
    skyHorizon: '#93c5fd',
    fogHex: 0xa5d8ff,
    fogDensity: 0.0085,
    waterHex: '#06b6d4',
    waterDeepHex: '#0369a1',
    platformTopHex: '#fde68a',
    platformAccentHex: '#f59e0b',
    platformSideHex: '#c27d58',
    trimHex: '#fb7185',
    gateGlowHex: '#06b6d4',
    foliageHexA: '#fb7185',
    foliageHexB: '#f472b6',
    sunHex: 0xfff3d1,
    hemiSkyHex: 0xdbeafe,
    hemiGroundHex: 0x6b4c3b,
  },
  sky_citadel: {
    id: 'sky_citadel',
    skyTop: '#4338ca',
    skyHorizon: '#c7d2fe',
    fogHex: 0xcbd5f5,
    fogDensity: 0.0082,
    waterHex: '#e0f2fe',
    waterDeepHex: '#bae6fd',
    platformTopHex: '#f1f5f9',
    platformAccentHex: '#94a3b8',
    platformSideHex: '#64748b',
    trimHex: '#facc15',
    gateGlowHex: '#6366f1',
    foliageHexA: '#818cf8',
    foliageHexB: '#38bdf8',
    sunHex: 0xfff8e7,
    hemiSkyHex: 0xe0e7ff,
    hemiGroundHex: 0x475569,
  },
  starlight_observatory: {
    id: 'starlight_observatory',
    skyTop: '#090d24',
    skyHorizon: '#312e81',
    fogHex: 0x1e1b4b,
    fogDensity: 0.0095,
    waterHex: '#1e1b4b',
    waterDeepHex: '#0f172a',
    platformTopHex: '#4338ca',
    platformAccentHex: '#6366f1',
    platformSideHex: '#1e293b',
    trimHex: '#38bdf8',
    gateGlowHex: '#a855f7',
    foliageHexA: '#a855f7',
    foliageHexB: '#38bdf8',
    sunHex: 0xe0e7ff,
    hemiSkyHex: 0x6366f1,
    hemiGroundHex: 0x0f172a,
  },
};

export function getWorld3DPalette(worldId?: string): World3DPalette {
  if (worldId && WORLD_3D_PALETTES[worldId]) {
    return WORLD_3D_PALETTES[worldId];
  }
  return WORLD_3D_PALETTES.emerald_jungle;
}

export interface ProceduralTextureSet {
  platformTop: THREE.CanvasTexture;
  platformSide: THREE.CanvasTexture;
  waterSurface: THREE.CanvasTexture;
  gateEnergy: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  skyDome: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextures(
  palette: World3DPalette,
  maxAnisotropy: number
): ProceduralTextureSet {
  const aniso = Math.min(8, Math.max(1, maxAnisotropy));

  // 1. Platform Top Tile Texture
  const topCanvas = document.createElement('canvas');
  topCanvas.width = 256;
  topCanvas.height = 256;
  const topCtx = topCanvas.getContext('2d')!;
  topCtx.fillStyle = palette.platformTopHex;
  topCtx.fillRect(0, 0, 256, 256);

  // Checker & subtle organic speckles
  topCtx.fillStyle = palette.platformAccentHex;
  topCtx.globalAlpha = 0.22;
  for (let gx = 0; gx < 4; gx++) {
    for (let gy = 0; gy < 4; gy++) {
      if ((gx + gy) % 2 === 0) {
        topCtx.fillRect(gx * 64 + 2, gy * 64 + 2, 60, 60);
      }
    }
  }
  topCtx.globalAlpha = 0.16;
  topCtx.strokeStyle = '#ffffff';
  topCtx.lineWidth = 2;
  for (let i = 0; i <= 256; i += 64) {
    topCtx.beginPath();
    topCtx.moveTo(i, 0);
    topCtx.lineTo(i, 256);
    topCtx.stroke();
    topCtx.beginPath();
    topCtx.moveTo(0, i);
    topCtx.lineTo(256, i);
    topCtx.stroke();
  }
  for (let i = 0; i < 180; i++) {
    const px = (i * 73) % 256;
    const py = (i * 137) % 256;
    topCtx.fillStyle = i % 2 === 0 ? '#ffffff' : '#0f172a';
    topCtx.globalAlpha = 0.08;
    topCtx.fillRect(px, py, 3, 3);
  }
  topCtx.globalAlpha = 1;

  const platformTop = new THREE.CanvasTexture(topCanvas);
  platformTop.colorSpace = THREE.SRGBColorSpace;
  platformTop.wrapS = THREE.RepeatWrapping;
  platformTop.wrapT = THREE.RepeatWrapping;
  platformTop.repeat.set(2, 2);
  platformTop.anisotropy = aniso;

  // 2. Stratified Cliff / Brick Side Texture
  const sideCanvas = document.createElement('canvas');
  sideCanvas.width = 256;
  sideCanvas.height = 256;
  const sideCtx = sideCanvas.getContext('2d')!;
  sideCtx.fillStyle = palette.platformSideHex;
  sideCtx.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 4; row++) {
    const y = row * 64;
    sideCtx.fillStyle = row % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.12)';
    sideCtx.fillRect(0, y, 256, 60);
    const offset = row % 2 === 0 ? 0 : 32;
    sideCtx.strokeStyle = 'rgba(15,23,42,0.28)';
    sideCtx.lineWidth = 3;
    for (let col = -32; col <= 256; col += 64) {
      sideCtx.strokeRect(col + offset, y, 64, 64);
    }
  }
  const platformSide = new THREE.CanvasTexture(sideCanvas);
  platformSide.colorSpace = THREE.SRGBColorSpace;
  platformSide.wrapS = THREE.RepeatWrapping;
  platformSide.wrapT = THREE.RepeatWrapping;
  platformSide.anisotropy = aniso;

  // 3. Swirling Water / Cloud Sea Texture
  const waterCanvas = document.createElement('canvas');
  waterCanvas.width = 256;
  waterCanvas.height = 256;
  const waterCtx = waterCanvas.getContext('2d')!;
  const waterGrad = waterCtx.createLinearGradient(0, 0, 256, 256);
  waterGrad.addColorStop(0, palette.waterHex);
  waterGrad.addColorStop(0.5, palette.waterDeepHex);
  waterGrad.addColorStop(1, palette.waterHex);
  waterCtx.fillStyle = waterGrad;
  waterCtx.fillRect(0, 0, 256, 256);
  waterCtx.strokeStyle = 'rgba(255,255,255,0.22)';
  waterCtx.lineWidth = 3;
  for (let row = 16; row < 256; row += 32) {
    waterCtx.beginPath();
    for (let x = 0; x <= 256; x += 16) {
      const waveY = row + Math.sin((x / 256) * Math.PI * 4) * 5;
      if (x === 0) waterCtx.moveTo(x, waveY);
      else waterCtx.lineTo(x, waveY);
    }
    waterCtx.stroke();
  }
  const waterSurface = new THREE.CanvasTexture(waterCanvas);
  waterSurface.colorSpace = THREE.SRGBColorSpace;
  waterSurface.wrapS = THREE.RepeatWrapping;
  waterSurface.wrapT = THREE.RepeatWrapping;
  waterSurface.repeat.set(28, 28);
  waterSurface.anisotropy = aniso;

  // 4. Math Gate Energy Stripe Texture
  const gateCanvas = document.createElement('canvas');
  gateCanvas.width = 256;
  gateCanvas.height = 256;
  const gateCtx = gateCanvas.getContext('2d')!;
  gateCtx.clearRect(0, 0, 256, 256);
  gateCtx.fillStyle = palette.gateGlowHex;
  gateCtx.globalAlpha = 0.25;
  gateCtx.fillRect(0, 0, 256, 256);
  gateCtx.globalAlpha = 0.65;
  gateCtx.strokeStyle = '#ffffff';
  gateCtx.lineWidth = 10;
  for (let i = -256; i < 512; i += 44) {
    gateCtx.beginPath();
    gateCtx.moveTo(i, 0);
    gateCtx.lineTo(i + 180, 256);
    gateCtx.stroke();
  }
  gateCtx.globalAlpha = 1;
  const gateEnergy = new THREE.CanvasTexture(gateCanvas);
  gateEnergy.colorSpace = THREE.SRGBColorSpace;
  gateEnergy.wrapS = THREE.RepeatWrapping;
  gateEnergy.wrapT = THREE.RepeatWrapping;
  gateEnergy.anisotropy = aniso;

  // 5. Soft Ground Contact Shadow Texture
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const shadowCtx = shadowCanvas.getContext('2d')!;
  const rad = shadowCtx.createRadialGradient(64, 64, 6, 64, 64, 60);
  rad.addColorStop(0, 'rgba(15, 23, 42, 0.72)');
  rad.addColorStop(0.55, 'rgba(15, 23, 42, 0.34)');
  rad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  shadowCtx.fillStyle = rad;
  shadowCtx.fillRect(0, 0, 128, 128);
  const contactShadow = new THREE.CanvasTexture(shadowCanvas);

  // 6. Sky Dome Gradient Texture (with stars for Starlight Observatory)
  const skyCanvas = document.createElement('canvas');
  skyCanvas.width = 512;
  skyCanvas.height = 512;
  const skyCtx = skyCanvas.getContext('2d')!;
  const skyGrad = skyCtx.createLinearGradient(0, 0, 0, 512);
  skyGrad.addColorStop(0, palette.skyTop);
  skyGrad.addColorStop(0.62, palette.skyHorizon);
  skyGrad.addColorStop(1, palette.skyHorizon);
  skyCtx.fillStyle = skyGrad;
  skyCtx.fillRect(0, 0, 512, 512);
  if (palette.id === 'starlight_observatory') {
    for (let s = 0; s < 140; s++) {
      const sx = (s * 97) % 512;
      const sy = (s * 53) % 290;
      const r = s % 5 === 0 ? 2 : 1.1;
      skyCtx.fillStyle = s % 3 === 0 ? '#fde68a' : '#ffffff';
      skyCtx.globalAlpha = 0.55 + (s % 4) * 0.11;
      skyCtx.beginPath();
      skyCtx.arc(sx, sy, r, 0, Math.PI * 2);
      skyCtx.fill();
    }
    skyCtx.globalAlpha = 1;
  }
  const skyDome = new THREE.CanvasTexture(skyCanvas);
  skyDome.colorSpace = THREE.SRGBColorSpace;

  return {
    platformTop,
    platformSide,
    waterSurface,
    gateEnergy,
    contactShadow,
    skyDome,
    dispose: () => {
      platformTop.dispose();
      platformSide.dispose();
      waterSurface.dispose();
      gateEnergy.dispose();
      contactShadow.dispose();
      skyDome.dispose();
    },
  };
}
