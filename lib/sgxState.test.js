import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SGX_PILLARS,
  SGX_MASKS,
  SHADER_NAMES,
  DEFAULT_VFX_STATE,
  hexToRgb,
  pickContrastingMode,
  ensureDistinctDualFx,
  findMatchingPillar,
  applyPillarPresetToState,
  sanitizeVfxState
} from './sgxState.js';

test('all 6 SGX pillars define valid masks and distinct Dual-FX shader pairs', () => {
  for (const [key, pillar] of Object.entries(SGX_PILLARS)) {
    assert.equal(pillar.maskId, key);
    assert.ok(pillar.mode >= 0 && pillar.mode < SHADER_NAMES.length);
    assert.ok(pillar.modeB >= 0 && pillar.modeB < SHADER_NAMES.length);
    assert.notEqual(pillar.mode, pillar.modeB, `Pillar ${key} must have distinct Effect A and Effect B`);
  }
  assert.equal(SGX_PILLARS.story.mode, 15);
  assert.equal(SGX_PILLARS.story.modeB, 22);
});

test('ensureDistinctDualFx guarantees Effect A != Effect B when mask is active', () => {
  const s1 = ensureDistinctDualFx({ ...DEFAULT_VFX_STATE, maskId: 'guild', mode: 5, modeB: -1 }, true);
  assert.equal(s1.modeB, pickContrastingMode(5));
  assert.notEqual(s1.mode, s1.modeB);

  const s2 = ensureDistinctDualFx({ ...DEFAULT_VFX_STATE, maskId: 'guild', mode: 8, modeB: 8 }, false);
  assert.equal(s2.modeB, 9);
});

test('applyPillarPresetToState activates pillar and toggles off to SIN PILAR when clicked again', () => {
  const storyState = applyPillarPresetToState(DEFAULT_VFX_STATE, 'story', true);
  assert.equal(storyState.maskId, 'story');
  assert.equal(storyState.mode, 15);
  assert.equal(storyState.modeB, 22);
  assert.equal(findMatchingPillar(storyState), 'story');

  const clearedByToggle = applyPillarPresetToState(storyState, 'story', true);
  assert.equal(clearedByToggle.maskId, 'none');
  assert.equal(clearedByToggle.modeB, -1);
  assert.equal(findMatchingPillar(clearedByToggle), null);

  const clearedByNone = applyPillarPresetToState(storyState, 'none', false);
  assert.equal(clearedByNone.maskId, 'none');
  assert.equal(clearedByNone.modeB, -1);
});

test('sanitizeVfxState validates all 21 masks and clamps out-of-range inputs', () => {
  assert.equal(SGX_MASKS.length, 21);
  const sanitized = sanitizeVfxState({
    mode: 10,
    modeB: 10,
    maskId: 'etchCircuit',
    fps: 999,
    intensity: -2,
    scale: 12
  });
  assert.equal(sanitized.maskId, 'etchCircuit');
  assert.equal(sanitized.fps, 60);
  assert.equal(sanitized.intensity, 0);
  assert.equal(sanitized.scale, 5);
  assert.notEqual(sanitized.mode, sanitized.modeB);

  const rgb = hexToRgb('#FDCC0D');
  assert.ok(rgb.r > 0.98 && rgb.g > 0.79 && rgb.b < 0.06);
});
