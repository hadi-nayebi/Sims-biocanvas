import { useRef, useMemo, useLayoutEffect } from 'react'
import { InstancedMesh, Object3D, Color } from 'three'

export const CellWall = () => {
    const meshRef = useRef<InstancedMesh>(null)
    const tempObject = useMemo(() => new Object3D(), [])
    const tempColor = useMemo(() => new Color(), [])

    const data = useMemo(() => {
        const items = []
        const rows = 20
        const cols = 20

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                items.push({
                    position: [
                        (i - rows / 2) * 1.5,
                        (j - cols / 2) * 1.5,
                        0
                    ],
                    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
                    scale: 0.8 + Math.random() * 0.4,
                    color: i % 2 === 0 ? '#ffaa00' : '#ff5500',
                })
            }
        }
        return items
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
        <instancedMesh ref={meshRef} args={[undefined, undefined, data.length]} castShadow receiveShadow>
            <boxGeometry args={[1.2, 1.2, 0.5]} />
            <meshStandardMaterial roughness={0.4} metalness={0.1} />
        </instancedMesh>
    )
}
