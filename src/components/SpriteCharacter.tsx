import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useGameStore } from '../store/gameStore';
import { usePlayerControls } from '../hooks/usePlayerControls';

export function SpriteCharacter() {
  const groupRef = useRef<THREE.Group>(null);
  const bobbingRef = useRef<THREE.Group>(null);
  const inventory = useGameStore(state => state.inventory);
  const setPlayerPosition = useGameStore(state => state.setPlayerPosition);
  const { forward, backward, left, right, jump } = usePlayerControls();
  const { scene } = useThree();
  
  // Jump state
  const [velocity, setVelocity] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const jumpCountRef = useRef(0);
  const prevJumpRef = useRef(false);
  const gravity = -35;
  const jumpForce = 16;
  
  // The core requirement: color and expression bound to inventory[0]
  const baseColor = inventory.length > 0 ? inventory[0].item.baseColor : '#88C070';
  const expression = inventory.length > 0 ? inventory[0].item.expression : 'happy';

  const speed = 8;

  useFrame((state, delta) => {
    if (groupRef.current && bobbingRef.current) {
      const playerCenter = new THREE.Vector3(groupRef.current.position.x, groupRef.current.position.y + 0.75, groupRef.current.position.z);
      
      // Vertical Raycast to find ground
      const rayOrigin = new THREE.Vector3(groupRef.current.position.x, groupRef.current.position.y + 1, groupRef.current.position.z);
      const rayDirection = new THREE.Vector3(0, -1, 0);
      const raycaster = new THREE.Raycaster(rayOrigin, rayDirection, 0, 20);
      
      const intersects = raycaster.intersectObjects(scene.children, true);
      const groundIntersects = intersects.filter(i => i.object.userData.isGround);
      
      const playerYOffset = 0.55;
      let targetY = -2.5; // Default lowest point (island base)
      if (groundIntersects.length > 0) {
        // Find the highest ground point below the player
        targetY = groundIntersects[0].point.y;
      }

      // Movement
      const direction = new THREE.Vector3();
      if (forward) direction.z -= 1;
      if (backward) direction.z += 1;
      if (left) direction.x -= 1;
      if (right) direction.x += 1;

      if (direction.lengthSq() > 0) {
        direction.normalize();
        
        // Adjust direction based on camera rotation
        const cameraEuler = new THREE.Euler(0, state.camera.rotation.y, 0);
        direction.applyEuler(cameraEuler);

        // Horizontal Collision Detection
        const collisionRadius = 0.8;
        // Cast ray from lower down to detect steps
        const raycastCenter = new THREE.Vector3(groupRef.current.position.x, groupRef.current.position.y + 0.2, groupRef.current.position.z);
        
        // Check X axis
        if (Math.abs(direction.x) > 0.01) {
          const dirX = new THREE.Vector3(direction.x, 0, 0).normalize();
          const rayX = new THREE.Raycaster(raycastCenter, dirX, 0, collisionRadius);
          const hitsX = rayX.intersectObjects(scene.children, true).filter(i => i.object.userData.isEnvironment);
          if (hitsX.length > 0) {
            direction.x = 0; // Block movement in X
          }
        }

        // Check Z axis
        if (Math.abs(direction.z) > 0.01) {
          const dirZ = new THREE.Vector3(0, 0, direction.z).normalize();
          const rayZ = new THREE.Raycaster(raycastCenter, dirZ, 0, collisionRadius);
          const hitsZ = rayZ.intersectObjects(scene.children, true).filter(i => i.object.userData.isEnvironment);
          if (hitsZ.length > 0) {
            direction.z = 0; // Block movement in Z
          }
        }

        // Apply movement if not blocked
        if (direction.lengthSq() > 0) {
          const newPos = groupRef.current.position.clone().add(direction.multiplyScalar(speed * delta));
          
          // Boundary check (island is roughly 20x20, so limit to -12 to 12)
          const boundaryLimit = 12;
          if (newPos.x > boundaryLimit) newPos.x = boundaryLimit;
          if (newPos.x < -boundaryLimit) newPos.x = -boundaryLimit;
          if (newPos.z > boundaryLimit) newPos.z = boundaryLimit;
          if (newPos.z < -boundaryLimit) newPos.z = -boundaryLimit;

          groupRef.current.position.copy(newPos);

          // Rotation
          const targetRotation = Math.atan2(direction.x, direction.z);
          // Smooth rotation
          const currentRotation = groupRef.current.rotation.y;
          let diff = targetRotation - currentRotation;
          while (diff < -Math.PI) diff += Math.PI * 2;
          while (diff > Math.PI) diff -= Math.PI * 2;
          groupRef.current.rotation.y += diff * 10 * delta;
        }
      }

      // Jumping and Gravity
      let newVelocity = velocity;
      
      if (isJumping) {
        newVelocity += gravity * delta;
        groupRef.current.position.y += newVelocity * delta;
        
        // Double jump logic
        if (jump && !prevJumpRef.current && jumpCountRef.current < 2) {
          newVelocity = jumpForce;
          jumpCountRef.current++;
        }
        
        // Land on ground only if falling
        if (newVelocity <= 0 && groupRef.current.position.y <= targetY + playerYOffset) {
          groupRef.current.position.y = targetY + playerYOffset;
          setIsJumping(false);
          jumpCountRef.current = 0;
          newVelocity = 0;
        }
      } else {
        // Not jumping
        if (groupRef.current.position.y > targetY + playerYOffset + 0.1) {
          // Walked off a ledge
          setIsJumping(true);
          jumpCountRef.current = 1; // Count as one jump
        } else {
          // On the ground
          groupRef.current.position.y = targetY + playerYOffset; // Snap to ground
          jumpCountRef.current = 0;
          if (jump && !prevJumpRef.current) {
            newVelocity = jumpForce;
            setIsJumping(true);
            jumpCountRef.current = 1;
          } else {
            newVelocity = 0;
          }
        }
      }
      
      prevJumpRef.current = jump;
      setVelocity(newVelocity);

      // Update store with player position
      setPlayerPosition([groupRef.current.position.x, groupRef.current.position.y, groupRef.current.position.z]);

      // Bobbing animation (only when not jumping)
      const baseBobbingY = 0.75;
      if (!isJumping && direction.lengthSq() > 0) {
        bobbingRef.current.position.y = baseBobbingY + Math.sin(state.clock.elapsedTime * 15) * 0.15;
      } else if (!isJumping) {
        bobbingRef.current.position.y = baseBobbingY + Math.sin(state.clock.elapsedTime * 3) * 0.05;
      } else {
        bobbingRef.current.position.y = baseBobbingY;
      }
    }
  });

  return (
    <group ref={groupRef} position={[-2, 0, 4]}>
      <group ref={bobbingRef} position={[0, 0.75, 0]}>
        {/* Body */}
        <RoundedBox
          args={[1.5, 1.5, 1.5]} // Width, height, depth
          radius={0.3} // Radius of the rounded corners
          smoothness={4} // Number of curve segments
        >
          <meshStandardMaterial color={baseColor} roughness={0.3} metalness={0.1} />
        </RoundedBox>
        
        {/* Arms & Legs */}
        <group>
          {/* Left Arm */}
          <mesh position={[-0.9, -0.2, 0]} rotation={[0, 0, 0.5]}>
            <capsuleGeometry args={[0.15, 0.5, 16, 16]} />
            <meshStandardMaterial color={baseColor} />
          </mesh>
          {/* Right Arm */}
          <mesh position={[0.9, 0.2, 0]} rotation={[0, 0, -2.5]}>
            <capsuleGeometry args={[0.15, 0.5, 16, 16]} />
            <meshStandardMaterial color={baseColor} />
          </mesh>
          {/* Left Leg */}
          <mesh position={[-0.4, -0.9, 0]} rotation={[0, 0, 0.2]}>
            <capsuleGeometry args={[0.15, 0.5, 16, 16]} />
            <meshStandardMaterial color={baseColor} />
          </mesh>
          {/* Right Leg */}
          <mesh position={[0.4, -0.9, 0]} rotation={[0, 0, -0.2]}>
            <capsuleGeometry args={[0.15, 0.5, 16, 16]} />
            <meshStandardMaterial color={baseColor} />
          </mesh>
        </group>

        {/* Eyes */}
        {expression === 'angry' ? (
          <group>
            <mesh position={[-0.3, 0.2, 0.76]} rotation={[0, 0, -0.3]}>
              <boxGeometry args={[0.4, 0.1, 0.1]} />
              <meshBasicMaterial color="#000000" />
            </mesh>
            <mesh position={[0.3, 0.2, 0.76]} rotation={[0, 0, 0.3]}>
              <boxGeometry args={[0.4, 0.1, 0.1]} />
              <meshBasicMaterial color="#000000" />
            </mesh>
          </group>
        ) : expression === 'cool' ? (
          <group>
            <mesh position={[0, 0.2, 0.76]}>
              <boxGeometry args={[1.2, 0.2, 0.1]} />
              <meshBasicMaterial color="#000000" />
            </mesh>
          </group>
        ) : expression === 'sad' ? (
          <group>
            <mesh position={[-0.3, 0.2, 0.76]} rotation={[0, 0, 0.2]}>
              <boxGeometry args={[0.3, 0.1, 0.1]} />
              <meshBasicMaterial color="#000000" />
            </mesh>
            <mesh position={[0.3, 0.2, 0.76]} rotation={[0, 0, -0.2]}>
              <boxGeometry args={[0.3, 0.1, 0.1]} />
              <meshBasicMaterial color="#000000" />
            </mesh>
          </group>
        ) : expression === 'surprised' ? (
          <group>
            <mesh position={[-0.3, 0.3, 0.76]}>
              <sphereGeometry args={[0.15, 32, 32]} />
              <meshBasicMaterial color="#000000" />
            </mesh>
            <mesh position={[0.3, 0.3, 0.76]}>
              <sphereGeometry args={[0.15, 32, 32]} />
              <meshBasicMaterial color="#000000" />
            </mesh>
          </group>
        ) : (
          <group>
            <mesh position={[-0.3, 0.2, 0.76]}>
              <sphereGeometry args={[0.15, 32, 32]} />
              <meshBasicMaterial color="#000000" />
            </mesh>
            <mesh position={[0.3, 0.2, 0.76]}>
              <sphereGeometry args={[0.15, 32, 32]} />
              <meshBasicMaterial color="#000000" />
            </mesh>
          </group>
        )}
        
        {/* Mouth */}
        {expression === 'angry' ? (
          <mesh position={[0, -0.2, 0.76]}>
            <boxGeometry args={[0.4, 0.1, 0.1]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
        ) : expression === 'sad' ? (
          <mesh position={[0, -0.2, 0.76]}>
            <torusGeometry args={[0.2, 0.05, 16, 32, Math.PI]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
        ) : expression === 'surprised' ? (
          <mesh position={[0, -0.2, 0.76]}>
            <sphereGeometry args={[0.15, 32, 32]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
        ) : (
          <mesh position={[0, -0.2, 0.76]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.2, 0.05, 16, 32, Math.PI]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
        )}
      </group>
    </group>
  );
}
