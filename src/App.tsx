/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import { GameScene } from './components/GameScene';
import { Inventory } from './components/Inventory';
import { InfoPanel } from './components/InfoPanel';
import { TopBar } from './components/TopBar';
import { ReactionUI } from './components/ReactionUI';
import { LevelBar } from './components/LevelBar';
import { AchievementsPanel } from './components/AchievementsPanel';
import { LevelUpOverlay } from './components/LevelUpOverlay';
import { useGameStore } from './store/gameStore';
import { Trophy } from 'lucide-react';
import { useState } from 'react';

function CameraController() {
  return (
    <OrbitControls 
      target={[0, 0, 0]}
      enableZoom={true} 
      enablePan={false} 
      maxPolarAngle={Math.PI / 2 - 0.1} 
      minPolarAngle={0.1}
      minDistance={5}
      maxDistance={30}
    />
  );
}

export default function App() {
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);

  return (
    <div className="w-screen h-screen bg-[#5AB9EA] overflow-hidden font-sans relative">
      {/* 3D Background & Character */}
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <Canvas camera={{ position: [0, 8, 12], fov: 45 }}>
          <color attach="background" args={['#5AB9EA']} />
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 20, 10]} intensity={1.5} castShadow />
          
          <GameScene />
          
          <ContactShadows position={[0, -4, 0]} opacity={0.4} scale={20} blur={2} far={10} />
          <Environment preset="city" />
          <CameraController />
        </Canvas>
      </div>

      {/* UI Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <TopBar />
        <LevelBar />
        <LevelUpOverlay />
        
        {/* Controls Hint */}
        <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
          <div className="bg-black/30 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-[10px] font-bold border border-white/20 uppercase tracking-widest">
            ⌨️ WASD移动 | 空格跳跃 | 🖱️ 鼠标旋转/缩放
          </div>
          <button 
            onClick={() => setIsAchievementsOpen(true)}
            className="pointer-events-auto flex items-center gap-2 bg-yellow-500/20 hover:bg-yellow-500/30 backdrop-blur-sm text-yellow-500 px-4 py-2 rounded-xl text-[10px] font-bold border border-yellow-500/30 uppercase tracking-widest transition-all active:scale-95"
          >
            <Trophy className="w-3 h-3" />
            Achievements
          </button>
        </div>

        <ReactionUI />
        <Inventory />
        <InfoPanel />

        <AchievementsPanel 
          isOpen={isAchievementsOpen} 
          onClose={() => setIsAchievementsOpen(false)} 
        />
      </div>
    </div>
  );
}




