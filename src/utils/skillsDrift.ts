import { clampProgress } from './scrollTimeline';

export interface SkillDriftTransform {
  x: number;
  y: number;
  rotate: number;
}

/**
 * Computes organic floating and drifting offsets for an individual technology tile
 * driven by both normalized ScrollTrigger progress [0, 1] and clamped scroll velocity (px/s).
 * Deterministic and symmetric so forward and reverse scrolling feel fluid and natural.
 */
export function computeSkillScrollDrift(
  scrollProgress: number,
  velocityPxPerSec: number,
  depthFactor: number,
  driftPhase: number,
  reducedMotion = false,
): SkillDriftTransform {
  if (reducedMotion) {
    return { x: 0, y: 0, rotate: 0 };
  }

  const p = clampProgress(scrollProgress);
  const safeDepth = Number.isFinite(depthFactor) ? Math.max(0.4, Math.min(2.0, depthFactor)) : 1;
  const safePhase = Number.isFinite(driftPhase) ? driftPhase : 0;

  // Clamp velocity so ultra-fast trackpad flings stay smooth and readable (never flying off layout)
  const safeVel = Number.isFinite(velocityPxPerSec)
    ? Math.max(-2400, Math.min(2400, velocityPxPerSec))
    : 0;
  const normalizedVel = safeVel / 2400; // [-1, 1]

  // Organic float displacement driven by scroll progress across the viewport
  const centeredProgress = (p - 0.5) * 2; // [-1, 1]
  const baseFloatY = -centeredProgress * 18 * safeDepth + Math.sin(p * Math.PI * 2 + safePhase) * 6.5;
  const baseDriftX = Math.cos(p * Math.PI * 1.8 + safePhase) * 8.5 * (safeDepth * 0.75);

  // Scroll-speed responsive inertia kick (adds tactile buoying proportional to scroll speed)
  const velocityOffsetY = -normalizedVel * 14 * safeDepth;
  const velocityOffsetX = normalizedVel * Math.sin(safePhase) * 6;
  const rotate = normalizedVel * 2.2 * Math.cos(safePhase) + Math.sin(p * Math.PI * 2 + safePhase) * 0.85;

  return {
    x: Number((baseDriftX + velocityOffsetX).toFixed(2)),
    y: Number((baseFloatY + velocityOffsetY).toFixed(2)),
    rotate: Number(rotate.toFixed(2)),
  };
}
