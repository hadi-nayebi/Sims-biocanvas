import { useRef, useMemo, useLayoutEffect } from 'react'
import { InstancedMesh, Object3D, Color } from 'three'

export const Cytoplasm = () => {
    const count = 2000
    const range = 60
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
            rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
            scale: 0.4 + Math.random() * 1.2,
            color: Math.random() > 0.5 ? '#00aaff' : '#00ffaa',
        }))
    }, [])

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

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow receiveShadow>
            <capsuleGeometry args={[0.3, 1, 8, 16]} />
            <meshStandardMaterial roughness={0.5} metalness={0.1} />
        </instancedMesh>
    )
}
