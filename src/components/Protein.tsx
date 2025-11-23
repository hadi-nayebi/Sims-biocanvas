import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

interface ProteinProps {
    position?: [number, number, number]
    color?: string
    scale?: number
}

export const Protein = ({ position = [0, 0, 0], color = '#4f9', scale = 1 }: ProteinProps) => {
    const meshRef = useRef<Mesh>(null)

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.2
            meshRef.current.rotation.y += delta * 0.3

            // Simple Brownian-like motion
            const time = state.clock.getElapsedTime()
            meshRef.current.position.x = position[0] + Math.sin(time * 0.5 + position[1]) * 0.2
            meshRef.current.position.y = position[1] + Math.cos(time * 0.3 + position[0]) * 0.2
            meshRef.current.position.z = position[2] + Math.sin(time * 0.4 + position[2]) * 0.2
        }
    })

    return (
        <mesh ref={meshRef} position={position} scale={scale} castShadow receiveShadow>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
        </mesh>
    )
}
