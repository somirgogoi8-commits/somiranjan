export interface MilestoneRange {
  id: string;
  start: number;
  end: number;
}

export interface ActiveMilestoneState<T extends MilestoneRange> {
  index: number;
  milestone: T;
  localProgress: number;
  clampedProgress: number;
}

export interface MonolithMorphState {
  chromeRipples: number;
  monolithSplit: number;
  ceruleanIntensity: number;
  roseIntensity: number;
  ringElevation: number;
  cameraZ: number;
  rotationY: number;
}

/**
 * Clamps scroll progress cleanly into [0, 1], protecting against NaN or Infinity.
 */
export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Resolves the active non-uniform milestone and local intra-milestone progress [0, 1]
 * for any forward or reverse scroll progress.
 */
export function getActiveMilestone<T extends MilestoneRange>(
  progress: number,
  milestones: readonly T[],
): ActiveMilestoneState<T> {
  if (milestones.length === 0) {
    throw new Error('At least one milestone is required.');
  }

  const clampedProgress = clampProgress(progress);

  for (let i = 0; i < milestones.length; i++) {
    const m = milestones[i];
    const isLast = i === milestones.length - 1;
    const withinRange = isLast
      ? clampedProgress >= m.start && clampedProgress <= m.end
      : clampedProgress >= m.start && clampedProgress < m.end;

    if (withinRange) {
      const span = Math.max(m.end - m.start, 0.0001);
      const localProgress = clampProgress((clampedProgress - m.start) / span);
      return {
        index: i,
        milestone: m,
        localProgress,
        clampedProgress,
      };
    }
  }

  // Fallback for progress outside defined start/end bounds
  if (clampedProgress < milestones[0].start) {
    return {
      index: 0,
      milestone: milestones[0],
      localProgress: 0,
      clampedProgress,
    };
  }

  const lastIndex = milestones.length - 1;
  return {
    index: lastIndex,
    milestone: milestones[lastIndex],
    localProgress: 1,
    clampedProgress,
  };
}

/**
 * Maps normalized scroll progress [0, 1] to exact video playback timestamp in seconds.
 */
export function mapProgressToVideoTime(progress: number, durationSeconds: number): number {
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return 0;
  }
  const p = clampProgress(progress);
  // Prevent seeking past final decodable frame
  const safeMax = Math.max(0, durationSeconds - 0.02);
  return Math.min(safeMax, p * durationSeconds);
}

/**
 * Frame-rate independent exponential damping.
 */
export function dampValue(
  current: number,
  target: number,
  lambda: number,
  deltaSeconds: number,
): number {
  const safeDelta = Number.isFinite(deltaSeconds) && deltaSeconds > 0 ? Math.min(deltaSeconds, 0.1) : 0;
  const factor = 1 - Math.exp(-lambda * safeDelta);
  return current + (target - current) * factor;
}

/**
 * Smoothstep helper for organic non-linear stage transitions.
 */
export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 === edge0) return x < edge0 ? 0 : 1;
  const t = clampProgress((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Computes deterministic 3D sculpture transformation parameters synchronized to the
 * 4 non-uniform milestones (0.00-0.24, 0.24-0.56, 0.56-0.81, 0.81-1.00).
 */
export function computeMorphWeights(progress: number): MonolithMorphState {
  const p = clampProgress(progress);

  // Phase 1 -> 2: Fluid chrome ripples build sharply between 0.20 and 0.55
  const chromeRipples =
    0.18 + smoothstep(0.18, 0.52, p) * 0.82 - smoothstep(0.84, 1.0, p) * 0.25;

  // Phase 3: Modular shell separation peaks between 0.56 and 0.84, then unifies slightly at finale
  const monolithSplit =
    smoothstep(0.52, 0.76, p) * 1.0 - smoothstep(0.84, 1.0, p) * 0.32;

  // Cerulean Blue dominates early, stays active through dual convergence
  const ceruleanIntensity = 0.85 + smoothstep(0.0, 0.3, p) * 0.45 - smoothstep(0.55, 0.78, p) * 0.25 + smoothstep(0.82, 1.0, p) * 0.35;

  // Neon Rose swells in Phase 2-3 and locks into dual resonance in Phase 4
  const roseIntensity = 0.3 + smoothstep(0.24, 0.72, p) * 1.15;

  // Orbital rings elevate across phases
  const ringElevation = smoothstep(0.24, 0.88, p);

  // Camera glides subtly closer then pulls back for full unified composition
  const cameraZ = 6.2 - smoothstep(0.15, 0.65, p) * 1.15 + smoothstep(0.78, 1.0, p) * 0.65;

  // Deterministic full revolution with scroll (reverses cleanly on upward scroll)
  const rotationY = p * Math.PI * 2.25;

  return {
    chromeRipples,
    monolithSplit,
    ceruleanIntensity,
    roseIntensity,
    ringElevation,
    cameraZ,
    rotationY,
  };
}
