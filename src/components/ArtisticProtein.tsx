import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh, Color } from 'three'

// Ensure the material is available in JSX
import '../effects/FresnelMaterial'

interface ArtisticProteinProps {
    position?: [number, number, number]
    color?: string
    scale?: number
}

export const ArtisticProtein = ({ position = [0, 0, 0], color = '#4f9', scale = 1 }: ArtisticProteinProps) => {
    const meshRef = useRef<Mesh>(null)

    useFrame((_state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.2
            meshRef.current.rotation.y += delta * 0.3
        }
    })

    return (
        <mesh ref={meshRef} position={position} scale={scale} castShadow receiveShadow>
            <torusKnotGeometry args={[0.6, 0.2, 128, 32]} />
            {/* @ts-ignore */}
            <fresnelMaterial
                uColor={new Color(color)}
                uRimColor={new Color('#ffffff')}
                uRimPower={2.0}
                uRimIntensity={2.0}
            />
        </mesh>
    )
}
