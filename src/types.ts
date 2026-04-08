export type Sex = 'male' | 'female';

export type AgeRange = '0-12' | '13-19' | '20-35' | '36-50' | '51-65' | '65+';

export const AGE_RANGES: AgeRange[] = ['0-12', '13-19', '20-35', '36-50', '51-65', '65+'];

export const AGE_LABELS: Record<AgeRange, string> = {
  '0-12': 'Child (0–12)',
  '13-19': 'Teen (13–19)',
  '20-35': 'Young Adult (20–35)',
  '36-50': 'Adult (36–50)',
  '51-65': 'Middle Age (51–65)',
  '65+': 'Senior (65+)',
};

export interface BodyRegion {
  id: string;
  label: string;
  // Y-axis range on the body model (0 = feet, 1 = top of head)
  yMin: number;
  yMax: number;
  // Optional lateral constraint (-1 = left, 1 = right, undefined = center)
  xMin?: number;
  xMax?: number;
}

export interface HealthRisk {
  id: string;
  name: string;
  region: string; // matches BodyRegion.id
  severity: number; // 0-1 intensity for heatmap
  description: string;
  commonQuestion: string;
}

export interface HealthProfile {
  sex: Sex;
  ageRange: AgeRange;
  risks: HealthRisk[];
}
