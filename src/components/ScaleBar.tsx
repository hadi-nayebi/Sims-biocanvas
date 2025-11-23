import { Text } from '@react-three/drei'

interface ScaleBarProps {
    position?: [number, number, number]
    length?: number // in Angstroms
    label?: string
}

export const ScaleBar = ({ position = [15, -10, 0], length = 50, label = '50 Å' }: ScaleBarProps) => {
    // Assuming 1 unit = 1 Angstrom in our PDB rendering
    // We draw a line of length 'length'


    return (
        <group position={position}>
            {/* The Bar */}
            <mesh position={[0, length / 2, 0]}>
                <boxGeometry args={[0.5, length, 0.5]} />
                <meshBasicMaterial color="white" transparent opacity={0.8} />
            </mesh>

            {/* Top Cap */}
            <mesh position={[0, length, 0]} rotation={[0, 0, Math.PI / 2]}>
                <boxGeometry args={[0.2, 2, 0.2]} />
                <meshBasicMaterial color="white" />
            </mesh>

            {/* Bottom Cap */}
            <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <boxGeometry args={[0.2, 2, 0.2]} />
                <meshBasicMaterial color="white" />
            </mesh>

            {/* Label */}
            <Text
                position={[3, length / 2, 0]}
                fontSize={4}
                color="white"
                anchorX="left"
                anchorY="middle"
            >
                {label}
            </Text>
        </group>
    )
}
