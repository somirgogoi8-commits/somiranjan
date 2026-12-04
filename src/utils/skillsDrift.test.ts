import test from 'node:test';
import assert from 'node:assert/strict';
import { computeSkillScrollDrift } from './skillsDrift';

test('computeSkillScrollDrift returns zeroed transforms when reducedMotion is enabled', () => {
  assert.deepEqual(computeSkillScrollDrift(0.4, 1500, 1.4, 1.2, true), {
    x: 0,
    y: 0,
    rotate: 0,
  });
});

test('computeSkillScrollDrift varies vertical float across scroll progress and reacts to scroll velocity', () => {
  const topStatic = computeSkillScrollDrift(0.1, 0, 1.2, 0.5, false);
  const bottomStatic = computeSkillScrollDrift(0.9, 0, 1.2, 0.5, false);
  assert.notEqual(topStatic.y, bottomStatic.y);
  assert.ok(topStatic.y > bottomStatic.y);

  const midStill = computeSkillScrollDrift(0.5, 0, 1.4, 0.8, false);
  const midFastDown = computeSkillScrollDrift(0.5, 1800, 1.4, 0.8, false);
  const midFastUp = computeSkillScrollDrift(0.5, -1800, 1.4, 0.8, false);

  assert.ok(midFastDown.y < midStill.y);
  assert.ok(midFastUp.y > midStill.y);
});

test('computeSkillScrollDrift clamps extreme scroll velocities safely within readable bounds', () => {
  const extreme = computeSkillScrollDrift(0.5, 999999, 1.5, 1.0, false);
  const capped = computeSkillScrollDrift(0.5, 2400, 1.5, 1.0, false);
  assert.deepEqual(extreme, capped);
  assert.ok(Math.abs(extreme.y) < 60);
  assert.ok(Math.abs(extreme.x) < 35);
});
