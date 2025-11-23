import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CatmullRomCurve3, Vector3, Mesh } from 'three'

interface RibbonProteinProps {
    position?: [number, number, number]
    color?: string
    scale?: number
}

export const RibbonProtein = ({ position = [0, 0, 0], color = '#4f9', scale = 1 }: RibbonProteinProps) => {
    const meshRef = useRef<Mesh>(null)

    const curve = useMemo(() => {
        // Generate a random folded path
        const points: Vector3[] = []
        const numPoints = 10
        let currentPos = new Vector3(0, 0, 0)

        for (let i = 0; i < numPoints; i++) {
            points.push(currentPos.clone())
            currentPos.add(new Vector3(
                (Math.random() - 0.5) * 2,
                (Math.random() - 0.5) * 2,
                (Math.random() - 0.5) * 2
            ).normalize().multiplyScalar(1.5)) // Step size
        }

        return new CatmullRomCurve3(points)
    }, [])

    useFrame((_state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.1
            meshRef.current.rotation.y += delta * 0.15
        }
    })

    return (
        <mesh ref={meshRef} position={position} scale={scale} castShadow receiveShadow>
            <tubeGeometry args={[curve, 64, 0.3, 8, false]} />
            <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} side={2} />
        </mesh>
    )
}
