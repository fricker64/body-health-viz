import type { HealthRisk } from '../types';
import { getRegionById } from '../data/bodyRegions';

interface RiskTooltipProps {
  risk: HealthRisk | null;
  mouseX: number;
  mouseY: number;
}

export default function RiskTooltip({ risk, mouseX, mouseY }: RiskTooltipProps) {
  if (!risk) return null;

  const region = getRegionById(risk.region);

  return (
    <div
      style={{
        position: 'fixed',
        left: mouseX + 16,
        top: mouseY - 10,
        padding: '10px 14px',
        background: 'rgba(15, 18, 35, 0.95)',
        backdropFilter: 'blur(12px)',
        borderRadius: 10,
        border: '1px solid rgba(255,255,255,0.15)',
        maxWidth: 260,
        pointerEvents: 'none',
        zIndex: 100,
        transition: 'opacity 0.15s',
      }}
    >
      <div style={{ fontSize: 14, fontWeight: 600, color: '#fff', marginBottom: 4 }}>
        {risk.name}
      </div>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', fontStyle: 'italic' }}>
        "{risk.commonQuestion}"
      </div>
      {region && (
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 4 }}>
          {region.label}
        </div>
      )}
    </div>
  );
}
