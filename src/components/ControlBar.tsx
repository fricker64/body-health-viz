import type { Sex, AgeRange } from '../types';
import { AGE_RANGES, AGE_LABELS } from '../types';

interface ControlBarProps {
  sex: Sex;
  ageRange: AgeRange;
  onSexChange: (sex: Sex) => void;
  onAgeChange: (age: AgeRange) => void;
}

export default function ControlBar({ sex, ageRange, onSexChange, onAgeChange }: ControlBarProps) {
  return (
    <div style={styles.container}>
      <div style={styles.section}>
        <label style={styles.label}>Biological Sex</label>
        <div style={styles.toggleGroup}>
          {(['male', 'female'] as Sex[]).map((s) => (
            <button
              key={s}
              onClick={() => onSexChange(s)}
              style={{
                ...styles.toggleBtn,
                ...(sex === s ? styles.toggleActive : {}),
              }}
            >
              {s === 'male' ? '♂ Male' : '♀ Female'}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.divider} />

      <div style={styles.section}>
        <label style={styles.label}>Age Range</label>
        <div style={styles.ageGroup}>
          {AGE_RANGES.map((a) => (
            <button
              key={a}
              onClick={() => onAgeChange(a)}
              style={{
                ...styles.ageBtn,
                ...(ageRange === a ? styles.ageBtnActive : {}),
              }}
            >
              {AGE_LABELS[a]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 380,
    display: 'flex',
    alignItems: 'center',
    gap: 24,
    padding: '16px 24px',
    background: 'rgba(10, 12, 28, 0.85)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
    zIndex: 10,
  },
  section: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: 600,
    color: 'rgba(255,255,255,0.5)',
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
    whiteSpace: 'nowrap' as const,
  },
  toggleGroup: {
    display: 'flex',
    gap: 0,
    borderRadius: 8,
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.15)',
  },
  toggleBtn: {
    padding: '8px 18px',
    fontSize: 13,
    fontWeight: 500,
    color: 'rgba(255,255,255,0.6)',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  toggleActive: {
    background: 'rgba(100, 140, 255, 0.3)',
    color: '#fff',
  },
  divider: {
    width: 1,
    height: 32,
    background: 'rgba(255,255,255,0.1)',
  },
  ageGroup: {
    display: 'flex',
    gap: 6,
    flexWrap: 'wrap' as const,
  },
  ageBtn: {
    padding: '6px 14px',
    fontSize: 12,
    fontWeight: 500,
    color: 'rgba(255,255,255,0.6)',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 20,
    cursor: 'pointer',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap' as const,
  },
  ageBtnActive: {
    background: 'rgba(100, 140, 255, 0.3)',
    borderColor: 'rgba(100, 140, 255, 0.5)',
    color: '#fff',
  },
};
