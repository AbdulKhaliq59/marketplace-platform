"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Text3D, Center, Float } from "@react-three/drei"
import type * as THREE from "three"

function AnimatedText() {
  const textRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (textRef.current) {
      textRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.3}>
      <Center>
        <Text3D
          ref={textRef}
          font="/fonts/Geist_Bold.json"
          size={0.5}
          height={0.1}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.02}
          bevelSize={0.02}
          bevelOffset={0}
          bevelSegments={5}
        >
          FoodMarket
          <meshStandardMaterial color="#164e63" roughness={0.1} metalness={0.9} />
        </Text3D>
      </Center>
    </Float>
  )
}

export function AnimatedLogo({ className }: { className?: string }) {
  return (
    <div className={`h-24 w-48 ${className}`}>
      <Canvas camera={{ position: [0, 0, 3], fov: 75 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1} />
        <AnimatedText />
      </Canvas>
    </div>
  )
}
