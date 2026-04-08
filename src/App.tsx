import { useState, useCallback, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import type { Sex, AgeRange, HealthRisk } from './types';
import { getProfile } from './data/healthRisks';
import { getRegionById } from './data/bodyRegions';
import HumanBody from './components/HumanBody';
import CameraController from './components/CameraController';
import ControlBar from './components/ControlBar';
import RiskPanel from './components/RiskPanel';
import HeatmapLegend from './components/HeatmapLegend';
import RiskTooltip from './components/RiskTooltip';

export default function App() {
  const [sex, setSex] = useState<Sex>('male');
  const [ageRange, setAgeRange] = useState<AgeRange>('20-35');
  const [hoveredRisk, setHoveredRisk] = useState<string | null>(null);
  const [selectedRisk, setSelectedRisk] = useState<HealthRisk | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const profile = useMemo(() => getProfile(sex, ageRange), [sex, ageRange]);
  const risks = profile?.risks ?? [];

  const hoveredRiskObj = useMemo(
    () => risks.find((r) => r.id === hoveredRisk) ?? null,
    [risks, hoveredRisk]
  );

  const focusY = useMemo(() => {
    if (selectedRisk) {
      const region = getRegionById(selectedRisk.region);
      if (region) return (region.yMin + region.yMax) / 2;
    }
    return undefined;
  }, [selectedRisk]);

  const handleSexChange = useCallback((s: Sex) => {
    setSex(s);
    setSelectedRisk(null);
    setHoveredRisk(null);
  }, []);

  const handleAgeChange = useCallback((a: AgeRange) => {
    setAgeRange(a);
    setSelectedRisk(null);
    setHoveredRisk(null);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  return (
    <div style={styles.root} onMouseMove={handleMouseMove}>
      <ControlBar
        sex={sex}
        ageRange={ageRange}
        onSexChange={handleSexChange}
        onAgeChange={handleAgeChange}
      />

      <Canvas
        camera={{ position: [0, 0.9, 2.8], fov: 40 }}
        style={styles.canvas}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#0a0c1c']} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[2, 3, 2]} intensity={0.8} />
        <directionalLight position={[-2, 1, -1]} intensity={0.3} color="#6688ff" />

        <Stars radius={50} depth={30} count={2000} factor={3} fade speed={0.5} />

        <HumanBody
          sex={sex}
          risks={risks}
          hoveredRisk={hoveredRisk}
          onRegionHover={setHoveredRisk}
        />

        <OrbitControls
          enablePan={false}
          minDistance={1.5}
          maxDistance={5}
          target={[0, 0.9, 0]}
          enableDamping
          dampingFactor={0.08}
        />

        <CameraController focusY={focusY} />

        <gridHelper args={[4, 20, '#1a1e3a', '#1a1e3a']} position={[0, 0, 0]} />
      </Canvas>

      <RiskPanel
        risks={risks}
        hoveredRisk={hoveredRisk}
        onHoverRisk={setHoveredRisk}
        selectedRisk={selectedRisk}
        onSelectRisk={setSelectedRisk}
      />

      <HeatmapLegend />

      <RiskTooltip risk={hoveredRiskObj} mouseX={mousePos.x} mouseY={mousePos.y} />

      <div style={styles.titleBlock}>
        <h1 style={styles.h1}>Body Health Map</h1>
        <p style={styles.tagline}>
          Interactive health risk visualization by age & sex
        </p>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    width: '100vw',
    height: '100vh',
    overflow: 'hidden',
    position: 'relative',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  canvas: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  titleBlock: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    zIndex: 10,
  },
  h1: {
    margin: 0,
    fontSize: 22,
    fontWeight: 700,
    color: '#fff',
    letterSpacing: -0.5,
  },
  tagline: {
    margin: '2px 0 0',
    fontSize: 13,
    color: 'rgba(255,255,255,0.4)',
  },
};
