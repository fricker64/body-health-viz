export default function HeatmapLegend() {
  return (
    <div style={styles.container}>
      <span style={styles.label}>Low Risk</span>
      <div style={styles.gradient} />
      <span style={styles.label}>High Risk</span>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    position: 'absolute',
    bottom: 24,
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '8px 16px',
    background: 'rgba(10, 12, 28, 0.8)',
    backdropFilter: 'blur(12px)',
    borderRadius: 30,
    border: '1px solid rgba(255,255,255,0.1)',
    zIndex: 10,
  },
  label: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.5)',
    fontWeight: 500,
  },
  gradient: {
    width: 120,
    height: 8,
    borderRadius: 4,
    background: 'linear-gradient(to right, #3399ee, #eedd33, #ff6622, #ee2222)',
  },
};
