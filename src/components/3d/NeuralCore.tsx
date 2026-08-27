'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function NeuralCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // Generate particle cloud around the core
  const particlesCount = 350;
  const positions = useMemo(() => {
    const pos = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      const radius = 2.2 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, [particlesCount]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const mouseX = state.mouse.x * 0.5;
    const mouseY = state.mouse.y * 0.5;

    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.25 + mouseY * 0.5;
      meshRef.current.rotation.y = t * 0.35 + mouseX * 0.5;
      meshRef.current.position.y = Math.sin(t * 0.8) * 0.12;
    }

    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.4 + mouseY * 0.3;
      innerRef.current.rotation.y = -t * 0.5 + mouseX * 0.3;
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.08 + mouseX * 0.2;
      pointsRef.current.rotation.x = t * 0.05 + mouseY * 0.2;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.2;
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.1;
    }
  });

  return (
    <group>
      {/* Outer Geometric Quantum Core (Icosahedron Wireframe) */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial
          color="#38BDF8"
          wireframe
          transparent
          opacity={0.35}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial
          color="#A855F7"
          emissive="#8B5CF6"
          emissiveIntensity={0.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Quantum Orbit Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[2.5, 0.015, 16, 100]} />
        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Floating Neural Synapse Particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlesCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#38BDF8"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      {/* Ambient and Dynamic Point Lights */}
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={2.5} color="#38BDF8" />
      <pointLight position={[-4, -4, -4]} intensity={2} color="#A855F7" />
      <pointLight position={[0, 0, 3]} intensity={1.5} color="#00E5FF" />
    </group>
  );
}
