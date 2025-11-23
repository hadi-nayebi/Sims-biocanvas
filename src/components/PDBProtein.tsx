import { useEffect, useRef, useState, useMemo } from 'react'
import { useFrame, extend } from '@react-three/fiber'
import { MarchingCubes } from 'three-stdlib'
import { Color, CatmullRomCurve3, Vector3 } from 'three'
import { fetchPDB, type PDBData } from '../utils/pdbLoader'
import '../effects/XRayMaterial'

extend({ MarchingCubes })

declare global {
    namespace JSX {
        interface IntrinsicElements {
            marchingCubes: any
            xRayMaterial: any
        }
    }
}

interface PDBProteinProps {
    pdbId?: string
    color?: string
    scale?: number
    detail?: number // 0 to 1
}

export const PDBProtein = ({
    pdbId = '7MS0',
    color = '#00aaff',
    scale = 1,
    detail = 0.5
}: PDBProteinProps) => {
    const [data, setData] = useState<PDBData | null>(null)
    const meshRef = useRef<any>(null)
    const materialRef = useRef<any>(null)

    // Map detail (0-1) to resolution (20-100) and isolation (depends on resolution)
    const resolution = Math.floor(20 + detail * 80)
    const isolation = 80

    useEffect(() => {
        fetchPDB(pdbId).then(setData).catch(console.error)
    }, [pdbId])

    const { curve } = useMemo(() => {
        if (!data || data.backbone.length === 0) return { curve: null }

        const points = data.backbone.map(a => new Vector3(a.x, a.y, a.z))
        const curve = new CatmullRomCurve3(points)

        return { curve }
    }, [data])

    useEffect(() => {
        if (!meshRef.current || !data) return

        const mc = meshRef.current
        mc.init(resolution)
        mc.isolation = isolation

        const strength = 0.5
        const subtract = 12

        mc.reset()

        // Calculate bounds of the protein
        let minX = Infinity, minY = Infinity, minZ = Infinity
        let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity

        data.atoms.forEach(atom => {
            minX = Math.min(minX, atom.x)
            minY = Math.min(minY, atom.y)
            minZ = Math.min(minZ, atom.z)
            maxX = Math.max(maxX, atom.x)
            maxY = Math.max(maxY, atom.y)
            maxZ = Math.max(maxZ, atom.z)
        })

        const sizeX = maxX - minX
        const sizeY = maxY - minY
        const sizeZ = maxZ - minZ
        const maxDim = Math.max(sizeX, sizeY, sizeZ)

        // Padding factor (ensure it fits comfortably)
        const padding = 0.2 // 20% padding
        const scaleFactor = (1.0 - padding * 2) / maxDim

        // Center of the protein in world space
        const centerX = (minX + maxX) / 2
        const centerY = (minY + maxY) / 2
        const centerZ = (minZ + maxZ) / 2

        data.atoms.forEach(atom => {
            // Map to 0..1 range
            // 0.5 is center of grid
            const x = 0.5 + (atom.x - centerX) * scaleFactor
            const y = 0.5 + (atom.y - centerY) * scaleFactor
            const z = 0.5 + (atom.z - centerZ) * scaleFactor

            if (x > 0 && x < 1 && y > 0 && y < 1 && z > 0 && z < 1) {
                mc.addBall(x, y, z, strength, subtract)
            }
        })

        mc.update()

    }, [data, resolution, isolation])

    const [showRibbon, setShowRibbon] = useState(true)

    useFrame((state) => {
        // LOD Check
        if (meshRef.current) {
            const distance = state.camera.position.distanceTo(meshRef.current.position)
            // Zoom Level 2+ check (Distance > 200 approx)
            if (distance > 200) {
                if (showRibbon) setShowRibbon(false)
            } else {
                if (!showRibbon) setShowRibbon(true)
            }
        }
    })

    const handlePointerMove = (e: any) => {
        e.stopPropagation()
        if (materialRef.current && showRibbon) {
            materialRef.current.uCursor = e.point
        }
    }

    const handlePointerOut = () => {
        if (materialRef.current) {
            materialRef.current.uCursor = new Vector3(1000, 1000, 1000)
        }
    }

    return (
        <group scale={scale}>
            {/* Surface Representation */}
            {/* @ts-ignore */}
            <marchingCubes
                ref={meshRef}
                args={[resolution, new Color(color), true, true]}
                scale={[10, 10, 10]}
                castShadow
                receiveShadow
                onPointerMove={handlePointerMove}
                onPointerOut={handlePointerOut}
            >
                {/* @ts-ignore */}
                <xRayMaterial
                    ref={materialRef}
                    uColor={new Color(color)}
                    uRimColor={new Color('#ffffff')}
                    uRimPower={2.0}
                    uRimIntensity={1.5}
                    uRadius={showRibbon ? 15.0 : 0.0} // Disable hole if ribbon is hidden
                    transparent
                    depthWrite={false}
                />
            </marchingCubes>

            {/* Ribbon Representation (Visible inside if close enough) */}
            {curve && showRibbon && (
                <mesh position={[0, 0, 0]} scale={0.2} rotation={[0, meshRef.current?.rotation.y || 0, 0]}>
                    <tubeGeometry args={[curve, data!.backbone.length * 4, 0.5, 8, false]} />
                    <meshStandardMaterial color="#ff0088" roughness={0.3} />
                </mesh>
            )}
        </group>
    )
}
