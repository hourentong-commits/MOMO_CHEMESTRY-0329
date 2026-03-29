import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Text } from '@react-three/drei';
import * as THREE from 'three';
import { PowerUp } from '../store/gameStore';

interface PowerUpItemProps {
  type: PowerUp['type'];
  position: [number, number, number];
  onCollect: () => void;
}

export const PowerUpItem: React.FC<PowerUpItemProps> = ({ type, position, onCollect }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const getColor = () => {
    switch (type) {
      case 'double_xp': return '#10b981'; // Emerald
      case 'instant_level': return '#3b82f6'; // Blue
      case 'rare_reward': return '#f59e0b'; // Amber
      default: return '#ffffff';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'double_xp': return '2X';
      case 'instant_level': return 'LVL';
      case 'rare_reward': return 'RARE';
      default: return '?';
    }
  };

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.02;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1} position={position}>
      <group onClick={(e) => { e.stopPropagation(); onCollect(); }}>
        {/* Outer Glow Sphere */}
        <Sphere args={[0.6, 32, 32]}>
          <MeshDistortMaterial
            color={getColor()}
            speed={3}
            distort={0.4}
            radius={1}
            transparent
            opacity={0.3}
          />
        </Sphere>

        {/* Inner Core */}
        <mesh ref={meshRef}>
          <octahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial 
            color={getColor()} 
            emissive={getColor()} 
            emissiveIntensity={2} 
            metalness={0.8} 
            roughness={0.2} 
          />
        </mesh>

        {/* Floating Label */}
        <Text
          position={[0, 0.8, 0]}
          fontSize={0.25}
          color="white"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
          anchorX="center"
          anchorY="middle"
        >
          {getIcon()}
          <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.5} />
        </Text>

        {/* Point Light for Glow Effect */}
        <pointLight color={getColor()} intensity={1.5} distance={3} />
      </group>
    </Float>
  );
};
