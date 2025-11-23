import { useRef, useMemo, useLayoutEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { InstancedMesh, Object3D, Color } from 'three'

interface InstancedProteinSoupProps {
    count?: number
    range?: number
}

export const InstancedProteinSoup = ({ count = 1000, range = 40 }: InstancedProteinSoupProps) => {
    const meshRef = useRef<InstancedMesh>(null)
    const tempObject = useMemo(() => new Object3D(), [])
    const tempColor = useMemo(() => new Color(), [])

    const data = useMemo(() => {
        return new Array(count).fill(0).map(() => ({
            position: [
                (Math.random() - 0.5) * range,
                (Math.random() - 0.5) * range,
                (Math.random() - 0.5) * range,
            ],
            rotation: [
                Math.random() * Math.PI,
                Math.random() * Math.PI,
                0
            ],
            scale: 0.5 + Math.random() * 1.5,
            color: `hsl(${Math.random() * 360}, 70%, 50%)`,
        }))
    }, [count, range])

    useLayoutEffect(() => {
        if (!meshRef.current) return

        data.forEach((d, i) => {
            tempObject.position.set(d.position[0], d.position[1], d.position[2])
            tempObject.rotation.set(d.rotation[0], d.rotation[1], d.rotation[2])
            tempObject.scale.setScalar(d.scale)
            tempObject.updateMatrix()
            meshRef.current!.setMatrixAt(i, tempObject.matrix)

            tempColor.set(d.color)
            meshRef.current!.setColorAt(i, tempColor)
        })

        meshRef.current.instanceMatrix.needsUpdate = true
        if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true
    }, [data, tempObject, tempColor])

    useFrame((_state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.05
        }
    })

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow receiveShadow>
            <sphereGeometry args={[0.8, 16, 16]} />
            <meshStandardMaterial roughness={0.3} metalness={0.1} />
        </instancedMesh>
    )
}
