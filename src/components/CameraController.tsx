import { useThree, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

interface CameraControllerProps {
  focusY?: number; // normalized 0-1
}

export default function CameraController({ focusY }: CameraControllerProps) {
  const { camera } = useThree();
  const targetLookAt = useRef(new THREE.Vector3(0, 0.9, 0));

  useFrame(() => {
    if (focusY !== undefined) {
      const worldY = focusY * 1.8;
      targetLookAt.current.lerp(new THREE.Vector3(0, worldY, 0), 0.05);
    } else {
      targetLookAt.current.lerp(new THREE.Vector3(0, 0.9, 0), 0.05);
    }
    camera.lookAt(targetLookAt.current);
  });

  return null;
}
