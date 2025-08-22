"use client"

import type React from "react"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Environment } from "@react-three/drei"
import type * as THREE from "three"

function FloatingItem({
  position,
  children,
  speed = 1,
}: { position: [number, number, number]; children: React.ReactNode; speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * speed) * 0.1
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.2
    }
  })

  return (
    <Float speed={speed} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        {children}
      </mesh>
    </Float>
  )
}

function FoodItems() {
  const items = useMemo(
    () => [
      { position: [-3, 1, -2] as [number, number, number], color: "#ff6b35", size: 0.3, speed: 0.8 },
      { position: [3, 2, -1] as [number, number, number], color: "#f7931e", size: 0.25, speed: 1.2 },
      { position: [-2, -1, 1] as [number, number, number], color: "#4ecdc4", size: 0.35, speed: 0.6 },
      { position: [2, -0.5, 2] as [number, number, number], color: "#45b7d1", size: 0.28, speed: 1.0 },
      { position: [0, 2.5, -3] as [number, number, number], color: "#96ceb4", size: 0.32, speed: 0.9 },
    ],
    [],
  )

  return (
    <>
      {items.map((item, index) => (
        <FloatingItem key={index} position={item.position} speed={item.speed}>
          <sphereGeometry args={[item.size, 16, 16]} />
          <meshStandardMaterial color={item.color} roughness={0.3} metalness={0.1} />
        </FloatingItem>
      ))}
    </>
  )
}

export function FloatingFoodItems() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        <FoodItems />
        <Environment preset="sunset" />
      </Canvas>
    </div>
  )
}
