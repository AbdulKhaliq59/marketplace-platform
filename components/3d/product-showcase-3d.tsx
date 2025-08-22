"use client"

import { useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment, Float, Html } from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type * as THREE from "three"

interface Product3DProps {
  name: string
  price: number
  category: string
  color?: string
  onAddToCart?: () => void
}

function Product3D({ name, price, category, color = "#ff6b35", onAddToCart }: Product3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01
      meshRef.current.scale.setScalar(hovered ? 1.1 : 1)
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={onAddToCart}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} />
      </mesh>

      {hovered && (
        <Html position={[0, 1.5, 0]} center>
          <div className="bg-background/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg animate-scale-in">
            <h4 className="font-semibold text-sm mb-1">{name}</h4>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-xs">
                {category}
              </Badge>
              <span className="text-primary font-bold">${price.toFixed(2)}</span>
            </div>
            <Button size="sm" onClick={onAddToCart} className="w-full">
              Add to Cart
            </Button>
          </div>
        </Html>
      )}
    </Float>
  )
}

export function ProductShowcase3D({ products }: { products: Product3DProps[] }) {
  return (
    <div className="h-96 w-full rounded-lg overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5">
      <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        {products.map((product, index) => {
          const angle = (index / products.length) * Math.PI * 2
          const radius = 3
          const x = Math.cos(angle) * radius
          const z = Math.sin(angle) * radius

          return (
            <group key={index} position={[x, 0, z]}>
              <Product3D {...product} />
            </group>
          )
        })}

        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}
