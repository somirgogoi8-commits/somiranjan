import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampProgress,
  computeMorphWeights,
  dampValue,
  getActiveMilestone,
  mapProgressToVideoTime,
} from './scrollTimeline';

const MILESTONES = [
  { id: 'm1', start: 0.0, end: 0.24 },
  { id: 'm2', start: 0.24, end: 0.56 },
  { id: 'm3', start: 0.56, end: 0.81 },
  { id: 'm4', start: 0.81, end: 1.0 },
] as const;

test('clampProgress safely bounds out-of-range and non-finite inputs', () => {
  assert.equal(clampProgress(-0.5), 0);
  assert.equal(clampProgress(1.8), 1);
  assert.equal(clampProgress(0.42), 0.42);
  assert.equal(clampProgress(Number.NaN), 0);
  assert.equal(clampProgress(Number.POSITIVE_INFINITY), 0);
});

test('getActiveMilestone resolves non-uniform ranges accurately forward and backward', () => {
  const start = getActiveMilestone(0, MILESTONES);
  assert.equal(start.index, 0);
  assert.equal(start.milestone.id, 'm1');
  assert.equal(start.localProgress, 0);

  const midPhaseTwo = getActiveMilestone(0.4, MILESTONES);
  assert.equal(midPhaseTwo.index, 1);
  assert.equal(midPhaseTwo.milestone.id, 'm2');
  assert.ok(Math.abs(midPhaseTwo.localProgress - 0.5) < 1e-6);

  const boundaryPhaseThree = getActiveMilestone(0.56, MILESTONES);
  assert.equal(boundaryPhaseThree.index, 2);
  assert.equal(boundaryPhaseThree.milestone.id, 'm3');
  assert.equal(boundaryPhaseThree.localProgress, 0);

  const end = getActiveMilestone(1.0, MILESTONES);
  assert.equal(end.index, 3);
  assert.equal(end.milestone.id, 'm4');
  assert.equal(end.localProgress, 1);

  // Reverse scroll back to Phase 1
  const reversed = getActiveMilestone(0.12, MILESTONES);
  assert.equal(reversed.index, 0);
  assert.ok(Math.abs(reversed.localProgress - 0.5) < 1e-6);
});

test('mapProgressToVideoTime maps normalized progress safely without overshooting duration', () => {
  assert.equal(mapProgressToVideoTime(0, 10), 0);
  assert.equal(mapProgressToVideoTime(0.5, 10), 5);
  assert.equal(mapProgressToVideoTime(1, 10), 9.98);
  assert.equal(mapProgressToVideoTime(0.5, 0), 0);
  assert.equal(mapProgressToVideoTime(0.5, Number.NaN), 0);
});

test('dampValue approaches target smoothly and monotonically', () => {
  const step1 = dampValue(0, 1, 8, 0.016);
  const step2 = dampValue(step1, 1, 8, 0.016);
  assert.ok(step1 > 0 && step1 < 1);
  assert.ok(step2 > step1 && step2 < 1);
  assert.equal(dampValue(0.5, 1, 8, 0), 0.5);
});

test('computeMorphWeights drives phase-aligned transitions and reverses identically', () => {
  const early = computeMorphWeights(0.05);
  const fluid = computeMorphWeights(0.45);
  const split = computeMorphWeights(0.75);
  const finale = computeMorphWeights(1.0);

  assert.ok(fluid.chromeRipples > early.chromeRipples);
  assert.ok(split.monolithSplit > early.monolithSplit);
  assert.ok(finale.roseIntensity > early.roseIntensity);
  assert.ok(finale.rotationY > split.rotationY);

  // Deterministic reverse parity
  assert.deepEqual(computeMorphWeights(0.45), fluid);
});
