import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { HealthRisk, Sex } from '../types';
import { buildHeatmapLookup } from '../utils/heatmap';
import { getRegionById } from '../data/bodyRegions';

interface HumanBodyProps {
  sex: Sex;
  risks: HealthRisk[];
  hoveredRisk: string | null;
  onRegionHover: (regionId: string | null) => void;
}

// Procedural body geometry: torso + head + limbs using merged buffer geometry
function createBodyGeometry(sex: Sex): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];

  // All y-values normalized 0-1 then mapped to world coords: 0 = feet, ~1.8 = head top
  const h = 1.8; // total height

  // Head - sphere
  const headRadius = sex === 'female' ? 0.115 : 0.125;
  const head = new THREE.SphereGeometry(headRadius, 32, 24);
  head.translate(0, h * 0.93, 0);
  parts.push(head);

  // Neck - cylinder
  const neck = new THREE.CylinderGeometry(0.045, 0.055, h * 0.04, 16);
  neck.translate(0, h * 0.845, 0);
  parts.push(neck);

  // Torso
  const torsoWidth = sex === 'female' ? 0.15 : 0.18;
  const waistWidth = sex === 'female' ? 0.12 : 0.16;

  // Upper torso (chest)
  const upperTorso = new THREE.CylinderGeometry(torsoWidth, waistWidth, h * 0.2, 16);
  upperTorso.translate(0, h * 0.72, 0);
  parts.push(upperTorso);

  // Lower torso (abdomen)
  const hipWidth = sex === 'female' ? 0.17 : 0.15;
  const lowerTorso = new THREE.CylinderGeometry(waistWidth, hipWidth, h * 0.15, 16);
  lowerTorso.translate(0, h * 0.56, 0);
  parts.push(lowerTorso);

  // Hips/pelvis
  const pelvis = new THREE.SphereGeometry(hipWidth, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5);
  pelvis.translate(0, h * 0.49, 0);
  parts.push(pelvis);

  // Upper legs
  const legTopRadius = sex === 'female' ? 0.07 : 0.075;
  const legBotRadius = 0.045;
  const legSpacing = sex === 'female' ? 0.08 : 0.075;
  for (const side of [-1, 1]) {
    const upperLeg = new THREE.CylinderGeometry(legTopRadius, legBotRadius, h * 0.22, 12);
    upperLeg.translate(side * legSpacing, h * 0.36, 0);
    parts.push(upperLeg);

    // Knee
    const knee = new THREE.SphereGeometry(0.05, 12, 12);
    knee.translate(side * legSpacing, h * 0.27, 0);
    parts.push(knee);

    // Lower leg
    const lowerLeg = new THREE.CylinderGeometry(0.04, 0.035, h * 0.2, 12);
    lowerLeg.translate(side * legSpacing, h * 0.16, 0);
    parts.push(lowerLeg);

    // Foot
    const foot = new THREE.BoxGeometry(0.06, 0.03, 0.12);
    foot.translate(side * legSpacing, h * 0.015, 0.02);
    parts.push(foot);
  }

  // Arms
  const shoulderY = h * 0.78;
  const shoulderSpread = torsoWidth + 0.03;
  for (const side of [-1, 1]) {
    // Shoulder
    const shoulder = new THREE.SphereGeometry(0.045, 12, 12);
    shoulder.translate(side * shoulderSpread, shoulderY, 0);
    parts.push(shoulder);

    // Upper arm
    const upperArm = new THREE.CylinderGeometry(0.035, 0.03, h * 0.16, 10);
    upperArm.translate(side * (shoulderSpread + 0.01), h * 0.68, 0);
    parts.push(upperArm);

    // Elbow
    const elbow = new THREE.SphereGeometry(0.032, 10, 10);
    elbow.translate(side * (shoulderSpread + 0.01), h * 0.60, 0);
    parts.push(elbow);

    // Forearm
    const forearm = new THREE.CylinderGeometry(0.028, 0.022, h * 0.15, 10);
    forearm.translate(side * (shoulderSpread + 0.015), h * 0.51, 0);
    parts.push(forearm);

    // Hand
    const hand = new THREE.SphereGeometry(0.03, 10, 10);
    hand.translate(side * (shoulderSpread + 0.015), h * 0.42, 0);
    parts.push(hand);
  }

  // Chest additions for female
  if (sex === 'female') {
    for (const side of [-1, 1]) {
      const breast = new THREE.SphereGeometry(0.055, 16, 16);
      breast.translate(side * 0.06, h * 0.73, 0.07);
      parts.push(breast);
    }
  }

  // Merge all parts
  const merged = new THREE.BufferGeometry();
  const allPositions: number[] = [];
  const allNormals: number[] = [];
  const allIndices: number[] = [];
  let indexOffset = 0;

  for (const part of parts) {
    const pos = part.getAttribute('position') as THREE.BufferAttribute;
    const norm = part.getAttribute('normal') as THREE.BufferAttribute;
    const idx = part.getIndex();

    for (let i = 0; i < pos.count; i++) {
      allPositions.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      allNormals.push(norm.getX(i), norm.getY(i), norm.getZ(i));
    }

    if (idx) {
      const idxArray = idx.array;
      for (let i = 0; i < idx.count; i++) {
        allIndices.push(idxArray[i] + indexOffset);
      }
    }
    indexOffset += pos.count;
    part.dispose();
  }

  merged.setAttribute('position', new THREE.Float32BufferAttribute(allPositions, 3));
  merged.setAttribute('normal', new THREE.Float32BufferAttribute(allNormals, 3));
  merged.setIndex(allIndices);
  merged.computeBoundingBox();

  return merged;
}

// Custom shader material for heatmap overlay
const heatmapVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vY;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    vY = position.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const heatmapFragmentShader = `
  uniform float uHeatmap[64]; // 64 vertical samples
  uniform float uTime;
  uniform vec3 uHighlightColor;
  uniform float uHighlightMin;
  uniform float uHighlightMax;
  uniform float uHighlightActive;

  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vY;

  vec3 heatColor(float intensity) {
    if (intensity <= 0.0) return vec3(0.55, 0.58, 0.65); // neutral skin

    // Cool to warm: blue-teal -> yellow -> orange -> red
    vec3 cold = vec3(0.2, 0.6, 0.9);
    vec3 mid = vec3(1.0, 0.85, 0.2);
    vec3 warm = vec3(1.0, 0.4, 0.1);
    vec3 hot = vec3(0.95, 0.1, 0.1);

    if (intensity < 0.33) return mix(cold, mid, intensity / 0.33);
    if (intensity < 0.66) return mix(mid, warm, (intensity - 0.33) / 0.33);
    return mix(warm, hot, (intensity - 0.66) / 0.34);
  }

  void main() {
    // Normalize Y to 0-1 range (body is 0 to 1.8)
    float normalizedY = clamp(vY / 1.8, 0.0, 1.0);

    // Sample heatmap
    float idx = normalizedY * 63.0;
    int i0 = int(floor(idx));
    int i1 = min(i0 + 1, 63);
    float frac = fract(idx);
    float intensity = mix(uHeatmap[i0], uHeatmap[i1], frac);

    // Base color from heatmap
    vec3 baseColor = heatColor(intensity);

    // Highlight hover
    if (uHighlightActive > 0.5) {
      if (normalizedY >= uHighlightMin && normalizedY <= uHighlightMax) {
        float pulse = 0.5 + 0.5 * sin(uTime * 4.0);
        baseColor = mix(baseColor, uHighlightColor, 0.3 + 0.2 * pulse);
      }
    }

    // Simple diffuse lighting
    vec3 lightDir = normalize(vec3(0.5, 1.0, 0.8));
    float diff = max(dot(vNormal, lightDir), 0.0) * 0.7 + 0.3;

    // Rim light for depth
    vec3 viewDir = normalize(cameraPosition - vPosition);
    float rim = 1.0 - max(dot(viewDir, vNormal), 0.0);
    rim = pow(rim, 3.0) * 0.3;

    // Heat glow for active regions
    float glow = intensity > 0.0 ? intensity * (0.05 + 0.03 * sin(uTime * 2.0 + normalizedY * 10.0)) : 0.0;

    vec3 finalColor = baseColor * diff + vec3(rim) + vec3(glow);
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export default function HumanBody({ sex, risks, hoveredRisk, onRegionHover }: HumanBodyProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(() => createBodyGeometry(sex), [sex]);

  const heatmapLookup = useMemo(() => buildHeatmapLookup(risks), [risks]);

  // Build the 64-sample heatmap array
  const heatmapArray = useMemo(() => {
    const arr = new Float32Array(64);
    for (let i = 0; i < 64; i++) {
      arr[i] = heatmapLookup(i / 63);
    }
    return arr;
  }, [heatmapLookup]);

  // Find highlight region from hovered risk
  const highlightRegion = useMemo(() => {
    if (!hoveredRisk) return { min: 0, max: 0, active: false };
    const risk = risks.find((r) => r.id === hoveredRisk);
    if (!risk) return { min: 0, max: 0, active: false };
    const region = getRegionById(risk.region);
    if (!region) return { min: 0, max: 0, active: false };
    return { min: region.yMin, max: region.yMax, active: true };
  }, [hoveredRisk, risks]);

  const uniforms = useMemo(
    () => ({
      uHeatmap: { value: heatmapArray },
      uTime: { value: 0 },
      uHighlightColor: { value: new THREE.Color(1, 1, 1) },
      uHighlightMin: { value: 0 },
      uHighlightMax: { value: 0 },
      uHighlightActive: { value: 0 },
    }),
    []
  );

  // Update heatmap data when risks change
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uHeatmap.value = heatmapArray;
    }
  }, [heatmapArray]);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uHighlightMin.value = highlightRegion.min;
      materialRef.current.uniforms.uHighlightMax.value = highlightRegion.max;
      materialRef.current.uniforms.uHighlightActive.value = highlightRegion.active ? 1.0 : 0.0;
    }
  }, [highlightRegion]);

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  // Raycasting for region detection
  const handlePointerMove = (e: { stopPropagation: () => void; point: THREE.Vector3 }) => {
    e.stopPropagation();
    const y = e.point.y;
    const normalizedY = Math.max(0, Math.min(1, y / 1.8));

    // Find which risk regions contain this Y
    for (const risk of risks) {
      const region = getRegionById(risk.region);
      if (region && normalizedY >= region.yMin && normalizedY <= region.yMax) {
        onRegionHover(risk.id);
        return;
      }
    }
    onRegionHover(null);
  };

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      onPointerMove={handlePointerMove as any}
      onPointerLeave={() => onRegionHover(null)}
    >
      <shaderMaterial
        ref={materialRef}
        vertexShader={heatmapVertexShader}
        fragmentShader={heatmapFragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}
