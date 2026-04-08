import * as THREE from 'three';
import type { HealthRisk } from '../types';
import { getRegionById } from '../data/bodyRegions';

/**
 * Builds a heatmap intensity function based on the active health risks.
 * Returns intensity 0-1 for a given normalized Y position on the body.
 */
export function buildHeatmapLookup(risks: HealthRisk[]): (y: number) => number {
  if (risks.length === 0) return () => 0;

  // Build region intensity map
  const regionIntensities: { yMin: number; yMax: number; severity: number }[] = [];

  for (const risk of risks) {
    const region = getRegionById(risk.region);
    if (!region) continue;
    regionIntensities.push({
      yMin: region.yMin,
      yMax: region.yMax,
      severity: risk.severity,
    });
  }

  return (y: number) => {
    let maxIntensity = 0;
    for (const r of regionIntensities) {
      if (y >= r.yMin && y <= r.yMax) {
        maxIntensity = Math.max(maxIntensity, r.severity);
      }
    }
    return maxIntensity;
  };
}

/**
 * Maps intensity 0-1 to a color for the heatmap.
 * 0 = cool blue/transparent, 1 = hot red
 */
export function intensityToColor(intensity: number): THREE.Color {
  if (intensity <= 0) return new THREE.Color(0.3, 0.4, 0.5); // neutral body color
  // Interpolate: blue -> yellow -> orange -> red
  const r = Math.min(1, intensity * 2);
  const g = Math.max(0, 1 - intensity * 1.5) * 0.8;
  const b = Math.max(0, 0.5 - intensity);
  return new THREE.Color(r, g, b);
}
