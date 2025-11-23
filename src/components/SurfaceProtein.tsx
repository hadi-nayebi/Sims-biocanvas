import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import { Mesh } from 'three'

interface SurfaceProteinProps {
    position?: [number, number, number]
    color?: string
    scale?: number
}

export const SurfaceProtein = ({ position = [0, 0, 0], color = '#4f9', scale = 1 }: SurfaceProteinProps) => {
    const meshRef = useRef<Mesh>(null)

    useFrame((_state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.1
            meshRef.current.rotation.y += delta * 0.1
        }
    })

    return (
        <mesh ref={meshRef} position={position} scale={scale} castShadow receiveShadow>
            <sphereGeometry args={[1.2, 64, 64]} />
            <MeshDistortMaterial
                color={color}
                speed={2}
                distort={0.4}
                radius={1}
                roughness={0.2}
            />
        </mesh>
    )
}
