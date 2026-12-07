export const SGX_PILLARS = Object.freeze({
  story: {
    index: '01',
    name: 'SGX.STORY',
    color: '#32527B',
    colorA: '#5f86b4',
    colorB: '#00ddff',
    mode: 15,  // 15 CYBER INK (exterior)
    modeB: 22, // 22 CARTOON DOODLE (interior mask)
    maskId: 'story',
    maskScale: 0.88,
    maskOpacity: 0.88,
    maskInvert: false,
    icon: 'https://summit.spatialgineers.com/holo/story.png'
  },
  showcase: {
    index: '02',
    name: 'SGX.SHOWCASE',
    color: '#00DDFF',
    colorA: '#00ddff',
    colorB: '#fdcc0d',
    mode: 18,  // 18 MATERIALIZE (exterior)
    modeB: 13, // 13 HOLO WIRE (interior mask)
    maskId: 'showcase',
    maskScale: 0.86,
    maskOpacity: 0.90,
    maskInvert: false,
    icon: 'https://summit.spatialgineers.com/holo/showcase.png'
  },
  spark: {
    index: '03',
    name: 'SGX.SPARK',
    color: '#B87000',
    colorA: '#ffbb00',
    colorB: '#00ddff',
    mode: 16,  // 16 TESLA ARC (exterior)
    modeB: 19, // 19 PLASMA SURGE (interior mask)
    maskId: 'spark',
    maskScale: 0.86,
    maskOpacity: 0.92,
    maskInvert: false,
    icon: 'https://summit.spatialgineers.com/holo/spark.png'
  },
  stage: {
    index: '04',
    name: 'SGX.STAGE',
    color: '#FDCC0D',
    colorA: '#fdcc0d',
    colorB: '#00ddff',
    mode: 11,  // 11 SGX TUNNEL (exterior)
    modeB: 17, // 17 REACTOR PULSE (interior mask)
    maskId: 'stage',
    maskScale: 0.86,
    maskOpacity: 0.90,
    maskInvert: false,
    icon: 'https://summit.spatialgineers.com/holo/stage.png'
  },
  system: {
    index: '05',
    name: 'SGX.SYSTEM',
    color: '#888888',
    colorA: '#00ddff',
    colorB: '#ffffff',
    mode: 8,   // 08 ASCII MATRIX (exterior)
    modeB: 23, // 23 SGX BLUEPRINT (interior mask)
    maskId: 'system',
    maskScale: 0.86,
    maskOpacity: 0.88,
    maskInvert: false,
    icon: 'https://summit.spatialgineers.com/holo/system.png'
  },
  synthesize: {
    index: '06',
    name: 'SGX.SYNTHESIZE',
    color: '#FFFFFF',
    colorA: '#fdcc0d',
    colorB: '#00ddff',
    mode: 0,   // 00 SPIDER VERSE (exterior)
    modeB: 24, // 24 SGX OVERDRIVE (interior mask)
    maskId: 'synthesize',
    maskScale: 0.85,
    maskOpacity: 0.88,
    maskInvert: false,
    icon: 'https://summit.spatialgineers.com/holo/synthesize.png'
  }
});

export const PILLAR_KEYS = Object.keys(SGX_PILLARS);

export const SGX_MASKS = Object.freeze([
  { id: 'synthesize', label: 'SYNTHESIZE' },
  { id: 'story', label: 'STORY' },
  { id: 'showcase', label: 'SHOWCASE' },
  { id: 'spark', label: 'SPARK' },
  { id: 'stage', label: 'STAGE' },
  { id: 'system', label: 'SYSTEM' },
  { id: 'sgxLogo', label: 'SGX LOGO' },
  { id: 'guild', label: 'GUILD' },
  { id: 'guildColor', label: 'GUILD COLOR' },
  { id: 'bolt', label: 'RAYO SGX' },
  { id: 'gear', label: 'ENGRANE' },
  { id: 'gearG', label: 'ENGRANE G' },
  { id: 'summitIcon', label: 'SUMMIT ICON' },
  { id: 'summitType', label: 'SUMMIT TYPE' },
  { id: 'sixPillarsCrest', label: '6 PILARES' },
  { id: 'etchCircuit', label: 'CIRCUITO' },
  { id: 'etchHexShield', label: 'ESCUDO HEX' },
  { id: 'etchHolodeck', label: 'HOLODECK' },
  { id: 'etchHudPanel', label: 'PANEL HUD' },
  { id: 'etchBolts', label: 'RAYOS ETCH' },
  { id: 'etchEnergyNet', label: 'RED ENERGÍA' }
]);

export const SGX_MASK_MAP = Object.fromEntries(SGX_MASKS.map((m) => [m.id, m]));

export const SHADER_NAMES = Object.freeze([
  '00 SPIDER VERSE',
  '01 DATA MOSH',
  '02 FLUID FBM',
  '03 SOBEL NEON',
  '04 KINETIC RIPPLE',
  '05 CRT PHOSPHOR',
  '06 CHROMA PRISM',
  '07 DEPTH TOPO',
  '08 ASCII MATRIX',
  '09 THERMAL SGX',
  '10 SGX ENERGY',
  '11 SGX TUNNEL',
  '12 KALEIDO PRISM',
  '13 HOLO WIRE',
  '14 PIXEL SORT',
  '15 CYBER INK',
  '16 TESLA ARC',
  '17 REACTOR PULSE',
  '18 MATERIALIZE',
  '19 PLASMA SURGE',
  '20 ANIME CEL',
  '21 MANGA PANEL',
  '22 CARTOON DOODLE',
  '23 SGX BLUEPRINT',
  '24 SGX OVERDRIVE'
]);

export const DEFAULT_VFX_STATE = Object.freeze({
  mode: 0,
  fps: 24,
  intensity: 0.58,
  scale: 1.25,
  bloom: 0.35,
  color: '#fdcc0d',
  colorB: '#00ddff',
  audioReact: false,
  sparks: true,
  mirror: 0,
  invert: false,
  maskId: 'synthesize',
  modeB: 24,
  maskScale: 0.85,
  maskOpacity: 0.88,
  maskInvert: false,
  maskPulse: true
});

export function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255
      }
    : { r: 1, g: 0.8, b: 0.05 };
}

export function pickContrastingMode(baseMode) {
  return (baseMode + 16) % SHADER_NAMES.length;
}

export function ensureDistinctDualFx(state, activatingMask = false) {
  if (!state || state.maskId === 'none') return state;
  if (activatingMask && state.modeB < 0) {
    state.modeB = pickContrastingMode(state.mode);
  } else if (state.modeB >= 0 && state.modeB === state.mode) {
    state.modeB = (state.mode + 1) % SHADER_NAMES.length;
  }
  return state;
}

export function findMatchingPillar(state) {
  if (!state) return null;
  return (
    PILLAR_KEYS.find((k) => {
      const p = SGX_PILLARS[k];
      return p.maskId === state.maskId && p.mode === state.mode && p.modeB === state.modeB;
    }) || null
  );
}

export function applyPillarPresetToState(currentState, key, allowToggle = false) {
  const base = { ...(currentState || DEFAULT_VFX_STATE) };
  if (key === 'none' || (allowToggle && findMatchingPillar(base) === key)) {
    base.maskId = 'none';
    base.modeB = -1;
    base.maskInvert = false;
    return base;
  }
  const p = SGX_PILLARS[key];
  if (!p) return base;
  base.color = p.colorA;
  base.colorB = p.colorB;
  base.mode = p.mode;
  base.modeB = p.modeB;
  base.maskId = p.maskId;
  base.maskScale = p.maskScale;
  base.maskOpacity = p.maskOpacity;
  base.maskInvert = Boolean(p.maskInvert);
  return ensureDistinctDualFx(base, false);
}

export function sanitizeVfxState(incoming, fallbackState = DEFAULT_VFX_STATE) {
  if (!incoming || typeof incoming !== 'object') return null;
  const next = { ...fallbackState };
  if (Number.isInteger(incoming.mode) && incoming.mode >= 0 && incoming.mode < SHADER_NAMES.length) {
    next.mode = incoming.mode;
  }
  if (typeof incoming.fps === 'number' && Number.isFinite(incoming.fps)) {
    next.fps = Math.min(60, Math.max(2, Math.round(incoming.fps)));
  }
  if (typeof incoming.intensity === 'number' && Number.isFinite(incoming.intensity)) {
    next.intensity = Math.min(1, Math.max(0, incoming.intensity));
  }
  if (typeof incoming.scale === 'number' && Number.isFinite(incoming.scale)) {
    next.scale = Math.min(5, Math.max(0.2, incoming.scale));
  }
  if (typeof incoming.bloom === 'number' && Number.isFinite(incoming.bloom)) {
    next.bloom = Math.min(1, Math.max(0, incoming.bloom));
  }
  if (typeof incoming.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(incoming.color)) {
    next.color = incoming.color;
  }
  if (typeof incoming.colorB === 'string' && /^#[0-9a-fA-F]{6}$/.test(incoming.colorB)) {
    next.colorB = incoming.colorB;
  }
  if (typeof incoming.audioReact === 'boolean') next.audioReact = incoming.audioReact;
  if (typeof incoming.sparks === 'boolean') next.sparks = incoming.sparks;
  if (Number.isInteger(incoming.mirror) && incoming.mirror >= 0 && incoming.mirror <= 2) {
    next.mirror = incoming.mirror;
  }
  if (typeof incoming.invert === 'boolean') next.invert = incoming.invert;
  if (typeof incoming.maskId === 'string' && (incoming.maskId === 'none' || Object.hasOwn(SGX_MASK_MAP, incoming.maskId))) {
    next.maskId = incoming.maskId;
  }
  if (Number.isInteger(incoming.modeB) && incoming.modeB >= -1 && incoming.modeB < SHADER_NAMES.length) {
    next.modeB = incoming.modeB;
  }
  if (typeof incoming.maskScale === 'number' && Number.isFinite(incoming.maskScale)) {
    next.maskScale = Math.min(2.2, Math.max(0.25, incoming.maskScale));
  }
  if (typeof incoming.maskOpacity === 'number' && Number.isFinite(incoming.maskOpacity)) {
    next.maskOpacity = Math.min(1, Math.max(0.05, incoming.maskOpacity));
  }
  if (typeof incoming.maskInvert === 'boolean') next.maskInvert = incoming.maskInvert;
  if (typeof incoming.maskPulse === 'boolean') next.maskPulse = incoming.maskPulse;
  return ensureDistinctDualFx(next, false);
}
