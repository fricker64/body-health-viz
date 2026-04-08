import type { BodyRegion } from '../types';

export const BODY_REGIONS: BodyRegion[] = [
  { id: 'head', label: 'Head', yMin: 0.85, yMax: 1.0 },
  { id: 'face', label: 'Face', yMin: 0.87, yMax: 0.95 },
  { id: 'neck', label: 'Neck', yMin: 0.82, yMax: 0.86 },
  { id: 'shoulders', label: 'Shoulders', yMin: 0.76, yMax: 0.82 },
  { id: 'chest', label: 'Chest', yMin: 0.65, yMax: 0.76 },
  { id: 'upper-back', label: 'Upper Back', yMin: 0.65, yMax: 0.76 },
  { id: 'abdomen', label: 'Abdomen', yMin: 0.52, yMax: 0.65 },
  { id: 'lower-back', label: 'Lower Back', yMin: 0.50, yMax: 0.58 },
  { id: 'hips', label: 'Hips', yMin: 0.46, yMax: 0.52 },
  { id: 'upper-legs', label: 'Upper Legs', yMin: 0.30, yMax: 0.46 },
  { id: 'knees', label: 'Knees', yMin: 0.26, yMax: 0.30 },
  { id: 'lower-legs', label: 'Lower Legs', yMin: 0.10, yMax: 0.26 },
  { id: 'feet', label: 'Feet', yMin: 0.0, yMax: 0.10 },
  { id: 'arms', label: 'Arms', yMin: 0.45, yMax: 0.75 },
  { id: 'hands', label: 'Hands', yMin: 0.38, yMax: 0.45 },
  { id: 'skin', label: 'Skin (whole body)', yMin: 0.0, yMax: 1.0 },
  { id: 'brain', label: 'Brain', yMin: 0.90, yMax: 1.0 },
  { id: 'eyes', label: 'Eyes', yMin: 0.91, yMax: 0.95 },
  { id: 'teeth', label: 'Teeth/Mouth', yMin: 0.87, yMax: 0.90 },
  { id: 'reproductive', label: 'Reproductive', yMin: 0.44, yMax: 0.52 },
];

export function getRegionById(id: string): BodyRegion | undefined {
  return BODY_REGIONS.find((r) => r.id === id);
}
