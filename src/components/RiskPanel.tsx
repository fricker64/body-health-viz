import type { HealthRisk } from '../types';
import { getRegionById } from '../data/bodyRegions';

interface RiskPanelProps {
  risks: HealthRisk[];
  hoveredRisk: string | null;
  onHoverRisk: (id: string | null) => void;
  selectedRisk: HealthRisk | null;
  onSelectRisk: (risk: HealthRisk | null) => void;
}

function severityLabel(s: number): string {
  if (s >= 0.8) return 'High';
  if (s >= 0.5) return 'Moderate';
  return 'Low';
}

function severityColor(s: number): string {
  if (s >= 0.8) return '#ff4444';
  if (s >= 0.5) return '#ffaa22';
  return '#44aaff';
}

export default function RiskPanel({
  risks,
  hoveredRisk,
  onHoverRisk,
  selectedRisk,
  onSelectRisk,
}: RiskPanelProps) {
  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Health Concerns</h3>
      <p style={styles.subtitle}>Common questions at this age</p>

      <div style={styles.list}>
        {risks.map((risk) => {
          const region = getRegionById(risk.region);
          const isHovered = hoveredRisk === risk.id;
          const isSelected = selectedRisk?.id === risk.id;

          return (
            <div
              key={risk.id}
              style={{
                ...styles.card,
                borderColor: isHovered || isSelected ? severityColor(risk.severity) : 'rgba(255,255,255,0.1)',
                background: isSelected
                  ? 'rgba(255,255,255,0.12)'
                  : isHovered
                    ? 'rgba(255,255,255,0.08)'
                    : 'rgba(255,255,255,0.03)',
              }}
              onMouseEnter={() => onHoverRisk(risk.id)}
              onMouseLeave={() => onHoverRisk(null)}
              onClick={() => onSelectRisk(isSelected ? null : risk)}
            >
              <div style={styles.cardHeader}>
                <span style={styles.riskName}>{risk.name}</span>
                <span
                  style={{
                    ...styles.badge,
                    background: severityColor(risk.severity),
                  }}
                >
                  {severityLabel(risk.severity)}
                </span>
              </div>
              <div style={styles.question}>"{risk.commonQuestion}"</div>
              {region && <div style={styles.region}>{region.label}</div>}
              {isSelected && (
                <div style={styles.description}>{risk.description}</div>
              )}
            </div>
          );
        })}
      </div>

      {risks.length === 0 && (
        <div style={styles.empty}>Select an age range and sex to see health concerns.</div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 380,
    background: 'rgba(10, 12, 28, 0.85)',
    backdropFilter: 'blur(20px)',
    borderLeft: '1px solid rgba(255,255,255,0.08)',
    padding: '24px 20px',
    overflowY: 'auto',
    zIndex: 10,
  },
  title: {
    margin: 0,
    fontSize: 18,
    fontWeight: 600,
    color: '#fff',
  },
  subtitle: {
    margin: '4px 0 20px',
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  card: {
    padding: '12px 14px',
    borderRadius: 10,
    border: '1px solid rgba(255,255,255,0.1)',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  riskName: {
    fontSize: 14,
    fontWeight: 600,
    color: '#fff',
  },
  badge: {
    fontSize: 11,
    fontWeight: 600,
    padding: '2px 8px',
    borderRadius: 20,
    color: '#fff',
  },
  question: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  region: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.4)',
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  description: {
    marginTop: 8,
    fontSize: 13,
    color: 'rgba(255,255,255,0.65)',
    lineHeight: 1.5,
  },
  empty: {
    textAlign: 'center' as const,
    color: 'rgba(255,255,255,0.4)',
    fontSize: 14,
    marginTop: 40,
  },
};
