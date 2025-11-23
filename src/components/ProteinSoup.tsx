import { useMemo } from 'react'
import { Protein } from './Protein'
import { RibbonProtein } from './RibbonProtein'
import { SurfaceProtein } from './SurfaceProtein'
import { ArtisticProtein } from './ArtisticProtein'
import { v4 as uuidv4 } from 'uuid'

interface ProteinSoupProps {
    count?: number
    range?: number
    type?: 'sphere' | 'ribbon' | 'surface' | 'artistic'
}

export const ProteinSoup = ({ count = 50, range = 20, type = 'sphere' }: ProteinSoupProps) => {
    const proteins = useMemo(() => {
        return new Array(count).fill(0).map(() => ({
            id: uuidv4(),
            position: [
                (Math.random() - 0.5) * range,
                (Math.random() - 0.5) * range,
                (Math.random() - 0.5) * range,
            ] as [number, number, number],
            color: `hsl(${Math.random() * 360}, 70%, 50%)`,
            scale: 0.5 + Math.random() * 1.5,
        }))
    }, [count, range])

    return (
        <group>
            {proteins.map((p) => {
                if (type === 'ribbon') {
                    return <RibbonProtein key={p.id} position={p.position} color={p.color} scale={p.scale} />
                }
                if (type === 'surface') {
                    return <SurfaceProtein key={p.id} position={p.position} color={p.color} scale={p.scale} />
                }
                if (type === 'artistic') {
                    return <ArtisticProtein key={p.id} position={p.position} color={p.color} scale={p.scale} />
                }
                return <Protein key={p.id} position={p.position} color={p.color} scale={p.scale} />
            })}
        </group>
    )
}
