import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Sphere, Cylinder, MeshDistortMaterial, Box, Html, Sky, Cloud, Stars, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { SpriteCharacter } from './SpriteCharacter';
import { useGameStore, PowerUp } from '../store/gameStore';
import { CHEMISTRY_DATA } from '../data/chemistry';
import { PowerUpItem } from './PowerUpItem';

function ScatteredItem({ id, itemId, position }: { id: string, itemId: string, position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  const itemData = CHEMISTRY_DATA.Items.find(i => i.id === itemId);
  const playerPosition = useGameStore(state => state.playerPosition);
  const pickupItem = useGameStore(state => state.pickupItem);

  useFrame((state) => {
    if (ref.current) {
      // Floating animation only, no rotation so text stays readable
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 3 + position[0]) * 0.1;

      // Check distance for pickup
      const dist = new THREE.Vector3(...position).distanceTo(new THREE.Vector3(...playerPosition));
      if (dist < 2.5) {
        pickupItem(id);
      }
    }
  });

  // Handle Power-ups
  if (itemId.startsWith('pw_')) {
    const type = itemId.replace('pw_', '') as PowerUp['type'];
    return (
      <group ref={ref} position={position}>
        <PowerUpItem type={type} position={[0, 0, 0]} onCollect={() => pickupItem(id)} />
      </group>
    );
  }

  if (!itemData) return null;

  return (
    <group ref={ref} position={position}>
      <Sphere args={[0.5, 32, 32]}>
        <meshPhysicalMaterial 
          color={itemData.baseColor} 
          metalness={0.8} 
          roughness={0.2} 
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive={itemData.baseColor} 
          emissiveIntensity={0.4} 
        />
      </Sphere>
      {/* HTML Label for perfect readability - Made larger and clearer */}
      <Html position={[0, 0.8, 0]} center distanceFactor={8} zIndexRange={[100, 0]}>
        <div className="bg-black/90 backdrop-blur-xl text-white px-4 py-1.5 rounded-full font-black text-2xl border-2 shadow-[0_0_15px_rgba(0,0,0,0.8)] whitespace-nowrap"
             style={{ 
               color: itemData.baseColor === '#FFFFFF' ? '#F8FAFC' : itemData.baseColor,
               borderColor: itemData.baseColor === '#FFFFFF' ? 'rgba(255,255,255,0.4)' : `${itemData.baseColor}80`,
               textShadow: '0 2px 4px rgba(0,0,0,0.8)'
             }}>
          {itemData.formula}
        </div>
      </Html>
    </group>
  );
}

export function GameScene() {
  const vesselRef = useRef<THREE.Group>(null);
  const scatteredItems = useGameStore(state => state.scatteredItems);

  useFrame((state) => {
    if (vesselRef.current) {
      vesselRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group>
      {/* Beautiful Sky and Environment */}
      <Sky distance={450000} sunPosition={[5, 10, 8]} inclination={0.2} azimuth={0.25} turbidity={0.3} rayleigh={0.4} mieCoefficient={0.005} mieDirectionalG={0.8} />
      <Stars radius={100} depth={50} count={3000} factor={3} saturation={0.5} fade speed={0.5} />
      
      {/* Clouds */}
      <group position={[0, 20, -30]}>
        <Cloud opacity={0.6} speed={0.2} bounds={[15, 2, 15]} segments={30} color="#ffffff" />
      </group>
      <group position={[30, 15, 15]}>
        <Cloud opacity={0.5} speed={0.15} bounds={[10, 2, 10]} segments={20} color="#f0f8ff" />
      </group>

      {/* Floating Island Base */}
      <group position={[0, -2.5, 0]}>
        {/* Green Grass Top */}
        <Cylinder args={[20, 18, 1.5, 64]} position={[0, 0, 0]} userData={{ isGround: true, isEnvironment: true }}>
          <meshStandardMaterial color="#4CAF50" roughness={0.8} metalness={0.1} />
        </Cylinder>
        {/* Dirt Bottom */}
        <Cylinder args={[18, 8, 6, 64]} position={[0, -3.75, 0]} userData={{ isEnvironment: true }}>
          <meshStandardMaterial color="#5D4037" roughness={1} metalness={0} />
        </Cylinder>
        {/* Rock accents on bottom */}
        <Cylinder args={[10, 4, 3, 8]} position={[2, -6, -2]} rotation={[0.2, 0.5, -0.1]} userData={{ isEnvironment: true }}>
          <meshStandardMaterial color="#757575" roughness={0.9} />
        </Cylinder>
      </group>

      {/* Decorative Trees */}
      <group position={[-12, -1.2, -10]}>
        <Cylinder args={[0.4, 0.6, 2.5]} position={[0, 1.25, 0]} userData={{ isEnvironment: true }}>
          <meshStandardMaterial color="#4E342E" roughness={0.9} />
        </Cylinder>
        <Sphere args={[2, 32, 32]} position={[0, 3, 0]} userData={{ isEnvironment: true }}>
          <meshStandardMaterial color="#2E7D32" roughness={0.7} />
        </Sphere>
      </group>
      <group position={[14, -1.2, 8]}>
        <Cylinder args={[0.5, 0.7, 3]} position={[0, 1.5, 0]} userData={{ isEnvironment: true }}>
          <meshStandardMaterial color="#4E342E" roughness={0.9} />
        </Cylinder>
        <Sphere args={[2.5, 32, 32]} position={[0, 3.5, 0]} userData={{ isEnvironment: true }}>
          <meshStandardMaterial color="#388E3C" roughness={0.7} />
        </Sphere>
      </group>

      {/* Steps / Platforms */}
      <group position={[8, -1.2, 5]}>
        <Box args={[3.5, 1, 3.5]} position={[0, 0, 0]} userData={{ isGround: true, isEnvironment: true }}>
          <meshStandardMaterial color="#90A4AE" roughness={0.5} metalness={0.2} />
        </Box>
        <Box args={[2.5, 1, 2.5]} position={[0, 1, 0]} userData={{ isGround: true, isEnvironment: true }}>
          <meshStandardMaterial color="#B0BEC5" roughness={0.5} metalness={0.2} />
        </Box>
        <Box args={[1.5, 1, 1.5]} position={[0, 2, 0]} userData={{ isGround: true, isEnvironment: true }}>
          <meshStandardMaterial color="#CFD8DC" roughness={0.5} metalness={0.2} />
        </Box>
      </group>

      <group position={[-8, -1.2, -8]}>
        <Cylinder args={[3, 3.5, 1.5, 32]} position={[0, 0, 0]} userData={{ isGround: true, isEnvironment: true }}>
          <meshStandardMaterial color="#D7CCC8" roughness={0.8} />
        </Cylinder>
        <Cylinder args={[2, 2.5, 1.5, 32]} position={[0, 1.5, 0]} userData={{ isGround: true, isEnvironment: true }}>
          <meshStandardMaterial color="#EFEBE9" roughness={0.8} />
        </Cylinder>
      </group>

      {/* Central Reaction Vessel */}
      <group position={[0, -0.5, -4]}>
        {/* Base Platform */}
        <Cylinder args={[5, 5.5, 1, 64]} position={[0, -0.5, 0]} userData={{ isGround: true, isEnvironment: true }}>
          <meshStandardMaterial color="#263238" roughness={0.2} metalness={0.6} />
        </Cylinder>
        
        {/* Glass Dome */}
        <Sphere args={[4, 64, 64]} position={[0, 3.5, 0]} userData={{ isEnvironment: true }}>
          <meshPhysicalMaterial 
            color="#E3F2FD" 
            transmission={0.98} 
            opacity={1} 
            metalness={0.3} 
            roughness={0.02} 
            ior={1.52} 
            thickness={0.8} 
            clearcoat={1}
            transparent
          />
        </Sphere>
        
        {/* Glowing Energy Inside */}
        <group ref={vesselRef} position={[0, 3.5, 0]}>
          <Sphere args={[2, 64, 64]}>
            <MeshDistortMaterial color="#FF4081" emissive="#F50057" emissiveIntensity={2.5} distort={0.6} speed={2} />
          </Sphere>
          <Sphere args={[1.4, 64, 64]}>
            <MeshDistortMaterial color="#00E5FF" emissive="#00B0FF" emissiveIntensity={3} distort={0.7} speed={3} />
          </Sphere>
        </group>

        {/* Top Cap & Pipe */}
        <Cylinder args={[1.5, 1.8, 1]} position={[0, 7.5, 0]} userData={{ isEnvironment: true }}>
          <meshStandardMaterial color="#546E7A" metalness={0.9} roughness={0.1} />
        </Cylinder>
        <Cylinder args={[0.5, 0.5, 4, 16]} position={[2.5, 6, 0]} rotation={[0, 0, -Math.PI/4]} userData={{ isEnvironment: true }}>
          <meshStandardMaterial color="#546E7A" metalness={0.9} roughness={0.1} />
        </Cylinder>
        
        {/* Front Console */}
        <group position={[0, 0, 5]}>
          <RoundedBox args={[3, 1.8, 1.2]} radius={0.2} position={[0, 0, 0]} userData={{ isGround: true, isEnvironment: true }}>
            <meshStandardMaterial color="#37474F" metalness={0.7} roughness={0.3} />
          </RoundedBox>
          <mesh position={[0, 0.3, 0.61]}>
            <planeGeometry args={[2.2, 1]} />
            <meshBasicMaterial color="#00E676" />
          </mesh>
        </group>
      </group>

      {/* Basic Elements Area (Water Pool) */}
      <group position={[-10, -1.5, 4]}>
        <Cylinder args={[4.5, 4.5, 0.5, 64]} userData={{ isGround: true, isEnvironment: true }}>
          <meshStandardMaterial color="#B0BEC5" roughness={0.4} metalness={0.1} />
        </Cylinder>
        <Cylinder args={[4.1, 4.1, 0.6, 64]} position={[0, 0.1, 0]}>
          <meshPhysicalMaterial color="#4FC3F7" transmission={0.95} transparent opacity={0.8} roughness={0.02} ior={1.33} />
        </Cylinder>
        {/* Fountain center */}
        <Cylinder args={[1, 1.2, 1.8, 32]} position={[0, 0.6, 0]} userData={{ isGround: true, isEnvironment: true }}>
          <meshStandardMaterial color="#90A4AE" metalness={0.3} />
        </Cylinder>
      </group>

      {/* Mysterious Area (Purple Ground) */}
      <group position={[10, -1.2, -3]}>
        <Cylinder args={[5.5, 5.5, 0.8, 64]} userData={{ isGround: true, isEnvironment: true }}>
          <meshStandardMaterial color="#AB47BC" roughness={0.6} metalness={0.1} />
        </Cylinder>
        {/* Crystal formations */}
        <Cylinder args={[0.6, 1, 3, 6]} position={[2.5, 1.5, -1.5]} rotation={[0.2, 0, 0.1]} userData={{ isGround: true, isEnvironment: true }}>
          <meshPhysicalMaterial color="#E040FB" transmission={0.9} metalness={0.3} roughness={0.05} ior={1.8} transparent />
        </Cylinder>
        <Cylinder args={[0.5, 0.8, 2.2, 6]} position={[1.5, 1.1, -2.5]} rotation={[-0.1, 0, -0.2]} userData={{ isEnvironment: true }}>
          <meshPhysicalMaterial color="#7C4DFF" transmission={0.9} metalness={0.3} roughness={0.05} ior={1.8} transparent />
        </Cylinder>
      </group>

      {/* Scattered Items */}
      {scatteredItems.map(item => (
        <ScatteredItem key={item.id} id={item.id} itemId={item.itemId} position={item.position} />
      ))}

      {/* Character */}
      <SpriteCharacter />
    </group>
  );
}
